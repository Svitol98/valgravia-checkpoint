// UI rendering for Booth, Rulebook, HUD, End-of-Day Ledger, and Modals

import { t, getLang } from './i18n.js';
import { NATIONS, getNationById, formatDate, DURATIONS_IT, DURATIONS_EN } from './lore.js';
import { renderPortrait, renderSecurityGuard } from './portrait.js';
import { audio } from './audio.js';
import {
  getActInfo,
  getPostingForDay,
  APARTMENT_CLASSES,
  KEEPSAKES_CATALOG,
  MEDALS_CATALOG,
  getFamilyEveningNote
} from './story.js';
import { exportFullSaveCode, exportFullSavePayload, importFullSaveCode } from './storage.js';
import { buildAttackClipping } from './events_pack.js';

// Physical wall mounting coordinates inside #booth-wall-backdrop (clearly visible around & behind citizens!)
const WALL_SLOTS = {
  // Left flank (inner + outer columns) & Right flank (inner + outer columns) — keeps center citizen & height wall crystal clear!
  clara_drawing:       { left: 6,  top: 14, w: 15, h: 17, tilt: -3 },
  plaque_glory:        { left: 22, top: 13, w: 17, h: 11, tilt: 0  },
  oil_krasnograd:      { left: 80, top: 14, w: 16, h: 17, tilt: 1  },
  clock_brass:         { left: 64, top: 14, w: 14, h: 16, tilt: 0  },
  family_photo_frame:  { left: 6,  top: 34, w: 15, h: 16, tilt: -2 },
  valgravia_map_frame: { left: 80, top: 34, w: 16, h: 16, tilt: 1  },
  bronze_eagle:        { left: 63, top: 34, w: 15, h: 13, tilt: 0  },
  lantern_emblem:      { left: 22, top: 34, w: 13, h: 16, tilt: 2  },
  milo_pennant:        { left: 6,  top: 54, w: 16, h: 15, tilt: -4 },
  mira_medallion:      { left: 23, top: 54, w: 13, h: 16, tilt: -2 },
  sofia_brooch:        { left: 64, top: 54, w: 14, h: 16, tilt: 2  },
  konrad_patch:        { left: 81, top: 54, w: 14, h: 14, tilt: -5 },
  tunnel_sketch:       { left: 6,  top: 73, w: 16, h: 15, tilt: 3  },
  nadia_feather:       { left: 23, top: 73, w: 13, h: 16, tilt: 4  },
  jozef_candle:        { left: 64, top: 73, w: 13, h: 16, tilt: 0  },
  sato_calligraphy:    { left: 81, top: 71, w: 14, h: 20, tilt: -1 },
  daria_cassette:      { left: 22, top: 25, w: 14, h: 12, tilt: 4  },
  mercy_postcard:      { left: 64, top: 26, w: 14, h: 12, tilt: -4 },
  mercy_painting:      { left: 80, top: 24, w: 15, h: 15, tilt: 2  }
};

const FALLBACK_WALL_SLOTS = [
  { left: 6,  top: 14, w: 15, h: 16, tilt: -2 },
  { left: 80, top: 14, w: 15, h: 16, tilt: 2  },
  { left: 22, top: 14, w: 14, h: 15, tilt: 1  },
  { left: 64, top: 14, w: 14, h: 15, tilt: -1 },
  { left: 6,  top: 34, w: 15, h: 16, tilt: 1  },
  { left: 80, top: 34, w: 15, h: 16, tilt: -2 },
  { left: 22, top: 34, w: 14, h: 15, tilt: -2 },
  { left: 64, top: 34, w: 14, h: 15, tilt: 2  },
  { left: 6,  top: 54, w: 15, h: 16, tilt: -3 },
  { left: 80, top: 54, w: 15, h: 16, tilt: 3  },
  { left: 22, top: 54, w: 14, h: 15, tilt: 2  },
  { left: 64, top: 54, w: 14, h: 15, tilt: -2 },
  { left: 6,  top: 73, w: 15, h: 15, tilt: -1 },
  { left: 80, top: 73, w: 15, h: 15, tilt: 1  },
  { left: 22, top: 73, w: 14, h: 15, tilt: 3  },
  { left: 64, top: 73, w: 14, h: 15, tilt: -3 }
];

function getKeepsakeArtSvg(id) {
  switch (id) {
    case 'clara_drawing':
      // Child-like/pencil taped drawing of two figures & a red heart across a wall
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="28" height="26" fill="#ebe3cc" stroke="#6b6149" stroke-width="1.5"/>
        <rect x="12" y="1" width="8" height="3.5" fill="#d9c079" opacity="0.9"/>
        <line x1="16" y1="7" x2="16" y2="27" stroke="#787265" stroke-width="1.5" stroke-dasharray="2 1"/>
        <circle cx="9" cy="14" r="2.3" fill="none" stroke="#36322b" stroke-width="1.3"/>
        <line x1="9" y1="16" x2="9" y2="23" stroke="#36322b" stroke-width="1.3"/>
        <line x1="9" y1="18" x2="14" y2="17" stroke="#36322b" stroke-width="1.2"/>
        <circle cx="23" cy="14" r="2.3" fill="none" stroke="#36322b" stroke-width="1.3"/>
        <line x1="23" y1="16" x2="23" y2="23" stroke="#36322b" stroke-width="1.3"/>
        <line x1="23" y1="18" x2="18" y2="17" stroke="#36322b" stroke-width="1.2"/>
        <path d="M16 12 C14.8 10 12.6 10.6 13.4 12.6 L16 15.2 L18.6 12.6 C19.4 10.6 17.2 10 16 12 Z" fill="#c93b32"/>
      </svg>`;
    case 'plaque_glory':
      // Official Valgravia brass Ministry plaque with eagle crest
      return `<svg viewBox="0 0 48 22" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="46" height="20" fill="#47381f" stroke="#d4aa57" stroke-width="2"/>
        <rect x="4" y="4" width="40" height="14" fill="#2c2213" stroke="#997836" stroke-width="1"/>
        <circle cx="4" cy="4" r="1.2" fill="#f5d482"/><circle cx="44" cy="4" r="1.2" fill="#f5d482"/>
        <circle cx="4" cy="18" r="1.2" fill="#f5d482"/><circle cx="44" cy="18" r="1.2" fill="#f5d482"/>
        <polygon points="24,5 28,9 35,8 30,12 24,14 18,12 13,8 20,9" fill="#e6be63"/>
        <rect x="12" y="15" width="24" height="1.8" fill="#c79e48"/>
      </svg>`;
    case 'oil_krasnograd':
      // Framed oil painting of snowy Krasnograd mountains & moonlit rooftops
      return `<svg viewBox="0 0 36 30" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="34" height="28" fill="#5e4324" stroke="#a8834d" stroke-width="2"/>
        <rect x="4" y="4" width="28" height="22" fill="#203247"/>
        <circle cx="26" cy="9" r="3" fill="#f2e4b3"/>
        <polygon points="4,22 13,10 21,22" fill="#4b6073"/>
        <polygon points="10,14 13,10 16,14" fill="#e6edf2"/>
        <polygon points="15,22 25,12 32,22" fill="#3a4c5e"/>
        <polygon points="22,15 25,12 28,15" fill="#dce5eb"/>
        <rect x="4" y="21" width="28" height="5" fill="#d2dbe0"/>
        <rect x="8" y="19" width="4" height="4" fill="#2b2623"/>
        <rect x="14" y="18" width="5" height="5" fill="#332c28"/>
        <rect x="15" y="20" width="1.5" height="1.5" fill="#f5c65b"/>
      </svg>`;
    case 'clock_brass':
      // Brass wall chronometer with cream dial & hands
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <circle cx="16" cy="16" r="14" fill="#8f6c2e" stroke="#e0b965" stroke-width="2"/>
        <circle cx="16" cy="16" r="10.5" fill="#ebe3cc" stroke="#473619" stroke-width="1"/>
        <rect x="15.3" y="7" width="1.4" height="2.2" fill="#2b2418"/>
        <rect x="15.3" y="22.8" width="1.4" height="2.2" fill="#2b2418"/>
        <rect x="7" y="15.3" width="2.2" height="1.4" fill="#2b2418"/>
        <rect x="22.8" y="15.3" width="2.2" height="1.4" fill="#2b2418"/>
        <line x1="16" y1="16" x2="16" y2="9.5" stroke="#1f1a14" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="16" y1="16" x2="21.5" y2="14" stroke="#8f241c" stroke-width="1.4" stroke-linecap="round"/>
        <circle cx="16" cy="16" r="1.5" fill="#2b2418"/>
      </svg>`;
    case 'family_photo_frame':
      return `<svg viewBox="0 0 36 28" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="34" height="26" fill="#593f22" stroke="#c7a054" stroke-width="2"/>
        <rect x="4" y="4" width="28" height="20" fill="#d9cfb5"/>
        <circle cx="13" cy="11" r="3.5" fill="#593524"/>
        <circle cx="13" cy="11.5" r="2.7" fill="#f0c3a1"/>
        <rect x="9.5" y="15" width="7" height="8" rx="2" fill="#7d2f3a"/>
        <circle cx="23" cy="13.5" r="2.6" fill="#f2c9a5"/>
        <rect x="20" y="16.5" width="6" height="6.5" rx="2" fill="#3b5e46"/>
      </svg>`;
    case 'valgravia_map_frame':
      return `<svg viewBox="0 0 42 28" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="40" height="26" fill="#3b4534" stroke="#8b997a" stroke-width="2"/>
        <rect x="4" y="4" width="34" height="20" fill="#d9cfa9"/>
        <polygon points="8,8 18,7 22,15 10,18" fill="#8f3b32" opacity="0.75"/>
        <polygon points="18,7 30,9 33,17 22,15" fill="#3b6e52" opacity="0.75"/>
        <polygon points="12,18 24,15 31,22 15,22" fill="#3d5c78" opacity="0.75"/>
      </svg>`;
    case 'bronze_eagle':
      return `<svg viewBox="0 0 40 24" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="38" height="22" fill="#2e2418" stroke="#c79e48" stroke-width="2"/>
        <polygon points="20,4 25,10 34,8 28,14 20,19 12,14 6,8 15,10" fill="#d4aa57" stroke="#6b4d1b" stroke-width="1"/>
        <circle cx="20" cy="11" r="2" fill="#fff0b8"/>
      </svg>`;
    case 'lantern_emblem':
      // Glowing brass Lantern Network hanging token
      return `<svg viewBox="0 0 28 32" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="3" r="1.8" fill="#8c8370"/>
        <path d="M14 4 L14 8" stroke="#b5944e" stroke-width="1.5"/>
        <rect x="8" y="8" width="12" height="3" fill="#9c7532"/>
        <rect x="7" y="11" width="14" height="14" fill="#3a2315" stroke="#b5873a" stroke-width="1.8"/>
        <ellipse cx="14" cy="18" rx="4.5" ry="5.5" fill="#ff9d3b"/>
        <ellipse cx="14" cy="18" rx="2.3" ry="3.2" fill="#fff0a6"/>
        <rect x="8" y="25" width="12" height="3.5" fill="#856125"/>
      </svg>`;
    case 'milo_pennant':
      // Hand-drawn yellow & green Valkistan crayon pennant
      return `<svg viewBox="0 0 36 24" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="2.5" height="20" fill="#7a5832"/>
        <polygon points="4.5,3 34,11 4.5,19" fill="#e6c84e" stroke="#4f6e3a" stroke-width="1.8"/>
        <polygon points="4.5,7 22,11 4.5,15" fill="#528246"/>
        <circle cx="11" cy="11" r="2.4" fill="#d94538"/>
      </svg>`;
    case 'mira_medallion':
      // Brevian medical cross medallion on ribbon
      return `<svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
        <polygon points="10,2 18,2 16,10 12,10" fill="#3d7d6a"/>
        <circle cx="14" cy="17" r="9" fill="#cfd6d2" stroke="#4b8f7b" stroke-width="2"/>
        <rect x="12" y="12" width="4" height="10" fill="#c9362e"/>
        <rect x="9" y="15" width="10" height="4" fill="#c9362e"/>
      </svg>`;
    case 'sofia_brooch':
      // Royal Solennya velvet frame with silver crown brooch
      return `<svg viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="26" height="26" fill="#472857" stroke="#c9a861" stroke-width="2"/>
        <polygon points="7,20 9,10 15,15 21,10 23,20" fill="#dce4eb" stroke="#85929e" stroke-width="1"/>
        <circle cx="9" cy="9" r="1.4" fill="#f7df8d"/>
        <circle cx="15" cy="12" r="1.4" fill="#e65353"/>
        <circle cx="21" cy="9" r="1.4" fill="#f7df8d"/>
      </svg>`;
    case 'konrad_patch':
      // Guard uniform patch with yellow chevrons pinned to wall
      return `<svg viewBox="0 0 28 24" xmlns="http://www.w3.org/2000/svg">
        <polygon points="4,3 24,3 24,15 14,22 4,15" fill="#4c5c3b" stroke="#2c3622" stroke-width="2"/>
        <polyline points="8,9 14,13 20,9" fill="none" stroke="#e8c858" stroke-width="2"/>
        <polyline points="8,13 14,17 20,13" fill="none" stroke="#e8c858" stroke-width="2"/>
        <circle cx="14" cy="4" r="1.8" fill="#d94538"/>
      </svg>`;
    case 'tunnel_sketch':
      // Blueprint fragment of Tunnel 47 under the wall
      return `<svg viewBox="0 0 34 26" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="30" height="21" fill="#274766" stroke="#8eb3d6" stroke-width="1.5"/>
        <line x1="5" y1="11" x2="29" y2="11" stroke="#c2dff7" stroke-width="1.4"/>
        <rect x="15" y="6" width="4" height="6" fill="#e6edf2"/>
        <path d="M6 12 L6 19 L28 19 L28 12" fill="none" stroke="#ffd86b" stroke-width="1.8" stroke-dasharray="2.5 1.5"/>
        <rect x="13" y="1" width="8" height="3" fill="#d9c079"/>
      </svg>`;
    case 'nadia_feather':
      // Homing pigeon feather in simple taped mount
      return `<svg viewBox="0 0 28 30" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="3" width="22" height="24" fill="#3a454f" stroke="#9db0bf" stroke-width="1.8"/>
        <path d="M9 23 C9 13 15 7 21 6 C21 13 16 19 10 21 Z" fill="#edf2f5"/>
        <line x1="8" y1="24" x2="20" y2="7" stroke="#6c7d8c" stroke-width="1.3"/>
      </svg>`;
    case 'jozef_candle':
      // Warm vigil candle on small shelf
      return `<svg viewBox="0 0 26 28" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="23" width="20" height="3.5" fill="#5e462a"/>
        <rect x="9" y="12" width="8" height="11" fill="#efe6cf" stroke="#b5aa8e" stroke-width="1"/>
        <ellipse cx="13" cy="7.5" rx="3" ry="4.5" fill="#ff992b"/>
        <ellipse cx="13" cy="8.2" rx="1.4" ry="2.4" fill="#fff3b0"/>
      </svg>`;
    case 'sato_calligraphy':
      // Framed vertical calligraphy scroll with red stamp
      return `<svg viewBox="0 0 26 34" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="22" height="30" fill="#e8dcc0" stroke="#7d5c32" stroke-width="2"/>
        <rect x="1" y="1" width="24" height="3" fill="#593f1f"/>
        <rect x="1" y="30" width="24" height="3" fill="#593f1f"/>
        <path d="M9 9 H17 M13 8 V16 M9 13 H17 M10 20 C13 18 16 21 15 24" fill="none" stroke="#1f1b16" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="16" y="24" width="4" height="4" fill="#c9362e"/>
      </svg>`;
    case 'daria_cassette':
      // Pirate radio audio cassette taped to the wall
      return `<svg viewBox="0 0 32 22" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="28" height="17" rx="1.5" fill="#332e2e" stroke="#b5514a" stroke-width="1.6"/>
        <rect x="5" y="6" width="22" height="7" fill="#ded7c5"/>
        <circle cx="11" cy="10" r="2" fill="#2b2626"/>
        <circle cx="21" cy="10" r="2" fill="#2b2626"/>
        <rect x="9" y="15" width="14" height="3" fill="#595252"/>
        <rect x="12" y="1" width="8" height="3" fill="#d9c079"/>
      </svg>`;
    case 'mercy_postcard':
      // Vintage gratitude postcard with stamp
      return `<svg viewBox="0 0 32 24" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="3" width="28" height="19" fill="#efe6ce" stroke="#7c8f6e" stroke-width="1.6"/>
        <rect x="4" y="5" width="13" height="15" fill="#7ea8bd"/>
        <circle cx="13" cy="9" r="2.2" fill="#f5d364"/>
        <polygon points="4,20 10,12 17,20" fill="#587d52"/>
        <rect x="22" y="5" width="5" height="6" fill="#c95d4f"/>
        <line x1="19" y1="14" x2="27" y2="14" stroke="#6e6552" stroke-width="1.2"/>
        <line x1="19" y1="17" x2="26" y2="17" stroke="#6e6552" stroke-width="1.2"/>
      </svg>`;
    case 'mercy_painting':
    default:
      // Warm border watercolor painting in wooden frame
      return `<svg viewBox="0 0 34 28" xmlns="http://www.w3.org/2000/svg">
        <rect x="1" y="1" width="32" height="26" fill="#6e4e2a" stroke="#b89358" stroke-width="2"/>
        <rect x="4" y="4" width="26" height="20" fill="#d99b66"/>
        <rect x="4" y="4" width="26" height="10" fill="#7094a8"/>
        <circle cx="12" cy="12" r="3" fill="#ffe499"/>
        <polygon points="4,24 14,15 24,24" fill="#5e7852"/>
        <polygon points="15,24 23,16 30,24" fill="#465c3d"/>
      </svg>`;
  }
}

