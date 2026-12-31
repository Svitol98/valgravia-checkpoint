// Main game state machine, shift loop, verdict evaluator, and event bindings

import { initLang, setLang, getLang, t, onLangChange } from './i18n.js';
import { getLifeStories } from './life_stories.js';
import {
  pickDenyConv,
  pickDetainConv,
  pickConfrontQuestion,
  pickConfrontReply
} from './dialogues_pack.js';
import { EXTRA_EVENT_IDS, getExtraEventConfig, resolveExtraEvent } from './events_pack.js';
import { pickSupervisorGreetInspector, pickSupervisorApproveExchange } from './supervisor_pack.js';
import { getNationById } from './lore.js';
import { audio } from './audio.js';
import { buildDayRules } from './rules.js';
import { generateTraveler, computeRequiredAction } from './generator.js';
import { DeskController } from './desk.js';
import { UIController } from './ui.js';
import { openContinentMapModal } from './world_map.js';
import { shouldShowHomeScene, showHomeSceneModal } from './home_scenes.js';
import { CheckpointOverview } from './overview.js';
import {
  APARTMENT_CLASSES,
  KEEPSAKES_CATALOG,
  MEDALS_CATALOG,
  evaluateMedals,
  createInitialStoryState,
  getPostingForDay,
  isTransferDay,
  buildTransferOrder,
  getNewspaperForDay,
  maybeCreateStoryTraveler,
  recordStoryOutcome,
  getStoryPostDecisionConv
} from './story.js';
import {
  loadSettings,
  saveSettings,
  loadCampaign,
  saveCampaign,
  clearCampaign,
  loadRecords,
  updateRecords,
  loadMedals,
  unlockMedals
} from './storage.js';

const settings = loadSettings();
initLang(settings.lang);
audio.setMuted(settings.muted);
if (settings.ambience) audio.setAmbience(true);
if (settings.music) audio.setMusic(true);
document.body.classList.toggle('crt-on', settings.crt);

let state = null;
let shiftInterval = null;
let pendingEndOfDay = false;
let isScanning = false;
let isPaused = false;
let isTransitioning = false;
let activeEvent = null;
let eventInterval = null;
let blackoutTimeout = null;
let overviewZoomTimer = null;
let shiftEventTriggered = false;
let consecutiveInvalidInShift = 0;
let lastEventType = null;
let usedEventTypes = new Set();
let usedLifeStories = new Set();
let waitingForMorningBriefing = false;

function applyGender(str, sex) {
  if (typeof str !== 'string') return str;
  return str.replace(/\{o\}/g, sex === 'F' ? 'a' : 'o');
}
let tutorialStep = 0; // 1..5 active during Day 1 training, 0 = inactive/done

function renderTutorialBanner() {
  const el = document.getElementById('tutorial-banner');
  if (!el) return;
  if (!state || state.mode !== 'campaign' || state.day !== 1 || tutorialStep < 1 || tutorialStep > 5) {
    el.style.display = 'none';
    el.innerHTML = '';
    return;
  }
  el.style.display = 'flex';
  el.innerHTML = `
    <div class="tut-left">
      <span class="tut-badge">${t('tutBadge')}</span>
      <span>${t(`tutStep${tutorialStep}`)}</span>
    </div>
    <button id="btn-tut-skip" class="tut-skip-btn" type="button">${t('tutSkip')}</button>
  `;
  el.querySelector('#btn-tut-skip')?.addEventListener('click', () => {
    audio.buttonClick();
    tutorialStep = 0;
    renderTutorialBanner();
  });
}

function advanceTutorial(targetStep) {
  if (!state || state.mode !== 'campaign' || state.day !== 1 || tutorialStep === 0) return;
  if (targetStep === 0 || targetStep > tutorialStep) {
    tutorialStep = targetStep;
    renderTutorialBanner();
  }
}

const desk = new DeskController({
  getTraveler: () => state?.currentTraveler || null,
  getRules: () => state?.rules || null,
  onReturnByDrag: () => returnDocuments(),
  onStamp: (stampType) => {
    // Give subtle visual feedback when passport is stamped
    if (!state?.currentTraveler) return;
    if (tutorialStep === 2 || tutorialStep === 3) advanceTutorial(4);
    ui.showFloatingFeedback(
      stampType === 'APPROVE' ? t('stampApprove') : t('stampDeny'),
      stampType === 'APPROVE' ? 'good' : 'bad'
    );
  },
  onDiscrepancyFound: (result) => {
    if (!state?.currentTraveler) return;
    const tr = state.currentTraveler;
    tr.foundDiscrepancy = result;
    if (!tr.discoveredDiscrepancies) tr.discoveredDiscrepancies = new Set();
    if (result?.type) tr.discoveredDiscrepancies.add(result.type);
    ui.setInterrogateEnabled(true);
    if (!tr.confrontedDiscrepancies) tr.confrontedDiscrepancies = new Set();
    if (!tr.confrontedDiscrepancies.has(result.type)) {
      confrontDiscrepancy(tr, result.type, false);
    } else {
      ui.setBoothMood(tr, 'nervous');
    }
  }
});

const ui = new UIController(desk, {});
ui.initStaticInspectables(() => state?.rules || null);
ui.initShutterControls((opened) => {
  if (!opened && ['attack', 'terror_attack', 'car_ram', 'poison_gas', 'sniper_scare'].includes(activeEvent?.type)) {
    resolveActiveEvent('close_shutter');
  }
  if (!state || state.currentTraveler) return;
  if (opened) {
    ui.clearBoothActor();
    // On campaign mornings, opening the shutter immediately brings in the Supervisor BEFORE the clock starts!
    if (state.mode === 'campaign' && waitingForMorningBriefing && !isTransitioning) {
      waitingForMorningBriefing = false;
      callNextTraveler();
      return;
    }
  }
  if (!isTransitioning) {
    ui.setSpeech(opened ? t('boothEmpty') : t('boothClosedText'), 0, 'system');
  }
});
const overview = new CheckpointOverview('overview-canvas');

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function dismissActiveNote(noteId) {
  if (!state?.story?.activeNotes) return;
  state.story.activeNotes = state.story.activeNotes.filter((n) => n.noteId !== noteId);
  ui.renderNotesPinBar(state, dismissActiveNote);
  if (state.mode === 'campaign') {
    saveCampaign({ ...state, rules: null, currentTraveler: null });
  }
}

function checkAndUnlockMedals(extraEvent = null) {
  if (!state) return;
  const candidateIds = evaluateMedals(state, loadRecords(), extraEvent);
  const newly = unlockMedals(candidateIds, state.day || 1);
  if (newly.length > 0) {
    const first = MEDALS_CATALOG.find((m) => m.id === newly[0]);
    if (first) {
      audio.coinChime();
      ui.showMedalToast(first);
    }
    updateToggleButtons();
  }
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function updateToggleButtons() {
  const langLabel = getLang().toUpperCase();
  document.getElementById('menu-lang-btn').textContent = `LANG: ${langLabel}`;
  document.getElementById('btn-lang').textContent = langLabel;

  const crtLabel = `CRT: ${settings.crt ? 'ON' : 'OFF'}`;
  document.getElementById('menu-crt-btn').textContent = crtLabel;
  document.getElementById('btn-crt').textContent = settings.crt ? 'CRT' : 'CRT-';

  const muteLabel = `AUDIO: ${settings.muted ? 'OFF' : 'ON'}`;
  document.getElementById('menu-mute-btn').textContent = muteLabel;
  document.getElementById('btn-mute').textContent = settings.muted ? 'SFX OFF' : 'SFX ON';

  const ambOn = !!settings.ambience;
  const musOn = !!settings.music;
  const menuAmb = document.getElementById('menu-amb-btn');
  const menuMus = document.getElementById('menu-mus-btn');
  const hudAmb = document.getElementById('btn-amb');
  const hudMus = document.getElementById('btn-mus');
  if (menuAmb) {
    menuAmb.textContent = `AMB: ${ambOn ? 'ON' : 'OFF'}`;
    menuAmb.classList.toggle('chip-on-cyan', ambOn);
  }
  if (hudAmb) {
    hudAmb.textContent = ambOn ? 'AMB ON' : 'AMB';
    hudAmb.classList.toggle('chip-on-cyan', ambOn);
  }
  if (menuMus) {
    menuMus.textContent = `♫: ${musOn ? 'ON' : 'OFF'}`;
    menuMus.classList.toggle('chip-on-gold', musOn);
  }
  if (hudMus) {
    hudMus.textContent = musOn ? '♫ ON' : '♫';
    hudMus.classList.toggle('chip-on-gold', musOn);
  }
  const medBtn = document.getElementById('menu-medals-btn');
  if (medBtn) {
    const unlockedCount = Object.keys(loadMedals()).length;
    medBtn.textContent = `${t('btnMedals')} (${unlockedCount}/${MEDALS_CATALOG.length})`;
  }
  const saveMenuBtn = document.getElementById('menu-save-btn');
  if (saveMenuBtn) saveMenuBtn.textContent = t('btnSaveTransfer');
  const mapMenuBtn = document.getElementById('menu-map-btn');
  if (mapMenuBtn) mapMenuBtn.textContent = t('btnMap');
}

function createInitialCampaign() {
  return {
    mode: 'campaign',
    runSeed: Math.floor(Math.random() * 100000),
    day: 1,
    credits: 20,
    totalProcessed: 0,
    totalCorrect: 0,
    streak: 0,
    bestStreak: 0,
    citationsToday: 0,
    maxCitations: 99,
    timeLeft: 150,
    dayCorrect: 0,
    dayBonuses: 0,
    dayBribes: 0,
    dayFines: 0,
    prevSavings: 20,
    apartmentClass: 8,
    keepsakes: [],
    upgrades: {
      autoScale: false,
      fastScan: false,
      motorShutter: false,
      uvLamp: false,
      winterGear: false,
      wantedAlert: false
    },
    family: [
      { nameKey: 'famMember1', alive: true, hungry: false, cold: false, sick: false },
      { nameKey: 'famMember2', alive: true, hungry: false, cold: false, sick: false },
      { nameKey: 'famMember3', alive: true, hungry: false, cold: false, sick: false }
    ],
    rules: null,
    currentTraveler: null,
    processedInShift: 0,
    story: createInitialStoryState(),
    gameOver: false
  };
}

function createInitialEndless() {
  return {
    mode: 'endless',
    runSeed: Math.floor(Math.random() * 100000),
    day: 1, // acts as Difficulty Tier (evolves every 8 travelers)
    credits: 0, // acts as score
    totalProcessed: 0,
    totalCorrect: 0,
    streak: 0,
    bestStreak: 0,
    citationsToday: 0,
    maxCitations: 5,
    timeLeft: 0,
    dayCorrect: 0,
    dayBonuses: 0,
    dayBribes: 0,
    dayFines: 0,
    prevSavings: 0,
    apartmentClass: 8,
    keepsakes: [],
    upgrades: {
      autoScale: false,
      fastScan: false,
      motorShutter: false,
      uvLamp: false,
      winterGear: false,
      wantedAlert: false
    },
    family: [],
    rules: null,
    currentTraveler: null,
    processedInShift: 0,
    story: createInitialStoryState(),
    gameOver: false
  };
}

function migrateCampaignState(s) {
  if (!s) return;
  if (!s.apartmentClass || !APARTMENT_CLASSES[s.apartmentClass]) {
    s.apartmentClass = 8;
  }
  if (!Array.isArray(s.keepsakes)) {
    s.keepsakes = [];
  }
  s.upgrades = {
    autoScale: false,
    fastScan: false,
    motorShutter: false,
    uvLamp: false,
    winterGear: false,
    wantedAlert: false,
    ...(s.upgrades || {})
  };
  if (!s.story) s.story = createInitialStoryState();
  if (!s.story.flags) s.story.flags = {};
  if (!Array.isArray(s.story.activeNotes)) s.story.activeNotes = [];

  // Backfill keepsakes already earned in earlier days (preserves existing saves!)
  const flagToKeepsake = [
    ['claraApproved', 'clara_drawing'],
    ['elenaApproved', 'lantern_emblem'],
    ['miraApproved', 'mira_medallion'],
    ['tunnelBuilt', 'tunnel_sketch'],
    ['samiraApproved', 'sato_calligraphy'],
    ['tapeAired', 'daria_cassette']
  ];
  flagToKeepsake.forEach(([flag, kId]) => {
    if (s.story.flags[flag] && !s.keepsakes.some((k) => k.id === kId)) {
      s.keepsakes.push({ id: kId, hung: true, day: Math.max(1, s.day - 1) });
    }
  });
  s.story.hungIds = s.keepsakes.filter((k) => k.hung).map((k) => k.id);
}

function applyUpgradeVisuals() {
  document.body.classList.toggle('uv-lamp-on', !!state?.upgrades?.uvLamp);
  const shutterEl = document.getElementById('booth-shutter');
  if (shutterEl) {
    shutterEl.classList.toggle('motor-fast', !!state?.upgrades?.motorShutter);
  }
}

function grantKeepsake(id) {
  if (!state || !KEEPSAKES_CATALOG[id]) return false;
  if (!Array.isArray(state.keepsakes)) state.keepsakes = [];
  if (state.keepsakes.some((k) => k.id === id)) return false;

  state.keepsakes.push({ id, hung: true, day: state.day });
  if (state.story) {
    state.story.hungIds = state.keepsakes.filter((k) => k.hung).map((k) => k.id);
  }
  ui.renderBoothWall(state);
  audio.coinChime();
  const item = KEEPSAKES_CATALOG[id];
  const itemName = getLang() === 'it' ? item.nameIt : item.nameEn;
  ui.showFloatingFeedback(t('wallGiftToast', { item: itemName }), 'info');
  return true;
}

function openBoothWall() {
  if (!state) return;
  audio.buttonClick();
  ui.openWallModal(state, (id) => {
    const entry = (state.keepsakes || []).find((k) => k.id === id);
    if (!entry) return;
    entry.hung = !entry.hung;
    if (state.story) {
      state.story.hungIds = state.keepsakes.filter((k) => k.hung).map((k) => k.id);
    }
    if (state.mode === 'campaign') {
      saveCampaign({ ...state, rules: null, currentTraveler: null });
    }
  });
}

function shakeBooth() {
  const panel = document.querySelector('.booth-panel');
  if (!panel) return;
  panel.classList.remove('booth-shake');
  void panel.offsetWidth;
  panel.classList.add('booth-shake');
}

function clearActiveEvent() {
  if (eventInterval) {
    clearInterval(eventInterval);
    eventInterval = null;
  }
  activeEvent = null;
  const banner = document.getElementById('event-banner');
  if (banner) {
    banner.style.display = 'none';
    banner.innerHTML = '';
  }
}

function clearBlackout() {
  if (blackoutTimeout) {
    clearTimeout(blackoutTimeout);
    blackoutTimeout = null;
  }
  document.body.classList.remove('booth-blackout');
}

const VISUAL_COURTYARD_EVENTS = new Set([
  'terror_attack',
  'attack',
  'guard_ambush',
  'citizen_revolt',
  'riot',
  'jumper',
  'car_ram',
  'smuggler_balloon',
  'poison_gas',
  'sniper_scare',
  'diplomatic_convoy',
  'medical_emergency',
  'stray_dog',
  'lantern_flyers',
  'tunnel_collapse'
]);

function setOverviewEventZoom(active, autoCloseDelayMs = 0) {
  if (overviewZoomTimer) {
    clearTimeout(overviewZoomTimer);
    overviewZoomTimer = null;
  }
  const strip = document.getElementById('overview-strip');
  if (!strip) return;
  if (active) {
    strip.classList.add('event-zoom');
    if (autoCloseDelayMs > 0) {
      overviewZoomTimer = setTimeout(() => {
        overviewZoomTimer = null;
        strip.classList.remove('event-zoom');
      }, autoCloseDelayMs);
    }
  } else {
    strip.classList.remove('event-zoom');
  }
}

function renderActiveEventBanner() {
  const banner = document.getElementById('event-banner');
  if (!banner || !activeEvent) return;
  const ev = activeEvent;
  const pct = Math.max(0, Math.min(100, (ev.timeLeft / ev.duration) * 100));
  const isWarn = ev.tone === 'warn' || ev.type === 'blackout' || ev.type === 'riot';
  banner.className = `event-banner ${isWarn ? 'tone-warn' : ''}`;
  banner.style.display = 'flex';
  const titleStr = ev.titleText || t(ev.titleKey);
  const descStr = ev.descText || t(ev.descKey);
  banner.innerHTML = `
    <div class="evt-top">
      <div class="evt-title-wrap">
        <span class="evt-badge">${t('evtBadge')}</span>
        <span class="evt-title">${titleStr}</span>
      </div>
      <span class="evt-timer">${Math.ceil(ev.timeLeft)}s</span>
    </div>
    <div class="evt-desc">${descStr}</div>
    <div class="evt-bar-track"><div class="evt-bar-fill" style="width:${pct.toFixed(1)}%"></div></div>
    <div class="evt-actions">
      ${ev.actions
        .map((a) => `<button class="evt-btn ${a.primary ? 'primary' : 'secondary'}" type="button" data-evt-act="${a.id}">${a.labelText || t(a.labelKey)}</button>`)
        .join('')}
    </div>
  `;

  banner.querySelectorAll('[data-evt-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      resolveActiveEvent(btn.dataset.evtAct);
    });
  });
}

function triggerEmergencyDayShutdown(bannerMsg) {
  if (!state || state.gameOver) return;
  stopShiftTimer();
  clearActiveEvent();
  clearBlackout();
  state.currentTraveler = null;
  isTransitioning = true;
  desk.clearDesk();
  ui.setShutterLocked(true);
  ui.setShutterOpen(false, true);
  ui.clearBoothActor();
  audio.dayEndBell();
  desk.showBanner(bannerMsg || t('evtShutdownBanner'), 'mismatch');
  ui.showFloatingFeedback(t('evtShutdownBanner'), 'bad');
  ui.renderHUD(state);

  if (state.mode === 'campaign') {
    setTimeout(() => {
      isTransitioning = false;
      ui.setShutterLocked(false);
      if (state && !state.gameOver) {
        triggerEndOfDay();
      }
    }, 3100);
  } else {
    // Endless mode: brief emergency lockdown, then resume shift
    setTimeout(() => {
      isTransitioning = false;
      ui.setShutterLocked(false);
      if (state && !state.gameOver) {
        ui.renderBooth(null, state, t('boothClosedText'));
      }
    }, 2600);
  }
}

function triggerRandomEvent(forcedType = null) {
  if (!state || state.gameOver || activeEvent || isPaused) return;
  const highTensionPool = ['citizen_revolt', 'car_ram', 'poison_gas', 'sniper_scare', 'tunnel_collapse'];
  if (state.day >= 3 || state.mode === 'endless') highTensionPool.push('terror_attack');
  if (state.day >= 4 || state.mode === 'endless') highTensionPool.push('guard_ambush');
  if (ui.shutterOpen) highTensionPool.push('attack');

  const generalPool = [
    'jumper',
    'blackout',
    'extortion',
    ...EXTRA_EVENT_IDS.filter((id) => !highTensionPool.includes(id))
  ];

  let type = forcedType;
  if (!type) {
    const canHighTension = state.day >= 3 || state.mode === 'endless';
    const wantHighTension = canHighTension && Math.random() < 0.45;
    let chosenPool = wantHighTension ? highTensionPool : generalPool;
    let candidates = chosenPool.filter((x) => x !== lastEventType && !usedEventTypes.has(x));
    if (candidates.length === 0) {
      chosenPool.forEach((x) => usedEventTypes.delete(x));
      candidates = chosenPool.filter((x) => x !== lastEventType);
    }
    // Guarantee players actually experience terrorist attacks rather than seeing them buried at 1/24 odds
    if (wantHighTension && !usedEventTypes.has('terror_attack') && candidates.includes('terror_attack') && Math.random() < 0.38) {
      type = 'terror_attack';
    } else {
      type = pickRandom(candidates);
    }
  }
  lastEventType = type;
  usedEventTypes.add(type);
  shiftEventTriggered = true;

  const extraCfg = getExtraEventConfig(type, getLang());
  if (extraCfg) {
    activeEvent = {
      type,
      isExtra: true,
      tone: extraCfg.tone || 'warn',
      duration: extraCfg.duration || 16,
      timeLeft: extraCfg.duration || 16,
      titleText: extraCfg.title,
      descText: extraCfg.desc,
      actions: extraCfg.actions.map((a) => ({ id: a.id, labelText: a.label, primary: !!a.primary }))
    };
    audio.alertEvent();
    overview.triggerEventVisual(type, 'start');
    if (VISUAL_COURTYARD_EVENTS.has(type)) {
      setOverviewEventZoom(true);
    }
    if (extraCfg.onStart === 'siren_shake') {
      audio.sirenDetain();
      shakeBooth();
    } else if (extraCfg.onStart === 'blast_shake') {
      audio.blastThud();
      shakeBooth();
    }
    renderActiveEventBanner();
    eventInterval = setInterval(() => {
      if (!activeEvent || !state || state.gameOver) {
        clearActiveEvent();
        return;
      }
      if (isPaused) return;
      activeEvent.timeLeft -= 0.25;
      if (activeEvent.timeLeft <= 0) {
        resolveActiveEvent('timeout');
      } else {
        const timerEl = document.querySelector('#event-banner .evt-timer');
        const fillEl = document.querySelector('#event-banner .evt-bar-fill');
        if (timerEl) timerEl.textContent = `${Math.ceil(activeEvent.timeLeft)}s`;
        if (fillEl) fillEl.style.width = `${Math.max(0, (activeEvent.timeLeft / activeEvent.duration) * 100).toFixed(1)}%`;
      }
    }, 250);
    return;
  }

  const configs = {
    terror_attack: {
      duration: 13,
      titleKey: 'evtTerrorTitle',
      descKey: 'evtTerrorDesc',
      actions: [
        { id: 'close_shutter', labelKey: 'evtTerrorBtnShutter', primary: true },
        { id: 'guards', labelKey: 'evtTerrorBtnGuards', primary: false }
      ]
    },
    guard_ambush: {
      duration: 15,
      titleKey: 'evtAmbushTitle',
      descKey: 'evtAmbushDesc',
      actions: [
        { id: 'medic', labelKey: 'evtAmbushBtnMedic', primary: true },
        { id: 'lockdown', labelKey: 'evtAmbushBtnLock', primary: false }
      ]
    },
    citizen_revolt: {
      duration: 17,
      titleKey: 'evtRevoltTitle',
      descKey: 'evtRevoltDesc',
      actions: [
        { id: 'talk', labelKey: 'evtRevoltBtnTalk', primary: false },
        { id: 'force', labelKey: 'evtRevoltBtnForce', primary: true },
        { id: 'close_day', labelKey: 'evtRevoltBtnClose', primary: false }
      ]
    },
    attack: {
      duration: 16,
      titleKey: 'evtAttackTitle',
      descKey: 'evtAttackDesc',
      actions: [{ id: 'close_shutter', labelKey: 'evtAttackBtnClose', primary: true }]
    },
    jumper: {
      duration: 18,
      titleKey: 'evtJumperTitle',
      descKey: 'evtJumperDesc',
      actions: [
        { id: 'alarm', labelKey: 'evtJumperBtnAlarm', primary: true },
        { id: 'ignore', labelKey: 'evtJumperBtnIgnore', primary: false }
      ]
    },
    riot: {
      duration: 18,
      titleKey: 'evtRiotTitle',
      descKey: 'evtRiotDesc',
      actions: [
        { id: 'calm', labelKey: 'evtRiotBtnCalm', primary: false },
        { id: 'guards', labelKey: 'evtRiotBtnGuards', primary: true }
      ]
    },
    blackout: {
      duration: 18,
      titleKey: 'evtBlackoutTitle',
      descKey: 'evtBlackoutDesc',
      actions: [
        { id: 'fix', labelKey: 'evtBlackoutBtnFix', primary: true },
        { id: 'dark', labelKey: 'evtBlackoutBtnDark', primary: false }
      ]
    },
    extortion: {
      duration: 20,
      titleKey: 'evtExtortTitle',
      descKey: 'evtExtortDesc',
      actions: [
        { id: 'report', labelKey: 'evtExtortBtnReport', primary: true },
        { id: 'pay', labelKey: 'evtExtortBtnPay', primary: false },
        { id: 'ignore', labelKey: 'evtExtortBtnIgnore', primary: false }
      ]
    }
  };

  const cfg = configs[type];
  if (!cfg) return;

  activeEvent = { type, ...cfg, timeLeft: cfg.duration };
  audio.alertEvent();
  if (VISUAL_COURTYARD_EVENTS.has(type)) {
    setOverviewEventZoom(true);
  }
  if (type === 'terror_attack') {
    shakeBooth();
    audio.sirenDetain();
    overview.triggerEventVisual('terror_attack', 'start');
  } else if (type === 'guard_ambush') {
    audio.blastThud();
    shakeBooth();
    overview.triggerExplosion(308, 102);
    overview.triggerEventVisual('guard_ambush', 'start');
  } else if (type === 'citizen_revolt' || type === 'riot') {
    overview.setMood('crowd');
    overview.triggerEventVisual('citizen_revolt', 'start');
    shakeBooth();
  } else if (type === 'jumper') {
    overview.triggerEventVisual('jumper', 'start');
  } else if (type === 'attack') {
    shakeBooth();
    overview.triggerEventVisual('attack', 'start');
    if (!ui.shutterOpen) {
      // Shutter was already closed! Still give them a brief dramatic impact & bonus
      renderActiveEventBanner();
      setTimeout(() => {
        if (activeEvent?.type === 'attack') resolveActiveEvent('close_shutter');
      }, 950);
      return;
    }
  } else if (type === 'blackout') {
    document.body.classList.add('booth-blackout');
  }

  renderActiveEventBanner();

  eventInterval = setInterval(() => {
    if (!activeEvent || !state || state.gameOver) {
      clearActiveEvent();
      return;
    }
    if (isPaused) return;
    activeEvent.timeLeft -= 0.25;
    if (activeEvent.timeLeft <= 0) {
      resolveActiveEvent('timeout');
    } else {
      const timerEl = document.querySelector('#event-banner .evt-timer');
      const fillEl = document.querySelector('#event-banner .evt-bar-fill');
      if (timerEl) timerEl.textContent = `${Math.ceil(activeEvent.timeLeft)}s`;
      if (fillEl) fillEl.style.width = `${Math.max(0, (activeEvent.timeLeft / activeEvent.duration) * 100).toFixed(1)}%`;
    }
  }, 250);
}