export class UIController {
  constructor(desk, callbacks) {
    this.desk = desk;
    this.cb = callbacks;
    this.rulebookOpen = false;
    this.activeRuleTab = 'directives';
    this.blinkTimer = null;
    this.isBlinking = false;
    this.currentMood = 'neutral';
    this.showXray = false;
    this.shutterOpen = false;
    this.shutterLocked = false;
    this.wantedPinOpen = false;
    this.notesPinOpen = false;
  }

  setShutterLocked(locked) {
    this.shutterLocked = !!locked;
  }

  initShutterControls(onToggle) {
    const shutterEl = document.getElementById('booth-shutter');
    const wrapEl = document.getElementById('booth-portrait-wrap');
    if (!shutterEl || !wrapEl) return;

    let dragging = false;
    let startY = 0;
    let moved = false;
    let maxTravel = 150;

    shutterEl.addEventListener('pointerdown', (e) => {
      if (this.desk && this.desk.inspectMode) return;
      e.stopPropagation();
      if (this.shutterLocked) {
        this.nudgeShutter();
        return;
      }
      dragging = true;
      moved = false;
      startY = e.clientY;
      maxTravel = Math.max(80, wrapEl.clientHeight - 22);
      shutterEl.classList.add('dragging');
      try { shutterEl.setPointerCapture(e.pointerId); } catch {}
    });

    shutterEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = e.clientY - startY;
      if (Math.abs(dy) > 5) moved = true;
      if (!moved) return;

      const baseOffset = this.shutterOpen ? -maxTravel : 0;
      const clamped = Math.max(-maxTravel, Math.min(0, baseOffset + dy));
      shutterEl.style.transform = `translateY(${Math.round(clamped)}px)`;
    });

    const finishDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      shutterEl.classList.remove('dragging');
      shutterEl.style.transform = '';
      try { shutterEl.releasePointerCapture(e.pointerId); } catch {}

      const dy = e.clientY - startY;
      let nextOpen = this.shutterOpen;
      if (!moved) {
        // Simple click/tap toggles shutter!
        nextOpen = !this.shutterOpen;
      } else {
        // Dragged up/down past threshold
        if (!this.shutterOpen && dy < -24) nextOpen = true;
        else if (this.shutterOpen && dy > 24) nextOpen = false;
      }

      if (nextOpen !== this.shutterOpen) {
        this.setShutterOpen(nextOpen, true);
        if (onToggle) onToggle(nextOpen);
      }
    };

    shutterEl.addEventListener('pointerup', finishDrag);
    shutterEl.addEventListener('pointercancel', finishDrag);
  }

  setShutterOpen(open, playSound = true) {
    const changed = this.shutterOpen !== !!open;
    this.shutterOpen = !!open;
    const shutterEl = document.getElementById('booth-shutter');
    const txtEl = document.getElementById('shutter-handle-text');
    if (shutterEl) {
      shutterEl.classList.toggle('open', this.shutterOpen);
      shutterEl.classList.toggle('closed', !this.shutterOpen);
      shutterEl.classList.remove('nudge');
    }
    if (txtEl) {
      txtEl.textContent = this.shutterOpen ? t('shutterCloseLabel') : t('shutterOpenLabel');
    }
    if (playSound && changed) {
      audio.shutter();
    }
  }

  nudgeShutter() {
    const shutterEl = document.getElementById('booth-shutter');
    if (!shutterEl) return;
    shutterEl.classList.remove('nudge');
    void shutterEl.offsetWidth;
    shutterEl.classList.add('nudge');
    audio.buttonClick();
  }

  initStaticInspectables(getRules) {
    const dateEl = document.getElementById('desk-date-box');
    const faceEl = document.getElementById('booth-portrait-wrap');
    const scaleEl = document.getElementById('booth-scale-box');

    this.desk.registerInspectable(dateEl, {
      kind: 'date_today',
      value: 'today',
      label: t('dateToday'),
      meta: { getDate: () => getRules()?.todayDate }
    });
    this.desk.registerInspectable(faceEl, {
      kind: 'booth_face',
      value: 'face',
      label: t('boothApplicant')
    });
    this.desk.registerInspectable(scaleEl, {
      kind: 'booth_scale',
      value: 'scale',
      label: t('boothScale')
    });
  }

  refreshStaticText(state) {
    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });

    const langBtn = document.getElementById('btn-lang');
    if (langBtn) langBtn.textContent = getLang().toUpperCase();

    const inspectBtn = document.getElementById('btn-inspect');
    if (inspectBtn) {
      inspectBtn.textContent = this.desk.inspectMode ? t('btnInspectActive') : t('btnInspect');
    }

    const shTxt = document.getElementById('shutter-handle-text');
    if (shTxt) {
      shTxt.textContent = this.shutterOpen ? t('shutterCloseLabel') : t('shutterOpenLabel');
    }

    if (state) {
      this.renderHUD(state);
      this.renderBoothWall(state);
      if (state.rules) this.renderRulebook(state.rules, state.story);
    }
  }

  renderMenu(savedCampaign, records) {
    const contBtn = document.getElementById('btn-continue-campaign');
    if (savedCampaign && !savedCampaign.gameOver) {
      contBtn.style.display = 'inline-flex';
      contBtn.textContent = t('btnContinue', { day: savedCampaign.day });
    } else {
      contBtn.style.display = 'none';
    }

    const recCamp = document.getElementById('record-campaign');
    const recEnd = document.getElementById('record-endless');
    recCamp.textContent = records.campaignBestDays > 0
      ? t('bestCampaign', { days: records.campaignBestDays, processed: records.campaignBestProcessed })
      : t('noRecord');
    recEnd.textContent = records.endlessBestScore > 0
      ? t('bestEndless', { score: records.endlessBestScore, streak: records.endlessBestStreak })
      : t('noRecord');
  }

  renderHUD(state) {
    const dayLbl = document.getElementById('hud-day-label');
    const dayVal = document.getElementById('hud-day-val');
    const timerBox = document.getElementById('hud-timer');
    const creditsVal = document.getElementById('hud-credits');
    const procVal = document.getElementById('hud-processed');
    const citVal = document.getElementById('hud-citations');
    const dateVal = document.getElementById('desk-date-val');

    if (state.mode === 'endless') {
      dayLbl.textContent = t('tierLabel');
      dayVal.textContent = String(state.day);
      timerBox.textContent = `∞ ${t('streakLabel')} ${state.streak}`;
    } else {
      dayLbl.textContent = t('dayLabel');
      dayVal.textContent = String(state.day);
      const mins = Math.floor(state.timeLeft / 60);
      const secs = Math.floor(state.timeLeft % 60);
      timerBox.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      timerBox.classList.toggle('low-time', state.timeLeft <= 20 && !state.briefingStandby);
      timerBox.classList.toggle('standby', !!state.briefingStandby);
    }

    creditsVal.textContent = `${state.credits} Kr`;
    procVal.textContent = String(state.totalProcessed);
    citVal.textContent = state.mode === 'endless'
      ? `${state.citationsToday}/${state.maxCitations}`
      : String(state.citationsToday);

    if (state.rules) {
      dateVal.textContent = formatDate(state.rules.todayDate);
    }
  }

  renderBooth(traveler, state, dialogueText = null, animClass = null) {
    const canvas = document.getElementById('booth-canvas');
    const actorEl = document.getElementById('booth-actor');
    const wrapEl = document.getElementById('booth-portrait-wrap');
    const emptyEl = document.getElementById('booth-empty');
    const speechEl = document.getElementById('booth-speech');
    const scaleH = document.getElementById('scale-height-val');
    const scaleW = document.getElementById('scale-weight-val');
    const scaleBox = document.getElementById('booth-scale-box');
    const btnNext = document.getElementById('btn-next');
    const btnReturn = document.getElementById('btn-return');
    const btnInterrogate = document.getElementById('btn-interrogate');
    const btnAskDoc = document.getElementById('btn-ask-doc');
    const btnFp = document.getElementById('btn-fingerprint');
    const btnScan = document.getElementById('btn-scan');
    const btnDetain = document.getElementById('btn-detain');
    const bribeBar = document.getElementById('bribe-bar');
    const storyTagEl = document.getElementById('story-tag-badge');
    const wantedLed = document.getElementById('wanted-led-banner');

    this.stopBlinkLoop();
    this.showXray = false;
    this.resetXrayOverlay();
    if (wrapEl) wrapEl.classList.remove('detain-alarm');
    if (actorEl) {
      actorEl.classList.remove('walk-in', 'walk-out-right', 'walk-out-left', 'walk-out-detain');
    }
    document.getElementById('booth-guard-left')?.classList.remove('active');
    document.getElementById('booth-guard-right')?.classList.remove('active');
    document.getElementById('booth-shutter')?.classList.remove('detain-visor');

    const sightEl = document.getElementById('booth-height-sightline');

    if (!traveler) {
      if (wantedLed) wantedLed.style.display = 'none';
      if (sightEl) sightEl.style.display = 'none';
      canvas.style.display = 'none';
      emptyEl.style.display = 'flex';
      if (dialogueText !== null) {
        this.setSpeech(dialogueText, 0, 'system');
      } else if (!speechEl.children.length) {
        this.setSpeech(this.shutterOpen ? t('boothEmpty') : t('boothClosedText'), 0, 'system');
      }
      if (storyTagEl) storyTagEl.style.display = 'none';
      scaleH.textContent = '---';
      scaleW.textContent = '---';
      scaleBox.classList.remove('scale-alert');
      btnNext.disabled = false;
      btnReturn.disabled = true;
      btnInterrogate.disabled = true;
      if (btnAskDoc) btnAskDoc.disabled = true;
      if (btnFp) btnFp.disabled = true;
      btnScan.disabled = true;
      btnDetain.disabled = true;
      bribeBar.style.display = 'none';
      return;
    }

    emptyEl.style.display = 'none';
    canvas.style.display = 'block';

    // Physically position citizen against the calibrated stadiometer wall (2.0m = 13%, 0.75% per cm)
    const hCm = Math.max(145, Math.min(200, Number(traveler.trueHeight) || 175));
    const crownPct = 13 + (200 - hCm) * 0.75;
    // Head crown sits at y=16 out of 108px -> 16/108 * 105% = 15.55% from canvas top
    canvas.style.top = `${(crownPct - 15.55).toFixed(2)}%`;
    if (sightEl) {
      sightEl.style.top = `${crownPct.toFixed(2)}%`;
      sightEl.style.display = 'block';
    }

    const initialMood = traveler.isPlea ? 'pleading' : traveler.isMilo ? 'happy' : 'neutral';
    this.currentMood = initialMood;
    renderPortrait(canvas, traveler.trueFace, { mode: 'booth', mood: initialMood, blink: false });
    if (actorEl && animClass) {
      void actorEl.offsetWidth;
      actorEl.classList.add(animClass);
    }
    this.startBlinkLoop(canvas, traveler);

    scaleH.textContent = `${traveler.trueHeight} cm`;
    scaleW.textContent = `${traveler.trueWeight} kg`;

    // Auto-scale upgrade highlights anomalous weight vs ID card
    const idCard = traveler.documents.find((d) => d.type === 'id_card');
    const hasAutoScale = state.upgrades && state.upgrades.autoScale;
    const weightAnom = hasAutoScale && idCard && Math.abs(traveler.trueWeight - idCard.weight) > 5;
    scaleBox.classList.toggle('scale-alert', !!weightAnom);

    if (dialogueText !== null && dialogueText !== '') {
      this.setSpeech(dialogueText, traveler.voicePitch, 'citizen');
    }

    if (storyTagEl) {
      if (traveler.storyTag) {
        storyTagEl.textContent = `★ ${traveler.storyTag}`;
        storyTagEl.style.display = 'inline-block';
      } else {
        storyTagEl.style.display = 'none';
      }
    }

    if (wantedLed) {
      const showLed = !!(state?.upgrades?.wantedAlert && traveler.isWanted);
      wantedLed.style.display = showLed ? 'flex' : 'none';
    }

    btnNext.disabled = true;
    btnReturn.disabled = false;
    const canInterrogate = !!(traveler.foundDiscrepancy || (traveler.discoveredDiscrepancies && traveler.discoveredDiscrepancies.size > 0));
    btnInterrogate.disabled = !canInterrogate;
    btnInterrogate.title = canInterrogate ? '' : t('interrogateLockedHint');
    if (btnAskDoc) btnAskDoc.disabled = false;
    if (btnFp) btnFp.disabled = !(state?.rules?.allowFingerprints || state?.mode === 'endless');
    btnScan.disabled = false;
    btnDetain.disabled = false;

    this.updateBribeBar(traveler);
  }

  setInterrogateEnabled(enabled) {
    const btn = document.getElementById('btn-interrogate');
    if (!btn) return;
    btn.disabled = !enabled;
    btn.title = enabled ? '' : t('interrogateLockedHint');
  }

  clearBoothActor() {
    this.stopBlinkLoop();
    this.showXray = false;
    this.resetXrayOverlay();
    const canvas = document.getElementById('booth-canvas');
    const actorEl = document.getElementById('booth-actor');
    const wrapEl = document.getElementById('booth-portrait-wrap');
    const shutterEl = document.getElementById('booth-shutter');
    const gLeft = document.getElementById('booth-guard-left');
    const gRight = document.getElementById('booth-guard-right');
    const emptyEl = document.getElementById('booth-empty');
    const storyTagEl = document.getElementById('story-tag-badge');
    const wantedLed = document.getElementById('wanted-led-banner');
    const scaleH = document.getElementById('scale-height-val');
    const scaleW = document.getElementById('scale-weight-val');
    const scaleBox = document.getElementById('booth-scale-box');
    const bribeBar = document.getElementById('bribe-bar');

    if (wrapEl) wrapEl.classList.remove('detain-alarm');
    if (shutterEl) shutterEl.classList.remove('detain-visor');
    if (gLeft) gLeft.classList.remove('active');
    if (gRight) gRight.classList.remove('active');
    if (actorEl) actorEl.classList.remove('walk-in', 'walk-out-right', 'walk-out-left', 'walk-out-detain');
    if (canvas) canvas.style.display = 'none';
    const sightEl = document.getElementById('booth-height-sightline');
    if (sightEl) sightEl.style.display = 'none';
    if (emptyEl) emptyEl.style.display = 'flex';
    if (storyTagEl) storyTagEl.style.display = 'none';
    if (wantedLed) wantedLed.style.display = 'none';
    if (scaleH) scaleH.textContent = '---';
    if (scaleW) scaleW.textContent = '---';
    if (scaleBox) scaleBox.classList.remove('scale-alert');
    if (bribeBar) bribeBar.style.display = 'none';
  }

  updateBribeBar(traveler) {
    const bribeBar = document.getElementById('bribe-bar');
    if (traveler && traveler.bribeOffered && !traveler.bribeAccepted && !traveler.bribeRefused) {
      bribeBar.style.display = 'flex';
      document.getElementById('btn-accept-bribe').textContent = t('btnAcceptBribe', {
        amount: traveler.bribeAmount
      });
      document.getElementById('btn-refuse-bribe').textContent = t('btnRefuseBribe');
    } else {
      bribeBar.style.display = 'none';
    }
  }

  setBoothMood(traveler, mood) {
    if (!traveler) return;
    this.currentMood = mood;
    if (!this.showXray) {
      const canvas = document.getElementById('booth-canvas');
      renderPortrait(canvas, traveler.trueFace, { mode: 'booth', mood, blink: this.isBlinking });
    }
  }

  showDetainEscortInBooth(activeGuardCount = 2) {
    this.resetXrayOverlay();
    const wrapEl = document.getElementById('booth-portrait-wrap');
    const shutterEl = document.getElementById('booth-shutter');
    const gLeft = document.getElementById('booth-guard-left');
    const gRight = document.getElementById('booth-guard-right');
    if (wrapEl) wrapEl.classList.add('detain-alarm');
    if (shutterEl) shutterEl.classList.add('detain-visor');
    if (gLeft) {
      if (activeGuardCount >= 1) {
        if (!gLeft.dataset.painted) {
          renderSecurityGuard(gLeft, 'left');
          gLeft.dataset.painted = '1';
        }
        gLeft.classList.remove('active');
        void gLeft.offsetWidth;
        gLeft.classList.add('active');
      } else {
        gLeft.classList.remove('active');
      }
    }
    if (gRight) {
      if (activeGuardCount >= 2) {
        if (!gRight.dataset.painted) {
          renderSecurityGuard(gRight, 'right');
          gRight.dataset.painted = '1';
        }
        gRight.classList.remove('active');
        void gRight.offsetWidth;
        gRight.classList.add('active');
      } else {
        gRight.classList.remove('active');
      }
    }
  }

  playExitAnimation(decision) {
    this.resetXrayOverlay();
    const actorEl = document.getElementById('booth-actor');
    const wrapEl = document.getElementById('booth-portrait-wrap');
    if (!actorEl) return;
    actorEl.classList.remove('walk-in', 'walk-out-right', 'walk-out-left', 'walk-out-detain');
    void actorEl.offsetWidth;
    if (decision === 'APPROVE') {
      actorEl.classList.add('walk-out-right');
    } else if (decision === 'DENY') {
      actorEl.classList.add('walk-out-left');
    } else {
      if (wrapEl) wrapEl.classList.add('detain-alarm');
      actorEl.classList.add('walk-out-detain');
    }
  }

  resetXrayOverlay() {
    if (this._xrayResetTimer) {
      clearTimeout(this._xrayResetTimer);
      this._xrayResetTimer = null;
    }
    const overlay = document.getElementById('booth-scan-overlay');
    if (!overlay) return;
    overlay.classList.remove('scanning', 'scanned', 'flash');
  }

  startXraySweep(traveler, fast = false) {
    if (!traveler) return;
    const overlay = document.getElementById('booth-scan-overlay');
    const xrayCanvas = document.getElementById('booth-xray-canvas');
    if (!overlay || !xrayCanvas) return;

    this.resetXrayOverlay();
    this.showXray = true;
    renderPortrait(xrayCanvas, traveler.trueFace, {
      mode: 'xray',
      sex: traveler.trueSex,
      hasContraband: traveler.hasContraband,
      contrabandType: traveler.contrabandType
    });

    overlay.style.setProperty('--scan-dur', fast ? '0.42s' : '1.08s');
    void overlay.offsetWidth;
    overlay.classList.add('scanning');
  }

  finishXraySweep() {
    const overlay = document.getElementById('booth-scan-overlay');
    if (!overlay) return;
    overlay.classList.remove('scanning');
    overlay.classList.add('scanned', 'flash');
    // Return booth window to the normal citizen view right after the camera flash!
    if (this._xrayResetTimer) clearTimeout(this._xrayResetTimer);
    this._xrayResetTimer = setTimeout(() => {
      this._xrayResetTimer = null;
      this.showXray = false;
      overlay.classList.remove('scanning', 'scanned', 'flash');
    }, 420);
  }

  showXrayView(traveler) {
    this.finishXraySweep();
  }

  clearDialogue() {
    audio.stopVoice();
    const speechEl = document.getElementById('booth-speech');
    if (speechEl) speechEl.innerHTML = '';
  }

  addDialogue(speaker, text, pitch = 0) {
    const speechEl = document.getElementById('booth-speech');
    if (!speechEl || !text) return 0;

    // Remove pure system hint lines once real conversation starts
    if (speaker !== 'system') {
      speechEl.querySelectorAll('.dlg-line.system').forEach((n) => n.remove());
    }

    const line = document.createElement('div');
    line.className = `dlg-line ${speaker}`;
    if (speaker === 'inspector' || speaker === 'citizen' || speaker === 'supervisor') {
      const who = document.createElement('span');
      who.className = 'dlg-who';
      who.textContent = speaker === 'inspector'
        ? t('speakerInspector')
        : speaker === 'supervisor'
          ? t('speakerSupervisor')
          : t('speakerCitizen');
      line.appendChild(who);
      line.appendChild(document.createTextNode(text));
    } else {
      line.textContent = text;
    }
    speechEl.appendChild(line);

    // Keep transcript neat (last 10 exchanges) and auto-scroll to newest line
    while (speechEl.children.length > 10) {
      speechEl.removeChild(speechEl.firstChild);
    }
    speechEl.scrollTop = speechEl.scrollHeight;

    if (pitch > 0) {
      const approxSyl = Math.max(2, Math.round(text.length / 4));
      return audio.voiceBurst(pitch, approxSyl, speaker, text) || 0;
    }
    return 0;
  }

  setSpeech(text, pitch = 180, speaker = 'citizen') {
    if (!text) return;
    if (speaker === 'system') {
      this.clearDialogue();
      this.addDialogue('system', text, 0);
    } else {
      this.addDialogue(speaker, text, pitch);
    }
  }

  startBlinkLoop(canvas, traveler) {
    this.stopBlinkLoop();
    this.blinkTimer = setInterval(() => {
      if (this.showXray) return;
      this.isBlinking = true;
      renderPortrait(canvas, traveler.trueFace, {
        mode: 'booth',
        mood: this.currentMood,
        blink: true
      });
      setTimeout(() => {
        if (this.showXray) return;
        this.isBlinking = false;
        renderPortrait(canvas, traveler.trueFace, {
          mode: 'booth',
          mood: this.currentMood,
          blink: false
        });
      }, 140);
    }, 3400 + Math.random() * 2000);
  }

  stopBlinkLoop() {
    if (this.blinkTimer) {
      clearInterval(this.blinkTimer);
      this.blinkTimer = null;
    }
  }

  showFloatingFeedback(text, tone = 'good') {
    const el = document.getElementById('booth-toast');
    if (!el) return;
    el.textContent = text;
    el.className = `booth-toast show ${tone}`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      el.className = 'booth-toast';
    }, 2400);
  }

  toggleRulebook(force) {
    this.rulebookOpen = force !== undefined ? !!force : !this.rulebookOpen;
    const drawer = document.getElementById('rulebook-drawer');
    drawer.classList.toggle('open', this.rulebookOpen);
    document.body.classList.toggle('rulebook-open', this.rulebookOpen);
    const btn = document.getElementById('btn-rulebook');
    if (btn) btn.classList.toggle('active', this.rulebookOpen);
    audio.paperRustle();
    if (this.desk && this.rulebookOpen) {
      this.desk.ensureDocumentsVisible();
    }
  }

  stepRulebookTab(delta, rules, story = null) {
    const order = ['directives', 'nations', 'wanted', 'story', 'guide'];
    const idx = order.indexOf(this.activeRuleTab);
    const next = order[(idx + delta + order.length) % order.length];
    audio.paperRustle();
    this.setRulebookTab(next, rules, story);
  }

  setRulebookTab(tab, rules, story = null) {
    const changed = this.activeRuleTab !== tab;
    this.activeRuleTab = tab;
    document.querySelectorAll('.rb-tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    if (rules) this.renderRulebook(rules, story, changed);
  }

  renderRulebook(rules, story = null, animateFlip = false) {
    const content = document.getElementById('rulebook-content');
    if (!content || !rules) return;
    content.innerHTML = '';

    if (animateFlip) {
      content.classList.remove('page-turn');
      void content.offsetWidth;
      content.classList.add('page-turn');
    }

    // Update wanted badge count on bookmark tab
    const uncaught = (rules.wanted || []).filter((w) => !w.caught).length;
    const wantedTabBtn = document.querySelector('.rb-tab-btn[data-tab="wanted"]');
    if (wantedTabBtn) {
      wantedTabBtn.textContent = `${t('rbTabWanted')}${uncaught > 0 ? ` (${uncaught})` : ''}`;
    }

    const pageNumbers = {
      directives: ['01', '02'],
      nations: ['03', '04'],
      wanted: ['05', '06'],
      story: ['07', '08'],
      guide: ['09', '10']
    };
    const [pL, pR] = pageNumbers[this.activeRuleTab] || ['01', '02'];
    const pageLbl = document.getElementById('rb-page-label');
    if (pageLbl) {
      pageLbl.textContent = `${t('ministryName')} • P. ${pL}–${pR}`;
    }

    const makePage = (side, heading, num) => {
      const p = document.createElement('div');
      p.className = `book-page ${side}-page`;
      const head = document.createElement('div');
      head.className = 'book-running-head';
      head.innerHTML = `<span>${heading}</span><span>— ${num} —</span>`;
      p.appendChild(head);
      return p;
    };

    const lang = getLang();

    if (this.activeRuleTab === 'directives') {
      const leftPage = makePage('left', t('rbTabDirectives'), pL);
      const rightPage = makePage('right', t('ministryName'), pR);

      // Official Ministry crest on inside-left cover page
      const crest = document.createElement('div');
      crest.className = 'book-chapter-crest';
      crest.innerHTML = `
        <div class="book-crest-icon">🦅</div>
        <div class="book-crest-title">${t('rbTitle')}</div>
        <div class="book-crest-sub">${t('dayLabel')} ${rules.day} • ${formatDate(rules.todayDate)}</div>
      `;
      leftPage.appendChild(crest);

      const items = [];
      items.push({ text: t('rbDirectivePassport'), kind: 'rule_passport', highlight: false });
      if (rules.requireEntryPermit) {
        items.push({ text: t('rbDirectiveEntryPermit'), kind: 'rule_permit', highlight: false });
      }
      if (rules.citizensOnlyToday) {
        items.push({ text: t('rbDirectiveCitizensOnly'), kind: 'rule_banned', highlight: true });
      } else if (rules.bannedNations.length > 0) {
        const names = rules.bannedNations.map((id) => getNationById(id).name.toUpperCase()).join(', ');
        items.push({ text: t('rbDirectiveBanned', { nations: names }), kind: 'rule_banned', highlight: true });
      }
      if (Array.isArray(rules.bannedPurposes) && rules.bannedPurposes.length > 0) {
        rules.bannedPurposes.forEach((p) => {
          if (p !== 'WORK') {
            items.push({ text: t('rbDirectiveBannedPurpose', { purpose: t(`purpose_${p}`) }), kind: 'rule_purpose_ban', highlight: true });
          }
        });
      }
      if (typeof rules.maxStayIdx === 'number') {
        const maxStay = (lang === 'it' ? DURATIONS_IT : DURATIONS_EN)[rules.maxStayIdx] || '';
        items.push({ text: t('rbDirectiveMaxStay', { maxStay }), kind: 'rule_max_stay', highlight: true });
      }
      if (rules.wanted.length > 0) {
        items.push({ text: t('rbDirectiveWanted'), kind: null, highlight: true });
      }
      if (rules.requireIdCardForCitizens || rules.requireIdCardForAll) {
        const who = rules.requireIdCardForAll ? t('rbWhoEveryone') : t('rbWhoCitizens');
        items.push({ text: t('rbDirectiveIdCard', { who }), kind: 'rule_idcard', highlight: false });
      }
      if (rules.outbreakNations.length > 0 && rules.requiredVaccine) {
        const names = rules.outbreakNations.map((id) => getNationById(id).name.toUpperCase()).join(', ');
        items.push({
          text: t('rbDirectiveVaccine', { nations: names, vaccine: rules.requiredVaccine }),
          kind: 'rule_vaccine',
          highlight: true
        });
      }
      if (rules.banWorkToday) {
        items.push({ text: t('rbDirectiveNoWork'), kind: 'rule_work', highlight: true });
      } else if (rules.requireWorkPass) {
        items.push({ text: t('rbDirectiveWorkPass'), kind: 'rule_work', highlight: false });
      }
      if (rules.strictSealCheck) {
        items.push({ text: t('rbDirectiveStrictSeals'), kind: 'rule_seal', highlight: true });
      }
      if (rules.allowDiplomatic) {
        items.push({ text: t('rbDirectiveDiplomatic'), kind: 'rule_permit', highlight: false });
      }

      const splitAt = Math.max(2, Math.ceil(items.length / 2));
      const appendList = (page, slice) => {
        const list = document.createElement('div');
        list.className = 'rb-list';
        slice.forEach(({ text, kind, highlight }) => {
          const item = document.createElement('div');
          item.className = `rb-directive ${highlight ? 'alert' : ''}`;
          item.innerHTML = `<span class="rb-bullet">▪</span><span>${text}</span>`;
          if (kind) {
            this.desk.registerInspectable(item, {
              kind,
              value: kind,
              label: `${t('btnRulebook')}: ${text.slice(0, 34)}...`
            });
          }
          list.appendChild(item);
        });
        page.appendChild(list);
      };

      appendList(leftPage, items.slice(0, splitAt));
      if (items.length > splitAt) {
        appendList(rightPage, items.slice(splitAt));
      } else {
        const stamp = document.createElement('div');
        stamp.className = 'book-empty-stamp';
        stamp.textContent = lang === 'it'
          ? 'NESSUNA ALTRA DIRETTIVA SPECIALE OGGI — GLORIA A VALGRAVIA'
          : 'NO FURTHER SPECIAL DIRECTIVES TODAY — GLORY TO VALGRAVIA';
        rightPage.appendChild(stamp);
      }

      content.appendChild(leftPage);
      content.appendChild(rightPage);
    } else if (this.activeRuleTab === 'nations') {
      const leftPage = makePage('left', `${t('rbTabNations')} I`, pL);
      const rightPage = makePage('right', `${t('rbTabNations')} II`, pR);
      const half = Math.ceil(NATIONS.length / 2);

      const buildNations = (page, slice) => {
        const grid = document.createElement('div');
        grid.className = 'rb-nations-grid';
        slice.forEach((n) => {
          const isBanned = rules.bannedNations.includes(n.id);
          const isOutbreak = rules.outbreakNations.includes(n.id);
          const card = document.createElement('div');
          card.className = `rb-nation-card ${isBanned ? 'banned' : ''}`;
          card.style.borderLeftColor = n.color;
          card.innerHTML = `
            <div class="rb-nat-head">
              <span>${n.emblem} <strong>${n.name}</strong> (${n.code})</span>
              ${isBanned ? '<span class="tag-ban">EMBARGO</span>' : ''}
              ${isOutbreak ? `<span class="tag-vax">✚ ${rules.requiredVaccine}</span>` : ''}
            </div>
            <div class="rb-nat-cities">${t('rbValidCities')}: <strong>${n.cities.join(', ')}</strong></div>
          `;
          this.desk.registerInspectable(card, {
            kind: 'rule_nation',
            value: n.id,
            label: `${t('btnRulebook')}: ${n.name} (${n.cities.join(', ')})`
          });
          grid.appendChild(card);
        });
        page.appendChild(grid);
      };

      buildNations(leftPage, NATIONS.slice(0, half));
      buildNations(rightPage, NATIONS.slice(half));
      content.appendChild(leftPage);
      content.appendChild(rightPage);
    } else if (this.activeRuleTab === 'wanted') {
      const leftPage = makePage('left', t('rbTabWanted'), pL);
      const rightPage = makePage('right', lang === 'it' ? 'ARCHIVIO POLIZIA' : 'POLICE ARCHIVE', pR);

      if (!rules.wanted || rules.wanted.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'book-empty-stamp';
        empty.textContent = t('rbNoWanted');
        leftPage.appendChild(empty);
        const note = document.createElement('div');
        note.className = 'book-empty-stamp';
        note.textContent = lang === 'it' ? 'NESSUN LATITANTE SEGNALATO' : 'NO FUGITIVES REPORTED';
        rightPage.appendChild(note);
      } else {
        const intro = document.createElement('p');
        intro.className = 'rb-wanted-intro';
        intro.textContent = t('rbWantedInstruction', { bonus: rules.detainBonus });
        leftPage.appendChild(intro);

        const addWantedCards = (page, list) => {
          const wrap = document.createElement('div');
          wrap.className = 'rb-wanted-grid';
          list.forEach((w) => {
            const card = document.createElement('div');
            card.className = `rb-wanted-card ${w.caught ? 'caught' : ''}`;
            card.innerHTML = `
              <canvas class="wanted-canvas" width="36" height="40"></canvas>
              <div class="wanted-info">
                <div class="wanted-name">${w.name}</div>
                <div class="wanted-crime">${lang === 'it' ? w.crime.it : w.crime.en}</div>
                <div class="wanted-status">${w.caught ? '✓ CAPTURED' : '⚠ WANTED'}</div>
              </div>
            `;
            const c = card.querySelector('.wanted-canvas');
            renderPortrait(c, w.face, { mode: 'wanted' });
            this.desk.registerInspectable(card, {
              kind: 'rule_wanted',
              value: w.id,
              label: `${t('rbTabWanted')}: ${w.name}`,
              meta: { wantedId: w.id }
            });
            wrap.appendChild(card);
          });
          page.appendChild(wrap);
        };

        const splitW = Math.max(1, Math.ceil(rules.wanted.length / 2));
        addWantedCards(leftPage, rules.wanted.slice(0, splitW));
        if (rules.wanted.length > splitW) {
          addWantedCards(rightPage, rules.wanted.slice(splitW));
        } else {
          const stamp = document.createElement('div');
          stamp.className = 'book-empty-stamp';
          stamp.textContent = lang === 'it' ? 'FINE BOLLETTINO ODIERNO' : 'END OF TODAY\'S BULLETIN';
          rightPage.appendChild(stamp);
        }
      }

      content.appendChild(leftPage);
      content.appendChild(rightPage);
    } else if (this.activeRuleTab === 'story') {
      const leftPage = makePage('left', t('rbTabStory'), pL);
      const rightPage = makePage('right', lang === 'it' ? 'CRONACA DI FRONTIERA' : 'BORDER CHRONICLE', pR);

      const loy = story ? story.loyalty : 0;
      const lan = story ? story.lantern : 0;
      const mer = story ? story.mercy : 0;
      const logs = story?.log || [];
      const curDay = rules ? rules.day : 1;
      const act = getActInfo(curDay);
      const posting = getPostingForDay(curDay);
      const progressText = `📍 ${posting.shortName} • ${act.title} — ${t('dayLabel')} ${curDay}`;

      const statsWrap = document.createElement('div');
      statsWrap.className = 'rb-story-wrap';
      statsWrap.innerHTML = `
        <div class="dossier-inspector-card">${t('inspectorBadge')}</div>
        <div class="dossier-act-banner">${progressText}</div>
        <div class="dossier-stats">
          <div class="dossier-stat"><span>🦅 ${t('storyLoyalty')}</span><strong>${loy}</strong></div>
          <div class="dossier-stat lantern"><span>🏮 ${t('storyLantern')}</span><strong>${lan}</strong></div>
          <div class="dossier-stat mercy"><span>♥ ${t('storyMercy')}</span><strong>${mer}</strong></div>
        </div>
      `;
      leftPage.appendChild(statsWrap);

      const logWrap = document.createElement('div');
      logWrap.className = 'dossier-log';
      logWrap.innerHTML = logs.length === 0
        ? `<div class="book-empty-stamp">${t('storyEmptyLog')}</div>`
        : logs.map((e) => `<div class="dossier-entry"><span class="d-day">G${e.day}</span><span>${lang === 'it' ? e.it : e.en}</span></div>`).join('');
      rightPage.appendChild(logWrap);

      content.appendChild(leftPage);
      content.appendChild(rightPage);
    } else if (this.activeRuleTab === 'guide') {
      const leftPage = makePage('left', `${t('rbTabGuide')} I`, pL);
      const rightPage = makePage('right', `${t('rbTabGuide')} II`, pR);
      const lines = t('rbGuideText');
      const mid = Math.ceil(lines.length / 2);

      const d1 = document.createElement('div');
      d1.className = 'rb-guide';
      d1.innerHTML = lines.slice(0, mid).map((l) => `<p>${l}</p>`).join('');
      leftPage.appendChild(d1);

      const d2 = document.createElement('div');
      d2.className = 'rb-guide';
      d2.innerHTML = lines.slice(mid).map((l) => `<p>${l}</p>`).join('');
      rightPage.appendChild(d2);

      content.appendChild(leftPage);
      content.appendChild(rightPage);
    }

    this.renderWantedPinBar(rules);
  }

  toggleWantedPin(force, rules = null) {
    this.wantedPinOpen = force !== undefined ? !!force : !this.wantedPinOpen;
    const btn = document.getElementById('btn-wanted-pin');
    if (btn) btn.classList.toggle('active', this.wantedPinOpen);
    if (rules) this.renderWantedPinBar(rules);
    else {
      const bar = document.getElementById('wanted-pin-bar');
      if (bar) bar.style.display = this.wantedPinOpen ? 'flex' : 'none';
    }
  }

  renderWantedPinBar(rules) {
    const btn = document.getElementById('btn-wanted-pin');
    const badge = document.getElementById('wanted-pin-badge');
    const bar = document.getElementById('wanted-pin-bar');
    if (!btn || !bar) return;

    const list = rules?.wanted || [];
    const uncaught = list.filter((w) => !w.caught).length;
    if (list.length === 0) {
      btn.style.display = 'none';
      bar.style.display = 'none';
      this.wantedPinOpen = false;
      btn.classList.remove('active');
      return;
    }

    btn.style.display = 'inline-flex';
    if (badge) badge.textContent = String(uncaught);
    btn.classList.toggle('has-active', uncaught > 0);
    btn.classList.toggle('active', this.wantedPinOpen);

    if (!this.wantedPinOpen) {
      bar.style.display = 'none';
      return;
    }

    bar.style.display = 'flex';
    bar.innerHTML = `<span class="wanted-pin-hint">${t('wantedPinHint')}</span><div class="wanted-pin-cards"></div>`;
    const cardsWrap = bar.querySelector('.wanted-pin-cards');
    const lang = getLang();

    list.forEach((w) => {
      const chip = document.createElement('div');
      chip.className = `wanted-pin-card ${w.caught ? 'caught' : ''}`;
      chip.innerHTML = `
        <canvas class="wanted-pin-canvas" width="36" height="40"></canvas>
        <div class="wanted-pin-info">
          <div class="wanted-pin-name">${w.name}</div>
          <div class="wanted-pin-crime">${lang === 'it' ? w.crime.it : w.crime.en}</div>
        </div>
      `;
      const c = chip.querySelector('.wanted-pin-canvas');
      renderPortrait(c, w.face, { mode: 'wanted' });
      this.desk.registerInspectable(chip, {
        kind: 'rule_wanted',
        value: w.id,
        label: `${t('rbTabWanted')}: ${w.name}`,
        meta: { wantedId: w.id }
      });
      cardsWrap.appendChild(chip);
    });
  }

  toggleNotesPin(force, state = null, onDismiss = null) {
    this.notesPinOpen = force !== undefined ? !!force : !this.notesPinOpen;
    if (state) this.renderNotesPinBar(state, onDismiss);
    else {
      const btn = document.getElementById('btn-notes-pin');
      const bar = document.getElementById('notes-pin-bar');
      if (btn) btn.classList.toggle('active', this.notesPinOpen);
      if (bar) bar.style.display = this.notesPinOpen ? 'flex' : 'none';
    }
  }

  renderNotesPinBar(state, onDismiss = null) {
    const btn = document.getElementById('btn-notes-pin');
    const badge = document.getElementById('notes-pin-badge');
    const bar = document.getElementById('notes-pin-bar');
    if (!btn || !bar) return;

    const notes = state?.story?.activeNotes || [];
    const curDay = state?.day || 1;
    if (notes.length === 0) {
      btn.style.display = 'none';
      bar.style.display = 'none';
      this.notesPinOpen = false;
      btn.classList.remove('active', 'due-today');
      return;
    }

    const anyDueToday = notes.some((n) => n.targetDay === curDay);
    btn.style.display = 'inline-flex';
    if (badge) badge.textContent = String(notes.length);
    btn.classList.toggle('due-today', anyDueToday);
    btn.classList.toggle('active', this.notesPinOpen);

    if (!this.notesPinOpen) {
      bar.style.display = 'none';
      return;
    }

    const lang = getLang();
    bar.style.display = 'flex';
    bar.innerHTML = notes.map((n) => {
      const rem = (n.targetDay || curDay) - curDay;
      const dueBadge = rem <= 0
        ? t('notesDueToday', { day: n.targetDay || curDay })
        : rem === 1
          ? t('notesDueTomorrow', { day: n.targetDay })
          : t('notesDueInDays', { rem, day: n.targetDay });
      const dueCls = rem <= 0 ? 'due-now' : 'due-soon';
      return `
        <div class="note-pin-card ${dueCls}">
          <div class="note-pin-head">
            <span class="note-pin-title">${lang === 'it' ? n.titleIt : n.titleEn}</span>
            <span class="note-pin-due ${dueCls}">${dueBadge}</span>
            <button class="note-pin-close" type="button" data-note-id="${n.noteId}" title="${t('notesDismissTitle')}">×</button>
          </div>
          <div class="note-pin-body">${lang === 'it' ? n.bodyIt : n.bodyEn}</div>
        </div>
      `;
    }).join('');

    bar.querySelectorAll('.note-pin-close').forEach((closeBtn) => {
      closeBtn.addEventListener('click', () => {
        audio.paperRustle();
        if (onDismiss) onDismiss(closeBtn.dataset.noteId);
      });
    });
  }

  renderBoothWall(state) {
    const backdrop = document.getElementById('booth-wall-backdrop');
    const badge = document.getElementById('wall-count-badge');
    const keepsakes = state?.keepsakes || [];
    if (badge) badge.textContent = String(keepsakes.length);
    if (!backdrop) return;

    const lang = getLang();
    const hungEntries = keepsakes.filter((k) => k.hung && KEEPSAKES_CATALOG[k.id]);

    // Track used spots so multiple items don't overlap on the exact same slot
    const usedCoords = new Set();
    let fallbackIdx = 0;

    backdrop.innerHTML = hungEntries
      .map((entry) => {
        const item = KEEPSAKES_CATALOG[entry.id];
        const name = lang === 'it' ? item.nameIt : item.nameEn;
        let slot = WALL_SLOTS[item.id] || FALLBACK_WALL_SLOTS[fallbackIdx % FALLBACK_WALL_SLOTS.length];
        const hasCustomPos = typeof entry.x === 'number' && typeof entry.y === 'number';

        if (!hasCustomPos) {
          const key = `${Math.round(slot.left / 10)}_${Math.round(slot.top / 12)}`;
          if (usedCoords.has(key)) {
            // Pick next free fallback slot so nothing covers an existing hung artwork
            for (let tries = 0; tries < FALLBACK_WALL_SLOTS.length; tries++) {
              const cand = FALLBACK_WALL_SLOTS[(fallbackIdx + tries) % FALLBACK_WALL_SLOTS.length];
              const ck = `${Math.round(cand.left / 10)}_${Math.round(cand.top / 12)}`;
              if (!usedCoords.has(ck)) {
                slot = cand;
                break;
              }
            }
          }
          usedCoords.add(`${Math.round(slot.left / 10)}_${Math.round(slot.top / 12)}`);
        }
        fallbackIdx++;

        const leftPct = hasCustomPos ? entry.x : slot.left;
        const topPct = hasCustomPos ? entry.y : slot.top;
        const hint = lang === 'it'
          ? `${name} — Trascina per spostare, clicca per gestire`
          : `${name} — Drag to move, click to manage`;

        return `
          <div class="wall-mounted-item"
               data-wall-id="${item.id}"
               data-w="${slot.w}"
               data-h="${slot.h}"
               title="${hint}"
               style="left:${leftPct}%;top:${topPct}%;width:${slot.w}%;height:${slot.h}%;--tilt:${slot.tilt}deg;">
            ${getKeepsakeArtSvg(item.id)}
          </div>
        `;
      })
      .join('');
  }

  initWallDrag(getState, onPositionSaved, onClickWall) {
    const backdrop = document.getElementById('booth-wall-backdrop');
    if (!backdrop) return;

    let activeEl = null;
    let activeId = null;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origLeftPct = 0;
    let origTopPct = 0;
    let itemW = 24;
    let itemH = 22;

    backdrop.addEventListener('pointerdown', (e) => {
      if (this.desk && this.desk.inspectMode) return;
      const itemEl = e.target.closest('.wall-mounted-item');
      if (!itemEl) return;

      e.preventDefault();
      e.stopPropagation();

      activeEl = itemEl;
      activeId = itemEl.dataset.wallId;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origLeftPct = parseFloat(itemEl.style.left) || 4;
      origTopPct = parseFloat(itemEl.style.top) || 15;
      itemW = parseFloat(itemEl.dataset.w) || 24;
      itemH = parseFloat(itemEl.dataset.h) || 22;

      itemEl.classList.add('dragging');
      try { itemEl.setPointerCapture(e.pointerId); } catch {}
    });

    backdrop.addEventListener('pointermove', (e) => {
      if (!dragging || !activeEl) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      if (!moved) return;

      const rect = backdrop.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const dxPct = (dx / rect.width) * 100;
      const dyPct = (dy / rect.height) * 100;
      const minLeft = 1;
      const maxLeft = Math.max(minLeft, 99 - itemW);
      const minTop = 13; // stay cleanly below the open steel shutter handle
      const maxTop = Math.max(minTop, 86 - itemH);

      const nextLeft = Math.max(minLeft, Math.min(maxLeft, origLeftPct + dxPct));
      const nextTop = Math.max(minTop, Math.min(maxTop, origTopPct + dyPct));

      activeEl.style.left = `${nextLeft.toFixed(1)}%`;
      activeEl.style.top = `${nextTop.toFixed(1)}%`;
    });

    const finishDrag = (e) => {
      if (!dragging || !activeEl) return;
      const el = activeEl;
      const id = activeId;
      const wasMoved = moved;

      dragging = false;
      activeEl = null;
      activeId = null;
      el.classList.remove('dragging');
      try { el.releasePointerCapture(e.pointerId); } catch {}

      if (wasMoved) {
        const st = getState ? getState() : null;
        const entry = (st?.keepsakes || []).find((k) => k.id === id);
        if (entry) {
          entry.x = parseFloat(el.style.left);
          entry.y = parseFloat(el.style.top);
        }
        audio.paperRustle();
        if (onPositionSaved) onPositionSaved();
      } else {
        if (onClickWall) onClickWall();
      }
    };

    backdrop.addEventListener('pointerup', finishDrag);
    backdrop.addEventListener('pointercancel', finishDrag);
  }

  openWallModal(state, onToggleHang) {
    const modal = document.getElementById('wall-modal');
    const body = document.getElementById('wall-body');
    if (!modal || !body || !state) return;

    const renderModal = () => {
      const lang = getLang();
      const keepsakes = state.keepsakes || [];
      body.innerHTML = `
        <div class="wall-header-row">
          <h2 class="eod-title" style="margin:0;border:none;padding:0;">🖼 ${t('wallTitle')}</h2>
          <button id="btn-wall-close" class="btn-chip" type="button">${t('rbClose')}</button>
        </div>
        <p class="wall-desc">${t('wallDesc')}</p>
        ${keepsakes.length === 0
          ? `<p class="rb-empty">${t('wallEmpty')}</p>`
          : `<div class="wall-grid">
              ${keepsakes
                .map((k) => {
                  const item = KEEPSAKES_CATALOG[k.id];
                  if (!item) return '';
                  const name = lang === 'it' ? item.nameIt : item.nameEn;
                  const desc = lang === 'it' ? item.descIt : item.descEn;
                  return `
                    <div class="wall-item ${k.hung ? 'is-hung' : ''}" style="--frame-color:${item.frame};">
                      <div class="wall-item-frame">${getKeepsakeArtSvg(item.id)}</div>
                      <div class="wall-item-body">
                        <div class="wall-item-title">${name}</div>
                        <div class="wall-item-desc">${desc}</div>
                        ${item.suspicious ? `<span class="wall-sus-tag">${t('wallSusWarning')}</span>` : ''}
                        <div class="wall-item-foot">
                          <span class="wall-status-pill ${k.hung ? 'hung' : ''}">${k.hung ? t('wallHung') : t('wallStored')}</span>
                          <button class="btn-small wall-toggle-btn" type="button" data-id="${k.id}">
                            ${k.hung ? t('wallBtnRemove') : t('wallBtnHang')}
                          </button>
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>`
        }
      `;

      body.querySelector('#btn-wall-close').addEventListener('click', () => {
        audio.buttonClick();
        modal.classList.remove('open');
      });

      body.querySelectorAll('.wall-toggle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          audio.buttonClick();
          onToggleHang(btn.dataset.id);
          this.renderBoothWall(state);
          renderModal();
        });
      });
    };

    modal.onclick = (e) => {
      if (e.target === modal) {
        audio.buttonClick();
        modal.classList.remove('open');
      }
    };

    renderModal();
    modal.classList.add('open');
  }

  renderEndOfDay(state, daySummary, onStartNextDay) {
    const modal = document.getElementById('eod-modal');
    const body = document.getElementById('eod-body');
    modal.classList.add('open');

    const foodCost = 15;
    const medCost = 10;
    const warTax = state.day >= 11 ? Math.min(30, Math.floor((state.day - 6) / 5) * 5) : 0;
    const anySick = state.family.some((m) => m.alive && m.sick);

    const expenses = {
      rent: true, // mandatory
      food: true,
      heat: true,
      medicine: anySick
    };

    const upgDefs = [
      { id: 'autoScale', cost: 40, label: t('upgAutoScale') },
      { id: 'fastScan', cost: 35, label: t('upgFastScan') },
      { id: 'stampOil', cost: 65, label: t('upgStampOil') },
      { id: 'coffeeThermos', cost: 80, label: t('upgCoffeeThermos') },
      { id: 'motorShutter', cost: 90, label: t('upgMotorShutter') },
      { id: 'speakerAmp', cost: 110, label: t('upgSpeakerAmp') },
      { id: 'uvLamp', cost: 120, label: t('upgUvLamp') },
      { id: 'winterGear', cost: 140, label: t('upgWinterGear') },
      { id: 'armoredGlass', cost: 160, label: t('upgArmoredGlass') },
      { id: 'wantedAlert', cost: 180, label: t('upgWantedAlert') }
    ];

    const homeGoodsDefs = [
      { id: 'lukasToy', cost: 55, label: t('upgLukasToy'), repeatable: false },
      { id: 'familyFeast', cost: 60, label: t('upgFamilyFeast'), repeatable: true },
      { id: 'homeRadio', cost: 75, label: t('upgHomeRadio'), repeatable: false },
      { id: 'annaCoat', cost: 95, label: t('upgAnnaCoat'), repeatable: false },
      { id: 'homeTv', cost: 240, label: t('upgHomeTv'), repeatable: false }
    ];
    let feastBoughtTonight = false;

    const decorIds = ['family_photo_frame', 'plaque_glory', 'valgravia_map_frame', 'oil_krasnograd', 'bronze_eagle', 'clock_brass'];

    const renderLedger = () => {
      const lang = getLang();
      const aptCls = state.apartmentClass || 8;
      const apt = APARTMENT_CLASSES[aptCls] || APARTMENT_CLASSES[8];
      const nextApt = aptCls > 5 ? APARTMENT_CLASSES[aptCls - 1] : null;
      const rentCost = apt.rent;
      const winterOwned = !!state.upgrades?.winterGear;
      const heatCost = winterOwned ? 0 : 10;
      if (winterOwned) expenses.heat = true;

      const availableBeforeExp =
        daySummary.prevSavings +
        daySummary.salary +
        daySummary.bonuses +
        daySummary.bribes -
        daySummary.fines;

      let totalExp = rentCost + warTax;
      if (expenses.food) totalExp += foodCost;
      if (expenses.heat) totalExp += heatCost;
      if (expenses.medicine) totalExp += medCost;
      const endingBalance = availableBeforeExp - totalExp;

      const salaryRate = daySummary.rate || state.rules.rewardPerCorrect;
      const aptName = lang === 'it' ? apt.nameIt : apt.nameEn;
      const nextRentDiff = nextApt ? nextApt.rent - apt.rent : 0;
      const canUpgradeApt = nextApt && endingBalance >= apt.upgradeCost + nextRentDiff;

      body.innerHTML = `
        <h2 class="eod-title">${t('eodTitle', { day: state.day })}</h2>
        <div class="eod-columns">
          <div class="eod-col">
            <div class="ledger-table">
              <div class="ledger-row"><span>${t('eodSavings')}</span><span>${daySummary.prevSavings} Kr</span></div>
              <div class="ledger-row"><span>${t('eodSalary', { count: daySummary.correctCount, rate: salaryRate })}</span><span class="pos">+${daySummary.salary} Kr</span></div>
              ${daySummary.bonuses > 0 ? `<div class="ledger-row"><span>${t('eodBonuses')}</span><span class="pos">+${daySummary.bonuses} Kr</span></div>` : ''}
              ${daySummary.bribes > 0 ? `<div class="ledger-row"><span>${t('eodBribes')}</span><span class="pos">+${daySummary.bribes} Kr</span></div>` : ''}
              ${daySummary.fines > 0 ? `<div class="ledger-row"><span>${t('eodFines')}</span><span class="neg">-${daySummary.fines} Kr</span></div>` : ''}
              <div class="ledger-row total"><span>${t('eodSubtotal')}</span><span>${availableBeforeExp} Kr</span></div>
            </div>

            <div class="eod-section-title">${t('eodExpenses')}</div>
            <div class="expense-list">
              <label class="expense-item locked">
                <input type="checkbox" checked disabled />
                <span>${t('expRent')} (Cl. ${aptCls})</span>
                <span class="neg">-${rentCost} Kr</span>
              </label>
              ${warTax > 0 ? `
              <label class="expense-item locked">
                <input type="checkbox" checked disabled />
                <span>${t('expWarTax')}</span>
                <span class="neg">-${warTax} Kr</span>
              </label>` : ''}
              <label class="expense-item">
                <input type="checkbox" id="exp-food" ${expenses.food ? 'checked' : ''} />
                <span>${t('expFood')}</span>
                <span class="neg">-${foodCost} Kr</span>
              </label>
              <label class="expense-item ${winterOwned ? 'locked' : ''}">
                <input type="checkbox" id="exp-heat" ${expenses.heat ? 'checked' : ''} ${winterOwned ? 'disabled' : ''} />
                <span>${t('expHeat')}</span>
                <span class="${winterOwned ? 'pos' : 'neg'}">${winterOwned ? '0 Kr ★' : `-${heatCost} Kr`}</span>
              </label>
              ${anySick ? `
              <label class="expense-item">
                <input type="checkbox" id="exp-med" ${expenses.medicine ? 'checked' : ''} />
                <span>${t('expMedicine')}</span>
                <span class="neg">-${medCost} Kr</span>
              </label>` : ''}
            </div>

            <div class="ledger-row grand-total ${endingBalance < 0 ? 'neg' : 'pos'}">
              <span>${t('eodBalance')}</span>
              <span>${endingBalance} Kr</span>
            </div>

            <div class="eod-section-title">${t('aptTitle')}</div>
            <div class="apt-box">
              <div class="apt-head">
                <span>🏠 ${t('aptClassLabel', { cls: aptCls, name: aptName })}</span>
                ${apt.salaryBonus > 0 ? `<span class="pos">+${apt.salaryBonus} Kr</span>` : ''}
              </div>
              <div class="apt-meta">
                <span>${t('aptRentNote', { rent: apt.rent })}</span>
                ${nextApt
                  ? `<button id="btn-apt-upgrade" class="btn-small" type="button" ${canUpgradeApt ? '' : 'disabled'}>${t('aptUpgradeBtn', { cls: nextApt.cls, cost: apt.upgradeCost })}</button>`
                  : `<span class="apt-max-badge">${t('aptMaxClass')}</span>`
                }
              </div>
            </div>
          </div>

          <div class="eod-col">
            <div class="eod-section-title">${t('familyTitle')}</div>
            <div class="family-list">
              ${state.family.map((m) => {
                const statusTags = [];
                if (!m.alive) statusTags.push(`<span class="fam-tag dead">${t('famDead')}</span>`);
                else {
                  if (m.hungry) statusTags.push(`<span class="fam-tag warn">${t('famHungry')}</span>`);
                  if (m.cold) statusTags.push(`<span class="fam-tag warn">${t('famCold')}</span>`);
                  if (m.sick) statusTags.push(`<span class="fam-tag sick">${t('famSick')}</span>`);
                  if (statusTags.length === 0) statusTags.push(`<span class="fam-tag ok">${t('famOk')}</span>`);
                }
                return `<div class="family-row"><span>${t(m.nameKey)}</span><div class="fam-tags">${statusTags.join('')}</div></div>`;
              }).join('')}
            </div>

            ${(() => {
              const note = getFamilyEveningNote(state, daySummary);
              if (!note) return '';
              return `
                <div class="family-evening-note tone-${note.tone}">
                  <div class="fen-head">
                    <span>✉ ${t('familyNoteHeader')}</span>
                    <strong>${note.author} (${note.relation})</strong>
                  </div>
                  <p class="fen-text">“${note.text}”</p>
                </div>
              `;
            })()}

            <div class="eod-section-title">${t('upgradesTitle')}</div>
            <div class="upgrades-list compact">
              ${upgDefs.map((u) => {
                const owned = state.upgrades[u.id];
                const canBuy = !owned && endingBalance >= u.cost;
                return `
                  <div class="upgrade-row">
                    <span>${u.label}</span>
                    ${owned
                      ? `<span class="upg-owned">${t('upgOwned')}</span>`
                      : `<button class="btn-small buy-upg-btn" type="button" data-upg="${u.id}" data-cost="${u.cost}" ${canBuy ? '' : 'disabled'}>${u.cost} Kr</button>`
                    }
                  </div>
                `;
              }).join('')}
            </div>

            <div class="eod-section-title">${t('homeShopTitle')}</div>
            <div class="upgrades-list compact">
              ${homeGoodsDefs.map((u) => {
                const owned = u.repeatable ? feastBoughtTonight : !!state.upgrades[u.id];
                const canBuy = !owned && endingBalance >= u.cost;
                return `
                  <div class="upgrade-row">
                    <span>${u.label}</span>
                    ${owned
                      ? `<span class="upg-owned">${u.repeatable ? t('upgFeastDone') : t('upgOwned')}</span>`
                      : `<button class="btn-small buy-home-btn" type="button" data-home="${u.id}" data-cost="${u.cost}" data-rep="${u.repeatable ? '1' : '0'}" ${canBuy ? '' : 'disabled'}>${u.cost} Kr</button>`
                    }
                  </div>
                `;
              }).join('')}
            </div>

            <div class="eod-section-title">${t('wallShopTitle')}</div>
            <div class="upgrades-list compact">
              ${decorIds.map((id) => {
                const item = KEEPSAKES_CATALOG[id];
                if (!item) return '';
                const owned = (state.keepsakes || []).some((k) => k.id === id);
                const canBuy = !owned && endingBalance >= item.shopCost;
                const label = `${item.icon} ${lang === 'it' ? item.nameIt : item.nameEn}`;
                return `
                  <div class="upgrade-row" title="${lang === 'it' ? item.descIt : item.descEn}">
                    <span>${label}</span>
                    ${owned
                      ? `<span class="upg-owned">${t('upgOwned')}</span>`
                      : `<button class="btn-small buy-decor-btn" type="button" data-decor="${id}" data-cost="${item.shopCost}" ${canBuy ? '' : 'disabled'}>${item.shopCost} Kr</button>`
                    }
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
        <div class="eod-actions">
          <button id="btn-start-next-day" class="btn-primary">${t('btnNextDay', { day: state.day + 1 })}</button>
        </div>
      `;

      const fCb = body.querySelector('#exp-food');
      const hCb = body.querySelector('#exp-heat');
      const mCb = body.querySelector('#exp-med');
      if (fCb) fCb.addEventListener('change', () => { expenses.food = fCb.checked; audio.buttonClick(); renderLedger(); });
      if (hCb && !winterOwned) hCb.addEventListener('change', () => { expenses.heat = hCb.checked; audio.buttonClick(); renderLedger(); });
      if (mCb) mCb.addEventListener('change', () => { expenses.medicine = mCb.checked; audio.buttonClick(); renderLedger(); });

      const aptBtn = body.querySelector('#btn-apt-upgrade');
      if (aptBtn && nextApt) {
        aptBtn.addEventListener('click', () => {
          if (endingBalance >= apt.upgradeCost + nextRentDiff) {
            state.apartmentClass = nextApt.cls;
            daySummary.prevSavings -= apt.upgradeCost;
            audio.coinChime();
            renderLedger();
          }
        });
      }

      body.querySelectorAll('.buy-upg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.upg;
          const cost = Number(btn.dataset.cost);
          if (endingBalance >= cost && !state.upgrades[id]) {
            state.upgrades[id] = true;
            daySummary.prevSavings -= cost;
            audio.coinChime();
            renderLedger();
          }
        });
      });

      body.querySelectorAll('.buy-home-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.home;
          const cost = Number(btn.dataset.cost);
          const isRep = btn.dataset.rep === '1';
          if (endingBalance >= cost && (isRep ? !feastBoughtTonight : !state.upgrades[id])) {
            if (isRep) {
              feastBoughtTonight = true;
              expenses.food = true;
              (state.family || []).forEach((m) => { if (m.alive) m.hungry = false; });
            } else {
              state.upgrades[id] = true;
            }
            state._justBoughtHomeItem = id;
            daySummary.prevSavings -= cost;
            audio.coinChime();
            renderLedger();
          }
        });
      });

      body.querySelectorAll('.buy-decor-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.decor;
          const cost = Number(btn.dataset.cost);
          if (!state.keepsakes) state.keepsakes = [];
          if (endingBalance >= cost && !state.keepsakes.some((k) => k.id === id)) {
            state.keepsakes.push({ id, hung: true, day: state.day });
            daySummary.prevSavings -= cost;
            audio.coinChime();
            this.renderBoothWall(state);
            renderLedger();
          }
        });
      });

      body.querySelector('#btn-start-next-day').addEventListener('click', () => {
        audio.buttonClick();
        modal.classList.remove('open');
        onStartNextDay(endingBalance, expenses);
      });
    };

    renderLedger();
  }

  showGameOver(reasonText, statsText, onRestart, onMenu) {
    const modal = document.getElementById('gameover-modal');
    document.getElementById('gameover-reason').textContent = reasonText;
    document.getElementById('gameover-stats').textContent = statsText;
    modal.classList.add('open');

    const restartBtn = document.getElementById('btn-gameover-restart');
    const menuBtn = document.getElementById('btn-gameover-menu');
    restartBtn.onclick = () => {
      modal.classList.remove('open');
      onRestart();
    };
    menuBtn.onclick = () => {
      modal.classList.remove('open');
      onMenu();
    };
  }

  showPrologue(onFinish) {
    const modal = document.getElementById('prologue-modal');
    const body = document.getElementById('prologue-body');
    if (!modal || !body) {
      onFinish();
      return;
    }

    const slides = t('prologueSlides');
    if (!Array.isArray(slides) || slides.length === 0) {
      onFinish();
      return;
    }

    let idx = 0;

    const finish = () => {
      modal.classList.remove('open');
      onFinish();
    };

    const renderSlide = () => {
      const s = slides[idx];
      const isLast = idx === slides.length - 1;
      body.innerHTML = `
        <div class="prologue-top">
          <span class="prologue-dossier-id">${t('prologueDossier')}</span>
          <div class="prologue-dots">
            ${slides.map((_, i) => `<span class="prologue-dot ${i < idx ? 'done' : i === idx ? 'active' : ''}"></span>`).join('')}
          </div>
        </div>
        <div class="prologue-scene">
          <div class="prologue-stamp-row">
            <div class="prologue-emblem">${s.icon}</div>
            <div>
              <div class="prologue-date">${s.date}</div>
              <h2 class="prologue-title">${s.title}</h2>
            </div>
          </div>
          <p class="prologue-body">${s.body}</p>
          <div class="prologue-quote">${s.quote}</div>
        </div>
        <div class="prologue-actions">
          <button id="btn-prologue-skip" class="btn-chip" type="button">${t('prologueSkip')}</button>
          <div class="prologue-nav-right">
            ${idx > 0 ? `<button id="btn-prologue-prev" class="btn-chip" type="button">${t('prologuePrev')}</button>` : ''}
            <button id="btn-prologue-next" class="btn-primary" type="button">${isLast ? t('prologueStart') : t('prologueNext')}</button>
          </div>
        </div>
      `;

      body.querySelector('#btn-prologue-skip').onclick = () => {
        audio.buttonClick();
        finish();
      };
      body.querySelector('#btn-prologue-prev')?.addEventListener('click', () => {
        audio.paperRustle();
        idx = Math.max(0, idx - 1);
        renderSlide();
      });
      body.querySelector('#btn-prologue-next').onclick = () => {
        if (isLast) {
          audio.stamp(true);
          finish();
        } else {
          audio.paperRustle();
          idx++;
          renderSlide();
        }
      };
    };

    modal.classList.add('open');
    audio.paperRustle();
    renderSlide();
  }

  applyPosting(posting) {
    if (!posting) return;
    const boothEl = document.getElementById('booth-title-label');
    if (boothEl) boothEl.textContent = posting.boothTitle;
    const ovEl = document.getElementById('overview-title-label');
    if (ovEl) ovEl.textContent = posting.overviewTitle;
    const wrapEl = document.getElementById('booth-portrait-wrap');
    if (wrapEl) wrapEl.dataset.biome = posting.id || 'valgravia_east';
  }

  showMedalToast(medal) {
    const el = document.getElementById('medal-toast');
    if (!el || !medal) return;
    const lang = getLang();
    const name = lang === 'it' ? medal.nameIt : medal.nameEn;
    el.innerHTML = `<span class="mt-icon">${medal.icon}</span><div><div class="mt-lbl">${t('medalToastPrefix')}</div><div class="mt-name">${name}</div></div>`;
    el.classList.add('show');
    clearTimeout(this._medalToastTimer);
    this._medalToastTimer = setTimeout(() => el.classList.remove('show'), 3600);
  }

  openMedalsModal(unlockedMap) {
    const modal = document.getElementById('medals-modal');
    const body = document.getElementById('medals-body');
    if (!modal || !body) return;
    const lang = getLang();
    const map = unlockedMap || {};
    const unlockedCount = MEDALS_CATALOG.filter((m) => !!map[m.id]).length;

    body.innerHTML = `
      <div class="wall-header-row">
        <h2 class="eod-title" style="margin:0;border:none;padding:0;">🏅 ${t('medalsTitle')}</h2>
        <button id="btn-medals-close" class="btn-chip" type="button">${t('rbClose')}</button>
      </div>
      <p class="wall-desc">${t('medalsSubtitle', { count: unlockedCount, total: MEDALS_CATALOG.length })}</p>
      <div class="medals-grid">
        ${MEDALS_CATALOG.map((m) => {
          const info = map[m.id];
          const unlocked = !!info;
          const name = lang === 'it' ? m.nameIt : m.nameEn;
          const desc = lang === 'it' ? m.descIt : m.descEn;
          return `
            <div class="medal-card ${unlocked ? 'unlocked' : 'locked'}">
              <div class="medal-emblem">${m.icon}</div>
              <div class="medal-body">
                <div class="medal-name">${name}</div>
                <div class="medal-desc">${desc}</div>
                <div class="medal-status">${unlocked ? t('medalsUnlockedDay', { day: info.day || 1 }) : t('medalsLocked')}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    body.querySelector('#btn-medals-close').addEventListener('click', () => {
      audio.buttonClick();
      modal.classList.remove('open');
    });
    modal.onclick = (e) => {
      if (e.target === modal) {
        audio.buttonClick();
        modal.classList.remove('open');
      }
    };
    modal.classList.add('open');
  }

  openSaveTransferModal(onImported) {
    const modal = document.getElementById('save-modal');
    const body = document.getElementById('save-body');
    if (!modal || !body) return;
    const code = exportFullSaveCode();

    body.innerHTML = `
      <div class="wall-header-row">
        <h2 class="eod-title" style="margin:0;border:none;padding:0;">💾 ${t('saveTitle')}</h2>
        <button id="btn-save-close" class="btn-chip" type="button">${t('rbClose')}</button>
      </div>
      <p class="wall-desc">${t('saveDesc')}</p>

      <div class="save-section">
        <div class="eod-section-title">${t('saveExportTitle')}</div>
        <textarea id="save-export-box" class="save-textarea" readonly rows="3">${code}</textarea>
        <div class="save-btn-row">
          <button id="btn-save-copy" class="btn-primary" type="button">${t('saveCopyBtn')}</button>
          <button id="btn-save-download" class="btn-chip" type="button">${t('saveDownloadBtn')}</button>
        </div>
      </div>

      <div class="save-section">
        <div class="eod-section-title">${t('saveImportTitle')}</div>
        <textarea id="save-import-box" class="save-textarea" rows="3" placeholder="${t('savePlaceholder')}"></textarea>
        <div class="save-btn-row">
          <button id="btn-save-import" class="btn-accent" type="button">${t('saveImportBtn')}</button>
          <label class="btn-chip save-file-lbl">
            ${t('saveImportFileBtn')}
            <input id="save-file-input" type="file" accept=".json,.txt" style="display:none;" />
          </label>
        </div>
      </div>

      <div id="save-feedback" class="save-feedback"></div>
    `;

    const fb = body.querySelector('#save-feedback');
    const showFb = (msg, ok = true) => {
      fb.textContent = msg;
      fb.className = `save-feedback visible ${ok ? 'ok' : 'err'}`;
    };

    body.querySelector('#btn-save-close').addEventListener('click', () => {
      audio.buttonClick();
      modal.classList.remove('open');
    });

    body.querySelector('#btn-save-copy').addEventListener('click', async () => {
      audio.buttonClick();
      const box = body.querySelector('#save-export-box');
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(box.value);
        } else {
          box.select();
          document.execCommand('copy');
        }
        showFb(t('saveCopied'), true);
      } catch {
        box.select();
        showFb(t('saveCopied'), true);
      }
    });

    body.querySelector('#btn-save-download').addEventListener('click', () => {
      audio.buttonClick();
      const blob = new Blob([JSON.stringify(exportFullSavePayload(), null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `valgravia-save-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showFb(t('saveDownloaded'), true);
    });

    const doImport = (rawText) => {
      try {
        const payload = importFullSaveCode(rawText);
        audio.coinChime();
        showFb(t('saveImportedOk'), true);
        if (onImported) onImported(payload);
      } catch {
        audio.inspectMismatch();
        showFb(t('saveImportedErr'), false);
      }
    };

    body.querySelector('#btn-save-import').addEventListener('click', () => {
      doImport(body.querySelector('#save-import-box').value);
    });

    body.querySelector('#save-file-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => doImport(String(reader.result || ''));
      reader.readAsText(file);
    });

    modal.onclick = (e) => {
      if (e.target === modal) {
        audio.buttonClick();
        modal.classList.remove('open');
      }
    };
    modal.classList.add('open');
  }

  _getNewspaperArtwork(mood) {
    if (mood === 'tank') {
      return `
        <svg class="news-engraving-svg" viewBox="0 0 260 88" aria-hidden="true">
          <rect width="260" height="88" fill="#cfc4aa"/>
          <rect y="64" width="260" height="24" fill="#a89d83"/>
          <path d="M0 64 L55 44 L98 56 L160 36 L220 52 L260 40 L260 64 Z" fill="#b8ad92"/>
          <!-- Barbed fence -->
          <line x1="0" y1="58" x2="260" y2="58" stroke="#3b3428" stroke-width="1.2" stroke-dasharray="6 4"/>
          <!-- Armored tank silhouette -->
          <rect x="92" y="48" width="84" height="20" rx="2" fill="#2c2820"/>
          <rect x="86" y="65" width="96" height="9" rx="4" fill="#181510"/>
          <circle cx="96" cy="69.5" r="3" fill="#8f856d"/>
          <circle cx="112" cy="69.5" r="3" fill="#8f856d"/>
          <circle cx="128" cy="69.5" r="3" fill="#8f856d"/>
          <circle cx="144" cy="69.5" r="3" fill="#8f856d"/>
          <circle cx="160" cy="69.5" r="3" fill="#8f856d"/>
          <circle cx="174" cy="69.5" r="3" fill="#8f856d"/>
          <path d="M114 48 L122 36 L154 36 L160 48 Z" fill="#3a352b"/>
          <rect x="52" y="40" width="66" height="4" fill="#211d17"/>
          <rect x="46" y="39" width="8" height="6" fill="#16130f"/>
        </svg>
      `;
    }
    if (mood === 'crowd') {
      return `
        <svg class="news-engraving-svg" viewBox="0 0 260 88" aria-hidden="true">
          <rect width="260" height="88" fill="#c8bda3"/>
          <!-- Searchlight beams -->
          <polygon points="48,10 120,88 78,88" fill="rgba(255,248,225,0.45)"/>
          <polygon points="212,10 178,88 136,88" fill="rgba(255,248,225,0.38)"/>
          <!-- Wall & gate -->
          <rect y="40" width="260" height="18" fill="#524a3d"/>
          <rect x="98" y="34" width="64" height="24" fill="#383228"/>
          <line x1="94" y1="54" x2="166" y2="38" stroke="#9e2a24" stroke-width="4" stroke-dasharray="8 6"/>
          <!-- Crowd silhouettes & glowing lanterns -->
          <g fill="#1d1a14">
            <circle cx="24" cy="64" r="5"/><rect x="18" y="69" width="12" height="19"/>
            <circle cx="46" cy="62" r="5"/><rect x="40" y="67" width="12" height="21"/>
            <circle cx="68" cy="65" r="5"/><rect x="62" y="70" width="12" height="18"/>
            <circle cx="92" cy="63" r="5"/><rect x="86" y="68" width="12" height="20"/>
            <circle cx="118" cy="65" r="5"/><rect x="112" y="70" width="12" height="18"/>
            <circle cx="144" cy="63" r="5"/><rect x="138" y="68" width="12" height="20"/>
            <circle cx="170" cy="64" r="5"/><rect x="164" y="69" width="12" height="19"/>
            <circle cx="196" cy="62" r="5"/><rect x="190" y="67" width="12" height="21"/>
            <circle cx="222" cy="65" r="5"/><rect x="216" y="70" width="12" height="18"/>
            <circle cx="242" cy="63" r="5"/><rect x="236" y="68" width="12" height="20"/>
          </g>
          <g fill="#c97d22">
            <circle cx="56" cy="54" r="3.5"/><circle cx="106" cy="52" r="3.5"/>
            <circle cx="158" cy="53" r="3.5"/><circle cx="208" cy="51" r="3.5"/>
          </g>
        </svg>
      `;
    }
    if (mood === 'dawn') {
      return `
        <svg class="news-engraving-svg" viewBox="0 0 260 88" aria-hidden="true">
          <rect width="260" height="88" fill="#d4cab2"/>
          <circle cx="130" cy="58" r="24" fill="#efe6cf" opacity="0.8"/>
          <path d="M0 64 L48 38 L92 54 L145 30 L205 52 L260 34 L260 88 L0 88 Z" fill="#8f856e"/>
          <rect y="64" width="260" height="24" fill="#464034"/>
          <!-- Watchtower silhouette -->
          <rect x="184" y="18" width="28" height="14" fill="#231f19"/>
          <rect x="189" y="21" width="18" height="6" fill="#d9c694"/>
          <line x1="188" y1="32" x2="180" y2="68" stroke="#231f19" stroke-width="3"/>
          <line x1="208" y1="32" x2="216" y2="68" stroke="#231f19" stroke-width="3"/>
          <line x1="184" y1="50" x2="212" y2="50" stroke="#231f19" stroke-width="2"/>
        </svg>
      `;
    }
    return `
      <svg class="news-engraving-svg" viewBox="0 0 260 88" aria-hidden="true">
        <rect width="260" height="88" fill="#d6ccb4"/>
        <rect y="58" width="260" height="30" fill="#9c9178"/>
        <!-- Concrete wall + booth #4 -->
        <rect x="144" y="18" width="116" height="44" fill="#474034"/>
        <rect x="96" y="26" width="48" height="36" fill="#2d2820"/>
        <rect x="104" y="34" width="24" height="12" fill="#e6d6aa"/>
        <line x1="60" y1="58" x2="144" y2="58" stroke="#1f1c16" stroke-width="3"/>
        <line x1="144" y1="56" x2="196" y2="38" stroke="#8c2620" stroke-width="3.5" stroke-dasharray="7 5"/>
        <!-- Waiting queue silhouettes -->
        <g fill="#24201a">
          <circle cx="24" cy="52" r="4"/><rect x="20" y="56" width="8" height="16"/>
          <circle cx="44" cy="52" r="4"/><rect x="40" y="56" width="8" height="16"/>
          <circle cx="64" cy="52" r="4"/><rect x="60" y="56" width="8" height="16"/>
          <circle cx="84" cy="52" r="4"/><rect x="80" y="56" width="8" height="16"/>
        </g>
      </svg>
    `;
  }

  showNewspaper(paper, onStartShift, state = null) {
    const modal = document.getElementById('newspaper-modal');
    const body = document.getElementById('newspaper-body');
    if (!modal || !body) {
      onStartShift();
      return;
    }

    const mood = paper.mood || 'normal';
    const weatherMap = {
      normal: t('newsWeatherNormal'),
      dawn: t('newsWeatherDawn'),
      tank: t('newsWeatherTank'),
      crowd: t('newsWeatherCrowd')
    };
    const captionMap = {
      normal: t('newsCaptionNormal'),
      dawn: t('newsCaptionDawn'),
      tank: t('newsCaptionTank'),
      crowd: t('newsCaptionCrowd')
    };

    const rules = state?.rules;
    const briefs = [];
    if (rules?.citizensOnlyToday) {
      briefs.push(t('newsBriefCitizensOnly'));
    } else if (rules?.bannedNations?.length) {
      const names = rules.bannedNations.map((id) => getNationById(id)?.name || id).join(', ');
      briefs.push(t('newsBriefEmbargo', { nations: names }));
    }
    if (rules?.bannedPurposes?.length) {
      rules.bannedPurposes.forEach((p) => {
        if (p !== 'WORK') briefs.push(t('newsBriefBannedPurpose', { purpose: t(`purpose_${p}`) }));
      });
    }
    if (typeof rules?.maxStayIdx === 'number') {
      const maxStay = (getLang() === 'it' ? DURATIONS_IT : DURATIONS_EN)[rules.maxStayIdx] || '';
      briefs.push(t('newsBriefMaxStay', { maxStay }));
    }
    if (rules?.outbreakNations?.length && rules?.requiredVaccine) {
      briefs.push(t('newsBriefVaccine', { vaccine: rules.requiredVaccine }));
    }
    if (rules?.wanted?.length) {
      briefs.push(t('newsBriefWanted', { count: rules.wanted.length }));
    }
    if (rules?.banWorkToday || rules?.noWorkToday) {
      briefs.push(t('newsBriefNoWork'));
    }
    if (briefs.length === 0) {
      briefs.push(t('newsBriefCalm'));
    }

    const prevDay = Math.max(0, (paper.day || 1) - 1);
    const dayAdvanceHtml = prevDay > 0
      ? `<span class="day-flip-prev">${t('dayLabel')} ${prevDay}</span><span class="day-flip-arrow">▸</span><span class="day-flip-curr">${t('dayLabel')} ${paper.day}</span>`
      : `<span class="day-flip-curr">${t('dayLabel')} ${paper.day}</span>`;

    const issueNo = `N. ${String(paper.day || 1).padStart(3, '0')}`;
    const savingsHtml = typeof state?.credits === 'number'
      ? `<div class="news-brief-savings">${t('newsBriefSavings', { credits: state.credits })}</div>`
      : '';

    const prevIncident = state?.story?.lastIncident;
    const attackClip = (prevIncident && prevIncident.day === (paper.day - 1))
      ? buildAttackClipping(prevIncident, getLang())
      : null;
    const attackClipHtml = attackClip ? `
      <article class="news-attack-clipping">
        <div class="clipping-head">
          <span class="clipping-badge">${attackClip.badge}</span>
          <span class="clipping-meta">${attackClip.meta}</span>
        </div>
        <div class="clipping-headline">${attackClip.headline}</div>
        <p class="clipping-body">${attackClip.body}</p>
      </article>
    ` : '';

    body.innerHTML = `
      <div class="day-transition-banner">
        <div class="day-transition-top">${t('newsDayAdvance')} • ${paper.postingName || ''}</div>
        <div class="day-flip-row">
          ${dayAdvanceHtml}
          <span class="day-flip-date">${paper.dateStr}</span>
        </div>
      </div>

      <div class="news-sheet">
        <div class="news-top-strip">
          <span>${issueNo}</span>
          <span>${weatherMap[mood] || weatherMap.normal}</span>
          <span>${t('newsPrice')}</span>
        </div>

        <div class="news-masthead">
          <div class="news-meta">${paper.edition}</div>
          <h2 class="news-paper-name">${paper.paperName || t('newsPaperTitle')}</h2>
        </div>

        <div class="news-headline">${paper.headline}</div>
        <div class="news-subhead">${paper.subhead}</div>

        <div class="news-columns">
          <div class="news-col-main">
            <figure class="news-engraving-box">
              ${this._getNewspaperArtwork(mood)}
              <figcaption>${captionMap[mood] || captionMap.normal}</figcaption>
            </figure>
            <p class="news-text news-lead-dropcap">${paper.body}</p>
          </div>

          <aside class="news-col-side">
            <div class="news-side-title">${t('newsBriefsTitle')}</div>
            <ul class="news-brief-list">
              ${briefs.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            ${savingsHtml}
          </aside>
        </div>

        ${attackClipHtml}

        <div class="news-actions">
          <button id="btn-open-booth" class="btn-primary news-start-btn" type="button">${t('btnOpenBoothDay', { day: paper.day })}</button>
        </div>
      </div>
    `;

    modal.classList.remove('closing');
    modal.classList.add('open', 'morning-curtain');
    audio.paperRustle();
    body.querySelector('#btn-open-booth').onclick = () => {
      audio.buttonClick();
      modal.classList.add('closing');
      setTimeout(() => {
        modal.classList.remove('open', 'closing', 'morning-curtain');
        onStartShift();
      }, 240);
    };
  }

  showEndingModal(ending, nextDay, statsText, onContinueEndless, onMenu) {
    const modal = document.getElementById('ending-modal');
    const body = document.getElementById('ending-body');
    if (!modal || !body) return;

    const postingLabel = ending.postingName || getPostingForDay(nextDay).shortName;
    body.innerHTML = `
      <div class="news-masthead">
        <div class="news-meta">${ending.badge}</div>
        <h2 class="news-paper-name">${ending.paperName || t('newsPaperTitle')}</h2>
      </div>
      <div class="news-headline">${ending.headline}</div>
      <p class="news-text">${ending.body}</p>
      <p class="gameover-stats">${statsText}</p>
      <div class="ending-actions">
        <button id="btn-ending-endless" class="btn-primary" type="button">${t('endingContinueEndless', { day: nextDay, posting: postingLabel })}</button>
        <button id="btn-ending-menu" class="btn-chip" type="button">${t('endingBackMenu')}</button>
      </div>
    `;

    modal.classList.add('open');
    audio.dayEndBell();
    body.querySelector('#btn-ending-endless').onclick = () => {
      audio.buttonClick();
      modal.classList.remove('open');
      onContinueEndless();
    };
    body.querySelector('#btn-ending-menu').onclick = () => {
      audio.buttonClick();
      modal.classList.remove('open');
      onMenu();
    };
  }
}