function resolveActiveEvent(actionId) {
  if (!activeEvent || !state) return;
  const ev = activeEvent;
  clearActiveEvent();
  if (VISUAL_COURTYARD_EVENTS.has(ev.type)) {
    const keepLong =
      (ev.type === 'guard_ambush' && actionId === 'medic') ||
      ev.type === 'diplomatic_convoy' ||
      (ev.type === 'medical_emergency' && actionId === 'ambulance') ||
      ev.type === 'car_ram';
    setOverviewEventZoom(true, keepLong ? 4500 : 3200);
  }

  const addCredits = (delta, isFine = false) => {
    let actual = delta;
    if (delta < 0 && isFine && state.upgrades?.armoredGlass) {
      actual = -Math.ceil(Math.abs(delta) / 2);
    }
    state.credits += actual;
    if (actual > 0) state.dayBonuses += actual;
    else if (isFine) state.dayFines += Math.abs(actual);
  };

  const recordBorderIncident = (incType, outcome) => {
    if (state.mode !== 'campaign') return;
    if (!state.story) state.story = createInitialStoryState();
    const posting = getPostingForDay(state.day);
    state.story.lastIncident = {
      day: state.day,
      type: incType,
      outcome,
      postingIt: posting.shortIt,
      postingEn: posting.shortEn
    };
  };

  if (ev.isExtra) {
    resolveExtraEvent(ev.type, actionId, {
      state,
      lang: getLang(),
      addCredits,
      overview,
      audio,
      desk,
      ui,
      shakeBooth,
      triggerEmergencyDayShutdown,
      checkAndUnlockMedals,
      recordIncident: recordBorderIncident
    });
    ui.renderHUD(state);
    if (state.rules) ui.renderRulebook(state.rules, state.story);
    return;
  }

  if (ev.type === 'terror_attack') {
    recordBorderIncident('terror_attack', actionId);
    audio.blastThud();
    shakeBooth();
    overview.triggerEventVisual('terror_attack', 'explode');
    if (actionId === 'close_shutter') {
      addCredits(25);
      audio.coinChime();
      checkAndUnlockMedals('attack_saved');
      triggerEmergencyDayShutdown(t('evtTerrorSavedShutdown'));
      return;
    } else if (actionId === 'guards') {
      overview.setGuardDown(0, true);
      addCredits(15);
      if (state.story) state.story.loyalty += 2;
      triggerEmergencyDayShutdown(t('evtTerrorGuardDiedShutdown'));
      return;
    } else {
      overview.setGuardDown(0, true);
      addCredits(-25, true);
      triggerEmergencyDayShutdown(t('evtTerrorHitShutdown'));
      return;
    }
  } else if (ev.type === 'guard_ambush') {
    recordBorderIncident('guard_ambush', actionId);
    if (actionId === 'medic') {
      audio.sirenDetain();
      overview.triggerEventVisual('guard_ambush', 'medic');
      if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 10);
      addCredits(15);
      if (state.story) state.story.mercy += 2;
      desk.showBanner(t('evtAmbushSaved'), 'match');
      ui.showFloatingFeedback('+15 Kr 🩹', 'good');
    } else if (actionId === 'lockdown') {
      triggerEmergencyDayShutdown(t('evtAmbushDiedShutdown'));
      return;
    } else {
      addCredits(-15, true);
      desk.showBanner(t('evtAmbushTimeout'), 'mismatch');
      ui.showFloatingFeedback('-15 Kr', 'bad');
    }
  } else if (ev.type === 'citizen_revolt') {
    recordBorderIncident('citizen_revolt', actionId);
    overview.triggerEventVisual('citizen_revolt', 'resolve');
    if (actionId === 'talk') {
      audio.megaphoneNext();
      if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 10);
      if (state.story) state.story.mercy += 2;
      desk.showBanner(t('evtRevoltTalked'), 'match');
      ui.showFloatingFeedback('+2 ♥', 'good');
    } else if (actionId === 'force') {
      audio.sirenDetain();
      addCredits(15);
      if (state.story) state.story.loyalty += 2;
      desk.showBanner(t('evtRevoltForced'), 'info');
      ui.showFloatingFeedback('+15 Kr 🚨', 'good');
    } else if (actionId === 'close_day') {
      triggerEmergencyDayShutdown(t('evtRevoltClosed'));
      return;
    } else {
      if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 12);
      desk.showBanner(t('evtRiotTimeout'), 'warn');
    }
  } else if (ev.type === 'attack') {
    recordBorderIncident('attack', actionId);
    audio.blastThud();
    shakeBooth();
    overview.triggerEventVisual('attack', 'explode');
    if (actionId === 'close_shutter') {
      if (ui.shutterOpen) ui.setShutterOpen(false, true);
      addCredits(20);
      desk.showBanner(t('evtAttackSaved'), 'match');
      ui.showFloatingFeedback('+20 Kr 🛡', 'good');
      audio.coinChime();
      checkAndUnlockMedals('attack_saved');
    } else {
      addCredits(-25, true);
      if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 10);
      desk.showBanner(t('evtAttackHit'), 'mismatch');
      ui.showFloatingFeedback('-25 Kr 💣', 'bad');
    }
  } else if (ev.type === 'jumper') {
    if (actionId === 'alarm') {
      audio.sirenDetain();
      overview.onDecision('DETAIN');
      addCredits(15);
      if (state.story) state.story.loyalty += 1;
      desk.showBanner(t('evtJumperCaught'), 'match');
      ui.showFloatingFeedback('+15 Kr 🚨', 'good');
    } else {
      if (state.story) state.story.mercy += 1;
      if (Math.random() < 0.4) {
        addCredits(-10, true);
        audio.inspectMismatch();
        desk.showBanner(t('evtJumperEscapedFine'), 'mismatch');
        ui.showFloatingFeedback('-10 Kr', 'bad');
      } else {
        audio.buttonClick();
        desk.showBanner(t('evtJumperEscapedOk'), 'info');
      }
    }
  } else if (ev.type === 'riot') {
    if (actionId === 'calm') {
      audio.megaphoneNext();
      if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 8);
      if (state.story) state.story.mercy += 1;
      desk.showBanner(t('evtRiotCalmed'), 'info');
    } else if (actionId === 'guards') {
      audio.sirenDetain();
      addCredits(10);
      if (state.story) state.story.loyalty += 1;
      desk.showBanner(t('evtRiotDispersed'), 'match');
      ui.showFloatingFeedback('+10 Kr 🛡', 'good');
    } else {
      if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 12);
      desk.showBanner(t('evtRiotTimeout'), 'warn');
    }
  } else if (ev.type === 'blackout') {
    if (actionId === 'fix') {
      clearBlackout();
      addCredits(-5, true);
      audio.buttonClick();
      desk.showBanner(t('evtBlackoutFixed'), 'match');
    } else {
      audio.buttonClick();
      desk.showBanner(t('evtBlackoutDark'), 'warn');
      blackoutTimeout = setTimeout(() => {
        clearBlackout();
      }, 18000);
    }
  } else if (ev.type === 'extortion') {
    if (actionId === 'report') {
      const safeChance = (state.apartmentClass || 8) <= 7 ? 0.82 : 0.65;
      if (Math.random() < safeChance) {
        audio.coinChime();
        addCredits(15);
        if (state.story) state.story.loyalty += 1;
        desk.showBanner(t('evtExtortReportGood'), 'match');
        ui.showFloatingFeedback('+15 Kr 🚨', 'good');
      } else {
        audio.inspectMismatch();
        addCredits(-15, true);
        desk.showBanner(t('evtExtortReportBad'), 'mismatch');
        ui.showFloatingFeedback('-15 Kr', 'bad');
      }
    } else if (actionId === 'pay') {
      audio.coinChime();
      addCredits(-20, true);
      desk.showBanner(t('evtExtortPaid'), 'info');
      ui.showFloatingFeedback('-20 Kr', 'info');
    } else {
      if (Math.random() < 0.5) {
        audio.buttonClick();
        desk.showBanner(t('evtExtortBluff'), 'match');
      } else {
        audio.blastThud();
        addCredits(-25, true);
        desk.showBanner(t('evtExtortRetaliate'), 'mismatch');
        ui.showFloatingFeedback('-25 Kr', 'bad');
      }
    }
  }

  ui.renderHUD(state);
  if (state.rules) ui.renderRulebook(state.rules, state.story);
}

function startDay() {
  stopShiftTimer();
  clearActiveEvent();
  clearBlackout();
  setOverviewEventZoom(false);
  shiftEventTriggered = false;
  consecutiveInvalidInShift = 0;
  migrateCampaignState(state);
  pendingEndOfDay = false;
  isScanning = false;
  isPaused = false;
  isTransitioning = false;
  overview.setPaused(false);
  audio.setSuspended(false);
  ui.setShutterLocked(false);
  ui.setShutterOpen(false, false);
  applyUpgradeVisuals();
  state.rules = buildDayRules(state.day, state.runSeed);
  const clockBonus = (state.keepsakes || []).some((k) => k.id === 'clock_brass' && k.hung) ? 15 : 0;
  const coffeeBonus = state.upgrades?.coffeeThermos ? 20 : 0;
  state.timeLeft = state.rules.shiftDurationSec + clockBonus + coffeeBonus;
  state.citationsToday = state.mode === 'endless' ? state.citationsToday : 0;
  state.dayCorrect = 0;
  state.dayBonuses = 0;
  state.dayBribes = 0;
  state.dayFines = 0;
  state.prevSavings = state.credits;
  state.currentTraveler = null;
  state.processedInShift = 0;
  waitingForMorningBriefing = state.mode === 'campaign';
  state.briefingStandby = state.mode === 'campaign';
  tutorialStep = (state.mode === 'campaign' && state.day === 1) ? 1 : 0;
  renderTutorialBanner();
  if (state.mode === 'campaign') {
    if (!state.story) state.story = createInitialStoryState();
    if (!Array.isArray(state.story.activeNotes)) state.story.activeNotes = [];
    state.story.spawnedToday = {};
    // Automatically archive expired secret notes whose target day has already passed
    state.story.activeNotes = state.story.activeNotes.filter((n) => (n.targetDay || 0) >= state.day);
    // Auto-open the pinned notes bar on mornings when a saved reminder occurs TODAY!
    if (state.story.activeNotes.some((n) => n.targetDay === state.day)) {
      ui.notesPinOpen = true;
    }
  }

  desk.clearDesk();
  desk.clearCitation();
  overview.resetToIdle();
  ui.renderRulebook(state.rules, state.story);
  ui.renderNotesPinBar(state, dismissActiveNote);
  const activePosting = getPostingForDay(state.day);
  ui.applyPosting(activePosting);
  overview.setPosting(activePosting);
  ui.renderHUD(state);
  ui.renderBoothWall(state);
  ui.renderBooth(null, state, state.mode === 'campaign' ? t('boothBriefingHint') : t('boothClosedText'));

  if (state.mode === 'campaign') {
    const paper = getNewspaperForDay(state.day, state.rules, state.story);
    overview.setMood(paper.mood);
    saveCampaign({
      ...state,
      rules: null,
      currentTraveler: null
    });
    ui.showNewspaper(paper, () => {
      // Animate Inspector Jan Novak walking into the booth and switching on the desk lamp!
      overview.playInspectorArrival(() => {
        audio.buttonClick();
      });
      // Shift clock stays paused until the player opens the shutter & completes the Supervisor's Morning Briefing!
      ui.renderHUD(state);
      ui.setSpeech(t('boothBriefingHint'), 0, 'system');
    }, state);
  } else {
    overview.setMood(['normal', 'dawn', 'crowd', 'tank'][(state.day - 1) % 4]);
    overview.playInspectorArrival();
  }
}

function startShiftTimer() {
  stopShiftTimer();
  shiftInterval = setInterval(() => {
    if (!state || state.mode !== 'campaign' || state.gameOver || isPaused) return;
    if (state.timeLeft > 0) {
      state.timeLeft--;
      ui.renderHUD(state);
    }
    if (state.timeLeft <= 0) {
      stopShiftTimer();
      audio.dayEndBell();
      if (!state.currentTraveler) {
        triggerEndOfDay();
      } else {
        pendingEndOfDay = true;
        ui.showFloatingFeedback('SHIFT ENDING — FINISH CURRENT TRAVELER', 'info');
      }
    }
  }, 1000);
}

function stopShiftTimer() {
  if (shiftInterval) {
    clearInterval(shiftInterval);
    shiftInterval = null;
  }
}

function callNextTraveler() {
  if (!state || state.currentTraveler || state.gameOver || isTransitioning) return;

  // Player must physically open the booth shutter first!
  if (!ui.shutterOpen) {
    ui.nudgeShutter();
    ui.setSpeech(t('shutterClosedHint'), 0, 'system');
    return;
  }

  isTransitioning = true;
  desk.clearCitation();

  let traveler = null;
  if (state.mode === 'campaign') {
    if (state.story) {
      state.story.hungIds = (state.keepsakes || []).filter((k) => k.hung).map((k) => k.id);
    }
    traveler = maybeCreateStoryTraveler(state.day, state.processedInShift, state.rules, state.story);
  }
  if (!traveler) {
    const lastMilo = state.story?.lastMiloDay ?? -99;
    const miloStage = state.story?.miloStage || 0;
    const miloCooldown = miloStage >= 4 ? 5 : 4;
    const allowMilo = state.day >= 2 && state.day !== 35 && !state.rules?.citizensOnlyToday && (state.day - lastMilo >= miloCooldown);
    const forceValid = consecutiveInvalidInShift >= 3;
    traveler = generateTraveler(state.rules, { allowMilo, miloStage, forceValid });
  }
  if (!traveler.storyId?.startsWith('supervisor_')) {
    if (traveler.requiredAction === 'APPROVE') {
      consecutiveInvalidInShift = 0;
    } else {
      consecutiveInvalidInShift++;
    }
  }
  if ((traveler.isMilo || traveler.storyId === 'milo_day35') && state.story) {
    state.story.lastMiloDay = state.day;
    if (traveler.storyId === 'milo_day35' || (state.story.miloStage || 0) >= 4) {
      // Once Milo shows up with legit papers, he graduates permanently to friendly legit visits!
      state.story.miloStage = 5;
    } else {
      state.story.miloStage = Math.min(4, (state.story.miloStage || 0) + 1);
    }
  }
  const isSupervisor = !!traveler.storyId?.startsWith('supervisor_');
  if (!isSupervisor) {
    audio.megaphoneNext();
    if (tutorialStep === 5) advanceTutorial(0);
  } else if (tutorialStep === 1) {
    advanceTutorial(2);
  }
  state.currentTraveler = traveler;
  state.processedInShift = (state.processedInShift || 0) + 1;

  // Trigger overhead courtyard person walking up to Booth #4
  overview.onCallNext(traveler);
  if (traveler.isWanted) {
    ui.renderRulebook(state.rules, state.story);
  }

  // Assign natural social personality to ordinary travelers:
  // ~38% silent (hands papers without talking), ~32% brief (short greeting only), ~30% talkative (shares a life story)
  if (!traveler.storyId && !traveler.isMilo && !traveler.isPlea) {
    const rTalk = Math.random();
    traveler.talkStyle = rTalk < 0.38 ? 'silent' : rTalk < 0.70 ? 'brief' : 'talkative';
  } else {
    traveler.talkStyle = 'story';
  }

  let greeting;
  if (traveler.storyGreeting) {
    greeting = traveler.storyGreeting[getLang()] || traveler.storyGreeting.it;
  } else if (traveler.isMilo) {
    if (traveler.miloFriendChat) {
      const chat = traveler.miloFriendChat[getLang()] || traveler.miloFriendChat.it;
      greeting = chat[0];
    } else {
      const mKey = traveler.miloStage !== undefined ? `greetMilo_${traveler.miloStage}` : null;
      greeting = (mKey && t(mKey) !== mKey) ? t(mKey) : pickRandom(t('greetMilo'));
    }
  } else if (traveler.isPlea) {
    greeting = pickRandom(t('greetPlea'));
  } else if (traveler.nationId === 'VALGRAVIA') {
    greeting = applyGender(pickRandom(t('greetCitizenHome')), traveler.trueSex);
  } else {
    greeting = pickRandom(t('greetNormal')).replace('{purpose}', t(`purpose_${traveler.purpose}`));
  }

  // Animate the citizen physically walking into the booth window (natural pace)
  ui.clearDialogue();
  const callLine = isSupervisor
    ? (pickSupervisorGreetInspector(getLang()) || t('inspGreetSupervisor'))
    : t('inspCallNext');
  const callDur = ui.addDialogue('inspector', callLine, 108);
  ui.renderBooth(traveler, state, '', 'walk-in');
  ui.renderHUD(state);

  setTimeout(() => {
    isTransitioning = false;
    if (state?.currentTraveler !== traveler) return;
    const spk = traveler.storyId?.startsWith('supervisor_') ? 'supervisor' : 'citizen';
    let greetDur = 0;
    if (traveler.talkStyle === 'silent') {
      ui.addDialogue('system', pickRandom(t('silentArrive')), 0);
    } else {
      greetDur = ui.addDialogue(spk, greeting, traveler.voicePitch);
    }
    desk.renderDocuments(traveler);
    // Automatically pin any secret note delivered at the booth until its target day / traveler occurs!
    if (state.mode === 'campaign' && state.story && Array.isArray(traveler.documents)) {
      const notes = traveler.documents.filter((d) => d.type === 'secret_note');
      if (notes.length > 0) {
        if (!Array.isArray(state.story.activeNotes)) state.story.activeNotes = [];
        let added = false;
        notes.forEach((n) => {
          const nid = n.noteId || `note_${traveler.storyId || state.day}`;
          const tDay = n.targetDay ?? state.day;
          if (tDay >= state.day && !state.story.activeNotes.some((x) => x.noteId === nid)) {
            state.story.activeNotes.push({
              noteId: nid,
              receivedDay: state.day,
              targetDay: tDay,
              targetStoryId: n.targetStoryId || null,
              titleIt: n.titleIt,
              titleEn: n.titleEn,
              bodyIt: n.bodyIt,
              bodyEn: n.bodyEn
            });
            added = true;
          }
        });
        if (added) {
          ui.notesPinOpen = true;
          ui.renderNotesPinBar(state, dismissActiveNote);
          ui.showFloatingFeedback(t('notesPinSavedToast'), 'info');
        }
      }
    }
    if (traveler.miloFriendChat) {
      const chat = traveler.miloFriendChat[getLang()] || traveler.miloFriendChat.it;
      if (chat && chat[1]) {
        setTimeout(() => {
          if (state?.currentTraveler === traveler) {
            ui.setBoothMood(traveler, 'happy');
            ui.addDialogue('inspector', chat[1], 108);
          }
        }, Math.max(1150, greetDur + 280));
      }
    } else if (traveler.storySecondLine) {
      const second = traveler.storySecondLine[getLang()] || traveler.storySecondLine.it;
      const banter = traveler.supervisorBanter?.[getLang()] || traveler.supervisorBanter?.it || null;
      if (banter && banter.sup && banter.insp) {
        setTimeout(() => {
          if (state?.currentTraveler !== traveler) return;
          const b1 = ui.addDialogue(spk, banter.sup, traveler.voicePitch);
          setTimeout(() => {
            if (state?.currentTraveler !== traveler) return;
            const b2 = ui.addDialogue('inspector', banter.insp, 108);
            setTimeout(() => {
              if (state?.currentTraveler === traveler) {
                ui.addDialogue(spk, second, traveler.voicePitch);
              }
            }, Math.max(1050, b2 + 240));
          }, Math.max(1050, b1 + 240));
        }, Math.max(1150, greetDur + 260));
      } else {
        setTimeout(() => {
          if (state?.currentTraveler === traveler) {
            ui.addDialogue(spk, second, traveler.voicePitch);
          }
        }, Math.max(1150, greetDur + 260));
      }
    } else if (traveler.talkStyle === 'talkative') {
      // Spontaneous human life-story small talk (500 gender- & age-coherent 1982 stories, zero repeats until exhausted!)
      const stories = getLifeStories(getLang());
      if (Array.isArray(stories) && stories.length > 0) {
        const sex = traveler.trueSex === 'F' ? 'F' : 'M';
        const passDoc = traveler.documents?.find((d) => d.type === 'passport');
        const birthYear = passDoc?.dob ? parseInt(passDoc.dob.slice(-4), 10) : 1945;
        const currYear = state?.rules?.todayDate?.getUTCFullYear() || 1982;
        const age = Number.isFinite(birthYear) ? Math.max(18, currYear - birthYear) : 35;

        let eligible = [];
        stories.forEach((entry, i) => {
          const sGender = entry[2] || 'A';
          const minAge = entry[4] ?? 0;
          const maxAge = entry[5] ?? 99;
          if ((sGender === 'A' || sGender === sex) && age >= minAge && age <= maxAge) {
            eligible.push(i);
          }
        });
        if (eligible.length === 0) {
          stories.forEach((entry, i) => {
            const sGender = entry[2] || 'A';
            if (sGender === 'A' || sGender === sex) eligible.push(i);
          });
        }
        let unseen = eligible.filter((i) => !usedLifeStories.has(i));
        if (unseen.length === 0) {
          eligible.forEach((i) => usedLifeStories.delete(i));
          unseen = eligible;
        }
        const idx = unseen[Math.floor(Math.random() * unseen.length)];
        usedLifeStories.add(idx);
        const [citRaw, inspReply, , isWarm] = stories[idx];
        const natName = getNationById(traveler.trueNationId)?.name || 'Valgravia';
        const purpName = t(`purpose_${traveler.purpose}`);
        const citLine = applyGender(citRaw.replace('{nation}', natName).replace('{purpose}', purpName), sex);

        setTimeout(() => {
          if (state?.currentTraveler !== traveler || isPaused) return;
          if (isWarm) {
            ui.setBoothMood(traveler, 'happy');
          }
          const storyDur = ui.addDialogue('citizen', citLine, traveler.voicePitch);
          setTimeout(() => {
            if (state?.currentTraveler !== traveler || isPaused) return;
            ui.addDialogue('inspector', applyGender(inspReply, sex), 108);
          }, Math.max(1350, storyDur + 260));
        }, Math.max(1650, greetDur + 420));
      }
    }
  }, Math.max(1050, callDur + 140));
}

function confrontDiscrepancy(tr, discType, isFollowUp = false) {
  if (!tr) return;
  if (!tr.confrontedDiscrepancies) tr.confrontedDiscrepancies = new Set();
  tr.interrogated = true;
  ui.setBoothMood(tr, 'nervous');

  let inspDur = 0;
  if (!isFollowUp) {
    tr.confrontedDiscrepancies.add(discType);
    const dynamicQ = pickConfrontQuestion(discType, getLang());
    const inspKey = `inspConfront_${discType}`;
    const inspRaw = dynamicQ || (t(inspKey) !== inspKey ? t(inspKey) : t('inspConfrontGeneric'));
    inspDur = ui.addDialogue('inspector', applyGender(inspRaw, tr.trueSex), 108);
  } else {
    const pressLines = t('inspPressHarder');
    const idx = (tr.pressCount || 0) % pressLines.length;
    tr.pressCount = (tr.pressCount || 0) + 1;
    inspDur = ui.addDialogue('inspector', applyGender(pressLines[idx], tr.trueSex), 108);
  }

  setTimeout(() => {
    if (state?.currentTraveler !== tr) return;
    if (tr.isWanted) {
      ui.setBoothMood(tr, 'angry');
      ui.addDialogue('citizen', applyGender(Math.random() < 0.55 ? pickRandom(t('threatInterrogate')) : t('interrogateWanted'), tr.trueSex), tr.voicePitch);
    } else if (tr.isMilo) {
      const mKey = tr.miloStage !== undefined ? `interrogateMilo_${tr.miloStage}` : null;
      const mLine = (mKey && t(mKey) !== mKey) ? t(mKey) : t('interrogateMilo');
      if (tr.hasBribe && !tr.bribeOffered) {
        tr.bribeOffered = true;
        ui.updateBribeBar(tr);
      }
      ui.addDialogue('citizen', mLine, tr.voicePitch);
    } else if (tr.hasContraband) {
      ui.setBoothMood(tr, 'angry');
      ui.addDialogue('citizen', applyGender(Math.random() < 0.5 ? pickRandom(t('threatInterrogate')) : t('interrogateContraband'), tr.trueSex), tr.voicePitch);
    } else if (tr.hasBribe && !tr.bribeOffered) {
      tr.bribeOffered = true;
      ui.addDialogue('citizen', t('interrogateBribe', { amount: tr.bribeAmount }), tr.voicePitch);
      ui.updateBribeBar(tr);
    } else if (!tr.isPlea && Math.random() < (isFollowUp ? 0.38 : 0.22)) {
      ui.setBoothMood(tr, 'angry');
      ui.addDialogue('citizen', applyGender(pickRandom(t('threatInterrogate')), tr.trueSex), tr.voicePitch);
    } else if (isFollowUp) {
      const followReplies = t('citizenPressReplies');
      const rIdx = ((tr.pressCount || 1) - 1) % followReplies.length;
      ui.addDialogue('citizen', applyGender(followReplies[rIdx], tr.trueSex), tr.voicePitch);
    } else {
      const dynamicR = pickConfrontReply(discType, getLang());
      const replyKey = `replySpecific_${discType}`;
      const replyRaw = dynamicR || (t(replyKey) !== replyKey ? t(replyKey) : pickRandom(t('interrogateExcuses')));
      ui.addDialogue('citizen', applyGender(replyRaw, tr.trueSex), tr.voicePitch);
    }
  }, Math.max(560, inspDur + 180));
}

function interrogateTraveler() {
  const tr = state?.currentTraveler;
  if (!tr) return;

  // Anti-exploit lock: Interrogate only works AFTER the player actually spotted a discrepancy
  // (via Inspect Mode, X-Ray contraband detection, or Fingerprint mismatch)!
  const discovered = tr.discoveredDiscrepancies ? Array.from(tr.discoveredDiscrepancies) : [];
  if (tr.foundDiscrepancy?.type && !discovered.includes(tr.foundDiscrepancy.type)) {
    discovered.unshift(tr.foundDiscrepancy.type);
  }
  if (discovered.length === 0) {
    ui.setInterrogateEnabled(false);
    desk.showBanner(t('interrogateLockedHint'), 'warn');
    return;
  }

  audio.buttonClick();
  tr.interrogated = true;

  if (!tr.confrontedDiscrepancies) tr.confrontedDiscrepancies = new Set();
  const unconfronted = discovered.find((type) => !tr.confrontedDiscrepancies.has(type));
  if (unconfronted) {
    confrontDiscrepancy(tr, unconfronted, false);
  } else {
    confrontDiscrepancy(tr, discovered[0] || '', true);
  }
}

function getDocDisplayName(docType) {
  if (docType === 'entry_permit') return t('docEntryPermit');
  if (docType === 'id_card') return t('docIdCard');
  if (docType === 'vaccine_cert') return t('docVaccine');
  if (docType === 'work_pass') return t('docWorkPass');
  return t('docPassport');
}

function askMissingDocument() {
  const tr = state?.currentTraveler;
  if (!tr) return;
  audio.buttonClick();

  const missingTypeMap = {
    entry_permit: 'missing_entry_permit',
    id_card: 'missing_id_card',
    vaccine_cert: 'missing_vaccine',
    work_pass: 'missing_work_pass'
  };

  // Case 1: Traveler forgot a required document in their coat pocket -> Inspector asks, they hand it over!
  if (tr.pocketDocs && tr.pocketDocs.length > 0) {
    const doc = tr.pocketDocs.shift();
    const mType = missingTypeMap[doc.type];
    const askKey = mType ? `inspAskDoc_${mType}` : 'inspAskDocGeneric';
    const askDur = ui.addDialogue('inspector', t(askKey), 108);

    tr.documents.push(doc);
    if (mType) {
      tr.discrepancies = tr.discrepancies.filter((d) => d.type !== mType);
      tr.requiredAction = computeRequiredAction(tr.discrepancies);
    }

    const docLabel = getDocDisplayName(doc.type);
    setTimeout(() => {
      if (state?.currentTraveler !== tr) return;
      desk.addDocument(doc);
      ui.addDialogue('citizen', t('askDocHanded', { doc: docLabel }), tr.voicePitch);
      ui.showFloatingFeedback(t('toastDocHanded', { doc: docLabel }), 'info');
    }, Math.max(480, askDur + 160));
    return;
  }

  // Case 2: Traveler truly lacks a required document -> ONLY confess if the inspector already spotted it via INSPECT!
  // Otherwise give a neutral non-spoiler answer so clicking "Ask Doc." blindly never reveals hidden discrepancies.
  const discoveredMissing = tr.discoveredDiscrepancies
    ? Array.from(tr.discoveredDiscrepancies).find((k) => k.startsWith('missing_'))
    : null;
  if (discoveredMissing) {
    const askKey = `inspAskDoc_${discoveredMissing}`;
    const askDur = ui.addDialogue('inspector', t(askKey) !== askKey ? t(askKey) : t('inspAskDocGeneric'), 108);
    setTimeout(() => {
      if (state?.currentTraveler !== tr) return;
      ui.setBoothMood(tr, 'nervous');
      const key = `askDocNone_${discoveredMissing}`;
      ui.addDialogue('citizen', applyGender(t(key), tr.trueSex), tr.voicePitch);
      if (tr.hasBribe && !tr.bribeOffered) {
        tr.bribeOffered = true;
        ui.updateBribeBar(tr);
      }
    }, Math.max(480, askDur + 160));
    return;
  }

  // Case 3: No forgotten pocket documents -> neutral non-spoiler reply
  const askDur = ui.addDialogue('inspector', t('inspAskDocGeneric'), 108);
  setTimeout(() => {
    if (state?.currentTraveler === tr) {
      ui.addDialogue('citizen', t('askDocNoMorePapers'), tr.voicePitch);
    }
  }, Math.max(450, askDur + 160));
}

function acceptBribe() {
  const tr = state?.currentTraveler;
  if (!tr || !tr.bribeOffered || tr.bribeAccepted) return;
  tr.bribeAccepted = true;
  state.credits += tr.bribeAmount;
  state.dayBribes += tr.bribeAmount;
  if (state.story) state.story.bribesTaken = (state.story.bribesTaken || 0) + 1;
  audio.coinChime();
  ui.updateBribeBar(tr);
  ui.setSpeech(t('bribeAccepted'), tr.voicePitch);
  ui.renderHUD(state);
}

function refuseBribe() {
  const tr = state?.currentTraveler;
  if (!tr || !tr.bribeOffered) return;
  tr.bribeRefused = true;
  audio.buttonClick();
  ui.updateBribeBar(tr);
  ui.setSpeech(t('bribeRefused'), tr.voicePitch);
}

function runFingerprintCheck() {
  const tr = state?.currentTraveler;
  if (!tr) return;
  if (tr.documents.some((d) => d.type === 'fingerprint_card')) {
    audio.paperRustle();
    desk.focusDocumentByType('fingerprint_card');
    return;
  }

  const passport = tr.documents.find((d) => d.type === 'passport');
  const name = passport?.name || '---';
  const identityFraud = tr.discrepancies.some(
    (d) => d.type === 'photo_mismatch' || d.type === 'wanted_criminal' || d.type === 'permit_name_mismatch'
  );
  const seed = ((tr.seqId || 7) * 17 + name.length * 13) % 97;
  const livePattern = seed % 3;
  const filePattern = identityFraud ? (livePattern + 1) % 3 : livePattern;

  const fpDoc = {
    type: 'fingerprint_card',
    name,
    livePattern,
    filePattern,
    liveSeed: seed,
    fileSeed: identityFraud ? seed + 19 : seed,
    matched: !identityFraud
  };
  tr.documents.push(fpDoc);
  tr.fingerprinted = true;
  audio.stamp(false);
  desk.addDocument(fpDoc);
  desk.showBanner(identityFraud ? t('fpMismatch') : t('fpScanningToast'), identityFraud ? 'mismatch' : 'info');
  if (identityFraud) {
    const discType = tr.isWanted ? 'wanted_criminal' : 'photo_mismatch';
    tr.foundDiscrepancy = { type: discType, reasonKey: tr.isWanted ? 'disc_wanted_criminal' : 'disc_fp_mismatch' };
    if (!tr.discoveredDiscrepancies) tr.discoveredDiscrepancies = new Set();
    tr.discoveredDiscrepancies.add(discType);
    ui.setInterrogateEnabled(true);
    ui.setBoothMood(tr, 'nervous');
    checkAndUnlockMedals('fingerprint_caught');
  }
}

function runXrayScan() {
  const tr = state?.currentTraveler;
  if (!tr || isScanning) return;
  isScanning = true;
  const fast = !!state.upgrades?.fastScan;
  audio.scannerSweep(fast);
  ui.startXraySweep(tr, fast);
  desk.showBanner(t('scannerScanning'), 'info');

  const delay = fast ? 420 : 1080;
  setTimeout(() => {
    isScanning = false;
    if (state?.currentTraveler !== tr) return;
    tr.scanned = true;
    ui.finishXraySweep();

    // Print a realistic Front/Back Body Scan card onto the desk (once per traveler; re-focus if already printed)
    if (!tr.documents.some((d) => d.type === 'body_scan')) {
      const scanDoc = {
        type: 'body_scan',
        sex: tr.trueSex,
        weight: tr.trueWeight,
        hasContraband: tr.hasContraband,
        contrabandType: tr.contrabandType || 'drugs',
        benignItem: tr.benignItem || null
      };
      tr.documents.push(scanDoc);
      desk.addDocument(scanDoc);
    } else {
      desk.focusDocumentByType('body_scan');
    }

    // Show result banner & alert chime right as the scan printout finishes ejecting upward!
    setTimeout(() => {
      if (state?.currentTraveler !== tr) return;
      if (tr.hasContraband) {
        audio.inspectMismatch();
        tr.foundDiscrepancy = { type: 'contraband', reasonKey: 'disc_contraband' };
        if (!tr.discoveredDiscrepancies) tr.discoveredDiscrepancies = new Set();
        tr.discoveredDiscrepancies.add('contraband');
        ui.setInterrogateEnabled(true);
        const itemName = t(`contra_${tr.contrabandType || 'drugs'}`);
        desk.showBanner(`${t('scannerFound')} — ${itemName}`, 'mismatch');
        ui.showFloatingFeedback(itemName, 'bad');
      } else {
        audio.inspectMatch();
        desk.showBanner(t('scannerClean'), 'match');
      }
    }, 1060);
  }, delay);
}

function returnDocuments() {
  const tr = state?.currentTraveler;
  if (!tr) return;
  const passport = tr.documents.find((d) => d.type === 'passport');
  if (!passport || !passport.stamp) {
    audio.inspectMismatch();
    desk.showBanner(t('needStampFirst'), 'warn');
    desk.setStampRackOpen(true);
    return;
  }

  const decision = passport.stamp; // 'APPROVE' | 'DENY'
  resolveTraveler(decision);
}

function detainTraveler() {
  const tr = state?.currentTraveler;
  if (!tr) return;
  audio.sirenDetain();
  // Automatically slam steel shutter shut for inspector safety during detention!
  if (ui.shutterOpen) {
    ui.setShutterOpen(false, true);
  }
  ui.showFloatingFeedback(t('toastShutterLockdown'), 'info');
  resolveTraveler('DETAIN');
}

function resolveTraveler(decision) {
  const tr = state.currentTraveler;
  if (!tr) return;
  const isSupervisor = !!tr.storyId?.startsWith('supervisor_');

  state.totalProcessed++;
  let isCorrect = false;
  let citationDetail = '';
  let bonus = 0;

  if (decision === 'APPROVE') {
    if (tr.requiredAction === 'APPROVE') {
      isCorrect = true;
    } else if (tr.isWanted) {
      citationDetail = t('citationMissedWanted', { reason: tr.wantedRef.name });
    } else if (tr.hasContraband) {
      citationDetail = t('citationMissedContraband');
    } else {
      const reason = tr.discrepancies[0] ? t(tr.discrepancies[0].reasonKey) : '';
      citationDetail = t('citationWrongApprove', { reason });
    }
  } else if (decision === 'DENY') {
    if (tr.requiredAction === 'DENY' || tr.requiredAction === 'DETAIN_OR_DENY') {
      isCorrect = true;
    } else if (tr.requiredAction === 'DETAIN') {
      citationDetail = t('citationMissedWanted', { reason: tr.wantedRef.name });
    } else {
      citationDetail = t('citationWrongDeny');
    }
  } else if (decision === 'DETAIN') {
    if (tr.requiredAction === 'DETAIN' || tr.requiredAction === 'DETAIN_OR_DENY') {
      isCorrect = true;
      bonus = (tr.isWanted || tr.hasContraband) ? state.rules.detainBonus : 5;
      if (state.upgrades?.speakerAmp) bonus += 5;
      if (tr.isWanted || tr.hasContraband) {
        checkAndUnlockMedals('detained_threat');
      }
      if (tr.wantedRef) {
        tr.wantedRef.caught = true;
        ui.renderRulebook(state.rules, state.story);
      }
    } else {
      citationDetail = t('citationWrongDetain');
    }
  }

  // Reaction mood on decision (clearly visible on the high-detail face!)
  let reaction;
  if (decision === 'APPROVE') {
    reaction = pickRandom(t('reactionApproved'));
    ui.setBoothMood(tr, isSupervisor ? 'neutral' : 'happy');
  } else if (decision === 'DENY') {
    reaction = pickRandom(t('reactionDenied'));
    ui.setBoothMood(tr, tr.isPlea ? 'pleading' : 'angry');
  } else {
    reaction = pickRandom(t('reactionDetained'));
    ui.setBoothMood(tr, 'angry');
  }

  if (isCorrect) {
    state.totalCorrect++;
    state.dayCorrect++;
    state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);

    const aptBonus = state.mode === 'campaign'
      ? (APARTMENT_CLASSES[state.apartmentClass || 8]?.salaryBonus || 0)
      : 0;
    const stampOilBonus = state.upgrades?.stampOil ? 1 : 0;
    const baseReward = state.rules.rewardPerCorrect + aptBonus + stampOilBonus;
    const streakBonus = state.mode === 'endless' ? Math.min(10, Math.floor(state.streak / 3)) : 0;
    const earned = baseReward + bonus + streakBonus;
    state.credits += earned;
    state.dayBonuses += bonus + streakBonus;

    audio.coinChime();
    ui.showFloatingFeedback(
      bonus > 0
        ? t('outcomeDetainBonus', { reward: earned })
        : t('outcomeCorrect', { reward: earned }),
      'good'
    );
  } else {
    state.streak = 0;
    state.citationsToday++;
    let fine = 0;
    let isWarning = false;
    if (state.mode === 'campaign') {
      if (state.citationsToday <= 2) {
        isWarning = true;
      } else {
        fine = (state.citationsToday - 2) * 5;
        state.credits -= fine;
        state.dayFines += fine;
      }
    }

    const penaltyText = isWarning
      ? t('citationWarning')
      : state.mode === 'endless'
        ? `${t('citationsLabel')}: ${state.citationsToday} / ${state.maxCitations}`
        : t('citationPenalty', { fine });

    desk.printCitation(t('citationHeader'), citationDetail, penaltyText, isWarning);
  }

  // For DETAIN: guards immediately rush up and pin the suspect right outside Booth #4 while the verbal exchange plays out,
  // and ONLY march them off into the DETAIN cell once the Inspector delivers the final order!
  if (decision === 'DETAIN') {
    ui.setShutterLocked(true);
    overview.onDetainRestrain();
  }

  // Record narrative consequences for story characters
  if (state.mode === 'campaign' && state.story && tr.storyId) {
    const storyRes = recordStoryOutcome(state.story, tr, decision, state.day);
    if (storyRes.giftCredits > 0) {
      state.credits += storyRes.giftCredits;
      state.dayBonuses += storyRes.giftCredits;
      ui.showFloatingFeedback(t('storyGiftReceived', { amount: storyRes.giftCredits }), 'good');
    }
    if (storyRes.healFamily) {
      state.family.forEach((m) => { if (m.alive) m.sick = false; });
      ui.showFloatingFeedback(t('storyFamilyHealed'), 'info');
    }
    if (storyRes.giftedKeepsake) {
      grantKeepsake(storyRes.giftedKeepsake);
    }
    // Automatically clear any pinned secret note whose referenced story character was just resolved!
    if (Array.isArray(state.story.activeNotes) && state.story.activeNotes.length > 0) {
      const before = state.story.activeNotes.length;
      state.story.activeNotes = state.story.activeNotes.filter((n) => n.targetStoryId !== tr.storyId);
      if (state.story.activeNotes.length !== before) {
        ui.renderNotesPinBar(state, dismissActiveNote);
      }
    }
    ui.renderRulebook(state.rules, state.story);
  }

  // Mercy & Friendship keepsakes when letting non-story struggling travelers or Milo through!
  if (state.mode === 'campaign' && decision === 'APPROVE' && !tr.storyId) {
    if (tr.isMilo) {
      grantKeepsake('milo_pennant');
    } else if (!isCorrect && tr.isPlea && Math.random() < 0.55) {
      if (!grantKeepsake('mercy_postcard')) {
        grantKeepsake('mercy_painting');
      }
    }
  }

  // Build a natural conversational back-and-forth exchange (Inspector -> Citizen -> Inspector closing)
  const reasonObj = tr.foundDiscrepancy || tr.discrepancies[0] || null;
  const discType = reasonObj?.type || '';

  let inspLine1 = '';
  let citizenReply = reaction;
  let inspClosing = null;

  const replySpeaker = isSupervisor ? 'supervisor' : 'citizen';
  const storyConv = (!isSupervisor && tr.storyId)
    ? getStoryPostDecisionConv(tr, decision, state.story)
    : null;

  let silentExitAction = null;
  if (storyConv) {
    [inspLine1, citizenReply, inspClosing] = storyConv.lines;
    if (storyConv.mood && decision !== 'DETAIN') {
      ui.setBoothMood(tr, storyConv.mood);
    }
    if (storyConv.shake) shakeBooth();
  } else if (decision === 'APPROVE') {
    if (isSupervisor) {
      const exch = pickSupervisorApproveExchange(getLang());
      inspLine1 = exch?.insp || pickRandom(t('inspApproveSupervisor'));
      citizenReply = exch?.sup || pickRandom(t('supervisorApprovedReplies'));
    } else if (tr.miloFriendChat) {
      const chat = tr.miloFriendChat[getLang()] || tr.miloFriendChat.it;
      inspLine1 = pickRandom(t('inspApproveList'));
      citizenReply = chat?.[2] || pickRandom(t('reactionApproved'));
    } else if (tr.talkStyle === 'silent') {
      inspLine1 = pickRandom(t('inspApproveList'));
      citizenReply = null;
      silentExitAction = pickRandom(t('silentApprove'));
    } else {
      inspLine1 = pickRandom(t('inspApproveList'));
      citizenReply = pickRandom(t('reactionApproved'));
    }
  } else if (decision === 'DENY') {
    if (isSupervisor) {
      inspLine1 = t('denyConv_generic')[0];
      citizenReply = t('supervisorDeniedReply');
      inspClosing = null;
      shakeBooth();
    } else {
      const convKey = `denyConv_${discType}`;
      const conv = pickDenyConv(discType, getLang()) || (Array.isArray(t(convKey)) ? t(convKey) : t('denyConv_generic'));
      inspLine1 = applyGender(conv[0], tr.trueSex);
      const hostileThreat = !tr.isMilo && !tr.isPlea && (tr.isWanted || tr.hasContraband || Math.random() < 0.34);
      if (tr.talkStyle === 'silent' && !hostileThreat && Math.random() < 0.45) {
        citizenReply = null;
        inspClosing = null;
        silentExitAction = pickRandom(t('silentDeny'));
      } else {
        citizenReply = applyGender(hostileThreat ? pickRandom(t('threatDenied')) : conv[1], tr.trueSex);
        inspClosing = applyGender(conv[2], tr.trueSex);
      }
      if (hostileThreat) shakeBooth();
    }
  } else {
    if (isSupervisor) {
      inspLine1 = applyGender(t('detainConv_generic')[0], tr.trueSex);
      citizenReply = t('supervisorDetainedReply');
      inspClosing = null;
    } else {
      let detType = 'generic';
      if (tr.isWanted || discType === 'wanted_criminal') detType = 'wanted_criminal';
      else if (tr.hasContraband || discType === 'contraband') detType = 'contraband';
      else if (tr.requiredAction === 'DETAIN_OR_DENY') detType = 'forgery';
      const conv = pickDetainConv(detType, getLang()) || t(`detainConv_${detType}`);
      inspLine1 = applyGender(conv[0], tr.trueSex);
      const hostileThreat = !tr.isMilo && (tr.isWanted || tr.hasContraband || Math.random() < 0.55);
      citizenReply = applyGender(hostileThreat ? pickRandom(t('threatDetained')) : conv[1], tr.trueSex);
      inspClosing = applyGender(conv[2], tr.trueSex);
    }
  }

  state.currentTraveler = null;
  isTransitioning = true;
  desk.clearDesk();
  const d1 = ui.addDialogue('inspector', inspLine1, 108);
  document.getElementById('btn-next').disabled = true;
  document.getElementById('btn-return').disabled = true;
  document.getElementById('btn-interrogate').disabled = true;
  const askBtnEl = document.getElementById('btn-ask-doc');
  if (askBtnEl) askBtnEl.disabled = true;
  const fpBtnEl = document.getElementById('btn-fingerprint');
  if (fpBtnEl) fpBtnEl.disabled = true;
  document.getElementById('btn-scan').disabled = true;
  document.getElementById('btn-detain').disabled = true;
  ui.renderHUD(state);

  // When detained, two armed Security Guards step in beside the citizen (visible through the shutter's armored bulletproof visor slit!)
  // and hold them during the verbal confrontation before marching them out together!
  if (decision === 'DETAIN') {
    ui.showDetainEscortInBooth(overview.getActiveGuardCount());
  }

  // Beat 1: Citizen/Supervisor responds naturally right after Inspector finishes speaking (or exits silently!)
  setTimeout(() => {
    if (!state || state.gameOver) return;
    let d2 = 0;
    if (silentExitAction) {
      ui.addDialogue('system', silentExitAction, 0);
    } else if (citizenReply) {
      d2 = ui.addDialogue(replySpeaker, citizenReply, tr.voicePitch);
    }

    // Beat 2: Inspector delivers closing retort after Citizen finishes speaking
    const nextDelay = silentExitAction
      ? 520
      : Math.max(storyConv ? 1550 : (inspClosing ? 1150 : 1200), d2 + 240);
    setTimeout(() => {
      if (!state || state.gameOver) return;
      let d3 = 0;
      if (inspClosing) {
        d3 = ui.addDialogue('inspector', inspClosing, 108);
      }

      const finishTransition = () => {
        isTransitioning = false;
        if (!state || state.gameOver) return;
        // Start the shift countdown right after the Supervisor finishes the Morning Briefing!
        if (state.mode === 'campaign' && state.briefingStandby) {
          state.briefingStandby = false;
          startShiftTimer();
          ui.renderHUD(state);
          ui.showFloatingFeedback(t('toastShiftStarted'), 'info');
          if (tutorialStep >= 1 && tutorialStep <= 4) advanceTutorial(5);
        }
        if (!state.currentTraveler) {
          ui.renderBooth(null, state, null);
          // Potentially trigger a random border emergency event between travelers!
          if (!activeEvent && !pendingEndOfDay && !isPaused) {
            if (state.mode === 'campaign' && state.day >= 2 && !shiftEventTriggered) {
              if ((state.processedInShift === 2 && Math.random() < 0.80) || state.processedInShift >= 3) {
                triggerRandomEvent();
              }
            } else if (state.mode === 'endless' && state.totalProcessed > 0 && state.totalProcessed % 5 === 0) {
              triggerRandomEvent();
            }
          }
        }
      };

      if (decision === 'DETAIN') {
        // Wait for the final line of dialogue to finish while both guards hold the suspect at Booth #4,
        // THEN march all 3 (Guard + Citizen + Guard) off together in the booth visor AND courtyard minimap!
        setTimeout(() => {
          if (!state || state.gameOver) return;
          overview.releaseDetainedToCell();
          ui.playExitAnimation('DETAIN');
          setTimeout(() => {
            if (state && !state.currentTraveler) {
              ui.clearBoothActor();
            }
            ui.setShutterLocked(false);
            finishTransition();
          }, 1350);
        }, Math.max(storyConv ? 650 : 380, d3 > 0 ? d3 + 180 : 0));
      } else {
        const baseWalkWait = storyConv ? 1150 : (inspClosing ? 720 : 0);
        setTimeout(() => {
          if (!state || state.gameOver) return;
          overview.onDecision(decision);
          ui.playExitAnimation(decision);
          setTimeout(finishTransition, 1550);
        }, Math.max(baseWalkWait, d3 > 0 ? d3 + 180 : 0));
      }
    }, nextDelay);
  }, Math.max(880, d1 + 200));

  // Update high-score records
  if (state.mode === 'endless') {
    updateRecords({
      endlessBestScore: state.credits,
      endlessBestStreak: state.bestStreak
    });

    // Check Endless Game Over
    if (state.citationsToday >= state.maxCitations) {
      triggerGameOver(t('endlessGameOver', { max: state.maxCitations }));
      return;
    }

    // Endless infinite progression: evolve tier & directives every 8 travelers!
    const nextTier = 1 + Math.floor(state.totalProcessed / 8);
    if (nextTier > state.day) {
      state.day = nextTier;
      state.rules = buildDayRules(state.day, state.runSeed);
      overview.setMood(['normal', 'dawn', 'crowd', 'tank'][(state.day - 1) % 4]);
      ui.renderRulebook(state.rules, state.story);
      ui.renderHUD(state);
      ui.showFloatingFeedback(t('outcomeEndlessUpgrade', { tier: state.day }), 'info');
      audio.dayEndBell();
    }
  } else {
    updateRecords({
      campaignBestDays: state.day,
      campaignBestProcessed: state.totalProcessed
    });

    if (pendingEndOfDay) {
      pendingEndOfDay = false;
      setTimeout(() => triggerEndOfDay(), 650);
    }
  }
}

function triggerEndOfDay() {
  stopShiftTimer();
  clearActiveEvent();
  clearBlackout();
  setOverviewEventZoom(false);
  ui.setShutterOpen(false, true);
  const aptBonus = APARTMENT_CLASSES[state.apartmentClass || 8]?.salaryBonus || 0;
  const stampOilBonus = state.upgrades?.stampOil ? 1 : 0;
  const effectiveRate = state.rules.rewardPerCorrect + aptBonus + stampOilBonus;
  const salary = state.dayCorrect * effectiveRate;
  const summary = {
    prevSavings: state.prevSavings,
    correctCount: state.dayCorrect,
    rate: effectiveRate,
    salary,
    bonuses: state.dayBonuses,
    bribes: state.dayBribes,
    fines: state.dayFines
  };

  ui.renderEndOfDay(state, summary, (endingBalance, expenses) => {
    state.credits = endingBalance;
    checkAndUnlockMedals('eod_complete');
    const warmProtected = !!(
      APARTMENT_CLASSES[state.apartmentClass || 8]?.warmShield ||
      state.upgrades?.winterGear
    );

    // Simulate family survival
    state.family.forEach((m, idx) => {
      if (!m.alive) return;
      const memberWarm = warmProtected || (idx === 0 && !!state.upgrades?.annaCoat) || (idx === 1 && !!state.upgrades?.lukasToy);
      if (expenses.medicine && m.sick) {
        m.sick = false;
      }
      if (!expenses.food) {
        if (m.hungry) m.sick = true;
        m.hungry = true;
      } else {
        m.hungry = false;
      }
      if (!expenses.heat && !memberWarm) {
        if (m.cold) m.sick = true;
        m.cold = true;
      } else {
        m.cold = false;
      }
      // If sick + starving/freezing simultaneously, member is lost
      if (m.sick && (m.hungry || m.cold) && !expenses.medicine) {
        m.alive = false;
      }
    });

    const anyAlive = state.family.some((m) => m.alive);
    if (state.credits < 0) {
      clearCampaign();
      triggerGameOver(t('gameOverBankrupt'));
      return;
    }
    if (!anyAlive) {
      clearCampaign();
      triggerGameOver(t('gameOverFamily'));
      return;
    }

    const proceedToNextMorning = () => {
      state.day++;
      updateRecords({
        campaignBestDays: state.day,
        campaignBestProcessed: state.totalProcessed
      });
      checkAndUnlockMedals();

      // Official Regional/National Transfer Orders on Day 51, 76, 101, 126, 151... infinitely!
      if (isTransferDay(state.day) && state.story) {
        const nextPosting = getPostingForDay(state.day);
        const transferKey = `transfer_day_${state.day}`;
        if (!state.story.flags[transferKey]) {
          state.story.flags[transferKey] = true;
          state.story.log.push({
            day: state.day,
            it: `TRASFERIMENTO UFFICIALE: assegnato a ${nextPosting.shortIt}!`,
            en: `OFFICIAL TRANSFER: reassigned to ${nextPosting.shortEn}!`
          });
          const transferOrder = buildTransferOrder(state.day, state.story);
          const acc = state.totalProcessed > 0
            ? Math.round((state.totalCorrect / state.totalProcessed) * 100)
            : 100;
          const stats = t('summaryStats', {
            days: state.day - 1,
            processed: state.totalProcessed,
            acc
          });
          ui.showEndingModal(
            transferOrder,
            state.day,
            stats,
            () => startDay(),
            () => returnToMenu()
          );
          return;
        }
      }

      startDay();
    };

    if (shouldShowHomeScene(state, summary)) {
      showHomeSceneModal(state, summary, expenses, proceedToNextMorning);
    } else {
      proceedToNextMorning();
    }
  });
}

function triggerGameOver(reasonText) {
  stopShiftTimer();
  clearActiveEvent();
  clearBlackout();
  state.gameOver = true;
  const acc = state.totalProcessed > 0
    ? Math.round((state.totalCorrect / state.totalProcessed) * 100)
    : 100;
  const stats = t('summaryStats', {
    days: state.day,
    processed: state.totalProcessed,
    acc
  });

  const modeToRestart = state.mode;
  ui.showGameOver(
    reasonText,
    stats,
    () => startNewGame(modeToRestart),
    () => returnToMenu()
  );
}

function startNewGame(mode) {
  audio.buttonClick();
  state = mode === 'endless' ? createInitialEndless() : createInitialCampaign();
  showScreen('screen-game');
  if (mode === 'campaign') {
    ui.showPrologue(() => {
      startDay();
    });
  } else {
    startDay();
  }
}

function continueCampaign() {
  const saved = loadCampaign();
  if (!saved) return startNewGame('campaign');
  audio.buttonClick();
  state = saved;
  showScreen('screen-game');
  startDay();
}

function setPaused(paused) {
  if (!state || state.gameOver) return;
  if (!document.getElementById('screen-game').classList.contains('active')) return;
  // Don't open pause over newspaper / end-of-day / ending modals
  if (
    paused &&
    (document.getElementById('eod-modal').classList.contains('open') ||
      document.getElementById('newspaper-modal').classList.contains('open') ||
      document.getElementById('prologue-modal')?.classList.contains('open') ||
      document.getElementById('ending-modal').classList.contains('open') ||
      document.getElementById('wall-modal')?.classList.contains('open'))
  ) {
    return;
  }
  isPaused = !!paused;
  overview.setPaused(isPaused);
  audio.setSuspended(isPaused);
  const modal = document.getElementById('pause-modal');
  if (modal) modal.classList.toggle('open', isPaused);
}

function returnToMenu() {
  isPaused = false;
  clearActiveEvent();
  clearBlackout();
  setOverviewEventZoom(false);
  overview.setPaused(false);
  audio.setSuspended(false);
  const pauseModal = document.getElementById('pause-modal');
  if (pauseModal) pauseModal.classList.remove('open');
  stopShiftTimer();
  ui.toggleRulebook(false);
  showScreen('screen-menu');
  ui.renderMenu(loadCampaign(), loadRecords());
}

// ==================== WIRE UP ALL CONTROLS ====================
function bindEvents() {
  // Language toggle (menu + HUD)
  const handleLangToggle = () => {
    audio.buttonClick();
    const next = getLang() === 'it' ? 'en' : 'it';
    setLang(next);
    settings.lang = next;
    saveSettings(settings);
  };
  document.getElementById('menu-lang-btn').addEventListener('click', handleLangToggle);
  document.getElementById('btn-lang').addEventListener('click', handleLangToggle);

  onLangChange(() => {
    updateToggleButtons();
    ui.refreshStaticText(state);
    if (state) ui.applyPosting(getPostingForDay(state.day));
    ui.renderMenu(loadCampaign(), loadRecords());
    if (state?.currentTraveler) {
      desk.renderDocuments(state.currentTraveler);
    }
    if (activeEvent) renderActiveEventBanner();
    renderTutorialBanner();
  });

  // CRT toggle
  const handleCrtToggle = () => {
    audio.buttonClick();
    settings.crt = !settings.crt;
    document.body.classList.toggle('crt-on', settings.crt);
    saveSettings(settings);
    updateToggleButtons();
  };
  document.getElementById('menu-crt-btn').addEventListener('click', handleCrtToggle);
  document.getElementById('btn-crt').addEventListener('click', handleCrtToggle);

  // Mute toggle
  const handleMuteToggle = () => {
    settings.muted = !settings.muted;
    audio.setMuted(settings.muted);
    if (!settings.muted) audio.buttonClick();
    saveSettings(settings);
    updateToggleButtons();
  };
  document.getElementById('menu-mute-btn').addEventListener('click', handleMuteToggle);
  document.getElementById('btn-mute').addEventListener('click', handleMuteToggle);

  // Ambience toggle
  const handleAmbToggle = () => {
    settings.ambience = !settings.ambience;
    if (settings.ambience && settings.muted) {
      settings.muted = false;
      audio.setMuted(false);
    }
    audio.setAmbience(settings.ambience);
    audio.buttonClick();
    saveSettings(settings);
    updateToggleButtons();
  };
  document.getElementById('menu-amb-btn')?.addEventListener('click', handleAmbToggle);
  document.getElementById('btn-amb')?.addEventListener('click', handleAmbToggle);

  // Slavic Folk Music toggle
  const handleMusToggle = () => {
    settings.music = !settings.music;
    if (settings.music && settings.muted) {
      settings.muted = false;
      audio.setMuted(false);
    }
    audio.setMusic(settings.music);
    audio.buttonClick();
    saveSettings(settings);
    updateToggleButtons();
  };
  document.getElementById('menu-mus-btn')?.addEventListener('click', handleMusToggle);
  document.getElementById('btn-mus')?.addEventListener('click', handleMusToggle);

  // Menu buttons
  document.getElementById('menu-map-btn')?.addEventListener('click', () => {
    openContinentMapModal(null);
  });
  document.getElementById('menu-medals-btn')?.addEventListener('click', () => {
    audio.buttonClick();
    ui.openMedalsModal(loadMedals());
  });
  const handleOpenSaveTransfer = () => {
    audio.buttonClick();
    if (state?.mode === 'campaign' && !state.gameOver) {
      saveCampaign({ ...state, rules: null, currentTraveler: null });
    }
    ui.openSaveTransferModal((payload) => {
      if (payload?.settings?.lang) {
        setLang(payload.settings.lang);
      }
      updateToggleButtons();
      ui.renderMenu(loadCampaign(), loadRecords());
    });
  };
  document.getElementById('menu-save-btn')?.addEventListener('click', handleOpenSaveTransfer);
  document.getElementById('btn-pause-save')?.addEventListener('click', handleOpenSaveTransfer);
  document.getElementById('btn-continue-campaign').addEventListener('click', continueCampaign);
  document.getElementById('btn-new-campaign').addEventListener('click', () => startNewGame('campaign'));
  document.getElementById('btn-start-endless').addEventListener('click', () => startNewGame('endless'));
  document.getElementById('btn-menu').addEventListener('click', () => {
    audio.buttonClick();
    returnToMenu();
  });
  document.getElementById('btn-pause').addEventListener('click', () => {
    audio.buttonClick();
    setPaused(!isPaused);
  });
  document.getElementById('btn-pause-resume').addEventListener('click', () => {
    audio.buttonClick();
    setPaused(false);
  });
  document.getElementById('btn-pause-menu').addEventListener('click', () => {
    audio.buttonClick();
    returnToMenu();
  });

  // Booth actions
  document.getElementById('btn-next').addEventListener('click', callNextTraveler);
  document.getElementById('btn-interrogate').addEventListener('click', interrogateTraveler);
  const askBtn = document.getElementById('btn-ask-doc');
  if (askBtn) askBtn.addEventListener('click', askMissingDocument);
  document.getElementById('btn-fingerprint')?.addEventListener('click', runFingerprintCheck);
  document.getElementById('btn-scan').addEventListener('click', runXrayScan);
  document.getElementById('btn-detain').addEventListener('click', detainTraveler);
  document.getElementById('btn-accept-bribe').addEventListener('click', acceptBribe);
  document.getElementById('btn-refuse-bribe').addEventListener('click', refuseBribe);

  // Desk tools
  document.getElementById('btn-inspect').addEventListener('click', () => desk.toggleInspectMode());
  document.getElementById('btn-rulebook').addEventListener('click', () => {
    ui.toggleRulebook();
    if (ui.rulebookOpen && tutorialStep === 2) advanceTutorial(3);
  });
  document.getElementById('btn-map')?.addEventListener('click', () => {
    openContinentMapModal(state);
  });
  document.getElementById('btn-wanted-pin')?.addEventListener('click', () => {
    audio.buttonClick();
    ui.toggleWantedPin(undefined, state?.rules);
  });
  document.getElementById('btn-notes-pin')?.addEventListener('click', () => {
    audio.paperRustle();
    ui.toggleNotesPin(undefined, state, dismissActiveNote);
  });
  document.getElementById('btn-rb-close').addEventListener('click', () => ui.toggleRulebook(false));
  document.getElementById('btn-stamps').addEventListener('click', () => desk.toggleStampRack());
  document.getElementById('btn-arrange').addEventListener('click', () => desk.arrangeDocuments(false));
  document.getElementById('btn-wall')?.addEventListener('click', openBoothWall);
  ui.initWallDrag(
    () => state,
    () => {
      if (state?.mode === 'campaign') {
        saveCampaign({ ...state, rules: null, currentTraveler: null });
      }
    },
    openBoothWall
  );
  document.getElementById('btn-return').addEventListener('click', returnDocuments);

  // Stamp bar
  document.getElementById('stamp-arm-approve').addEventListener('click', () => desk.armStamp('APPROVE'));
  document.getElementById('stamp-arm-deny').addEventListener('click', () => desk.armStamp('DENY'));
  document.getElementById('btn-quick-approve').addEventListener('click', () => desk.applyStampToPassport('APPROVE'));
  document.getElementById('btn-quick-deny').addEventListener('click', () => desk.applyStampToPassport('DENY'));

  // Rulebook bookmarks & page-flip buttons
  document.querySelectorAll('.rb-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.paperRustle();
      ui.setRulebookTab(btn.dataset.tab, state?.rules, state?.story);
    });
  });
  document.getElementById('btn-rb-prev')?.addEventListener('click', () => {
    ui.stepRulebookTab(-1, state?.rules, state?.story);
  });
  document.getElementById('btn-rb-next')?.addEventListener('click', () => {
    ui.stepRulebookTab(1, state?.rules, state?.story);
  });

  // Mobile Overhead Cam toggle & Event Zoom close button
  document.getElementById('btn-overview-unzoom')?.addEventListener('click', () => {
    audio.buttonClick();
    setOverviewEventZoom(false);
  });
  const camBtn = document.getElementById('btn-cam');
  if (camBtn) {
    camBtn.addEventListener('click', () => {
      audio.buttonClick();
      const strip = document.getElementById('overview-strip');
      if (strip) {
        const open = strip.classList.toggle('mobile-cam-open');
        camBtn.classList.toggle('active', open);
      }
    });
  }

  // PC Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (!state || state.gameOver) return;
    if (!document.getElementById('screen-game').classList.contains('active')) return;
    if (
      document.getElementById('eod-modal').classList.contains('open') ||
      document.getElementById('newspaper-modal').classList.contains('open') ||
      document.getElementById('prologue-modal')?.classList.contains('open') ||
      document.getElementById('ending-modal').classList.contains('open')
    ) return;

    const wallModal = document.getElementById('wall-modal');
    if (wallModal && wallModal.classList.contains('open')) {
      if (e.key.toLowerCase() === 'escape') {
        audio.buttonClick();
        wallModal.classList.remove('open');
      }
      return;
    }
    const mapModal = document.getElementById('map-modal');
    if (mapModal && mapModal.classList.contains('open')) {
      if (e.key.toLowerCase() === 'escape' || e.key.toLowerCase() === 'm') {
        audio.buttonClick();
        mapModal.classList.remove('open');
      }
      return;
    }

    const k = e.key.toLowerCase();
    if (k === 'p') {
      e.preventDefault();
      audio.buttonClick();
      setPaused(!isPaused);
      return;
    }
    if (isPaused) {
      if (k === 'escape') {
        audio.buttonClick();
        setPaused(false);
      }
      return;
    }
    if (k === ' ') {
      e.preventDefault();
      if (!state.currentTraveler) callNextTraveler();
      else returnDocuments();
    } else if (k === 'i') {
      desk.toggleInspectMode();
    } else if (k === 'r') {
      ui.toggleRulebook();
      if (ui.rulebookOpen && tutorialStep === 2) advanceTutorial(3);
    } else if (k === 'm') {
      openContinentMapModal(state);
    } else if (k === 's') {
      desk.toggleStampRack();
    } else if (k === 'a' && state.currentTraveler) {
      desk.applyStampToPassport('APPROVE');
    } else if (k === 'd' && state.currentTraveler) {
      desk.applyStampToPassport('DENY');
    } else if (k === 'x' && state.currentTraveler && !document.getElementById('btn-scan').disabled) {
      runXrayScan();
    } else if (k === 'f' && state.currentTraveler && !document.getElementById('btn-fingerprint')?.disabled) {
      runFingerprintCheck();
    } else if (k === 'q' && state.currentTraveler) {
      askMissingDocument();
    } else if (k === 'o') {
      if (ui.shutterLocked) {
        ui.nudgeShutter();
        return;
      }
      const nextOpen = !ui.shutterOpen;
      ui.setShutterOpen(nextOpen, true);
      if (!nextOpen && ['attack', 'terror_attack', 'car_ram', 'poison_gas', 'sniper_scare'].includes(activeEvent?.type)) {
        resolveActiveEvent('close_shutter');
      }
      if (!state.currentTraveler) {
        if (nextOpen) {
          ui.clearBoothActor();
          if (state.mode === 'campaign' && waitingForMorningBriefing && !isTransitioning) {
            waitingForMorningBriefing = false;
            callNextTraveler();
            return;
          }
        }
        if (!isTransitioning) {
          ui.setSpeech(ui.shutterOpen ? t('boothEmpty') : t('boothClosedText'), 0, 'system');
        }
      }
    } else if (k === 'escape') {
      if (desk.inspectMode) desk.setInspectMode(false);
      else if (ui.rulebookOpen) ui.toggleRulebook(false);
      else if (desk.stampRackOpen) desk.setStampRackOpen(false);
    }
  });

  // Keep desk neatly arranged on orientation change / resize
  window.addEventListener('resize', () => {
    if (state?.currentTraveler) {
      desk.arrangeDocuments(false);
    }
  });
}

// Register Service Worker for offline PWA support (skip inside native Android WebView wrapper)
if ('serviceWorker' in navigator && location.protocol !== 'file:' && location.hostname !== 'valgravia.local') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// Boot
bindEvents();
updateToggleButtons();
ui.refreshStaticText(null);
ui.renderMenu(loadCampaign(), loadRecords());
