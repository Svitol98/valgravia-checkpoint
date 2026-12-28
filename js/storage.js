// LocalStorage persistence for campaign saves, endless high scores, and settings

const KEY_SETTINGS = 'valgravia_settings_v1';
const KEY_CAMPAIGN = 'valgravia_campaign_v1';
const KEY_RECORDS = 'valgravia_records_v1';
const KEY_MEDALS = 'valgravia_medals_v1';

const DEFAULT_SETTINGS = {
  lang: 'it',
  muted: false,
  crt: true,
  ambience: false,
  music: false
};

const DEFAULT_RECORDS = {
  campaignBestDays: 0,
  campaignBestProcessed: 0,
  endlessBestScore: 0,
  endlessBestStreak: 0
};

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEY_SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(KEY_SETTINGS, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}

export function loadCampaign() {
  try {
    const raw = localStorage.getItem(KEY_CAMPAIGN);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveCampaign(state) {
  try {
    localStorage.setItem(KEY_CAMPAIGN, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function clearCampaign() {
  try {
    localStorage.removeItem(KEY_CAMPAIGN);
  } catch {
    // ignore
  }
}

export function loadRecords() {
  try {
    const raw = localStorage.getItem(KEY_RECORDS);
    if (!raw) return { ...DEFAULT_RECORDS };
    return { ...DEFAULT_RECORDS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_RECORDS };
  }
}

export function updateRecords(patch) {
  const cur = loadRecords();
  const next = {
    campaignBestDays: Math.max(cur.campaignBestDays, patch.campaignBestDays || 0),
    campaignBestProcessed: Math.max(cur.campaignBestProcessed, patch.campaignBestProcessed || 0),
    endlessBestScore: Math.max(cur.endlessBestScore, patch.endlessBestScore || 0),
    endlessBestStreak: Math.max(cur.endlessBestStreak, patch.endlessBestStreak || 0)
  };
  try {
    localStorage.setItem(KEY_RECORDS, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}

export function loadMedals() {
  try {
    const raw = localStorage.getItem(KEY_MEDALS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function unlockMedals(medalIds, day = 1) {
  if (!Array.isArray(medalIds) || medalIds.length === 0) return [];
  const cur = loadMedals();
  const newlyUnlocked = [];
  const todayIso = new Date().toISOString().slice(0, 10);
  medalIds.forEach((id) => {
    if (id && !cur[id]) {
      cur[id] = { day, date: todayIso };
      newlyUnlocked.push(id);
    }
  });
  if (newlyUnlocked.length > 0) {
    try {
      localStorage.setItem(KEY_MEDALS, JSON.stringify(cur));
    } catch {
      // ignore
    }
  }
  return newlyUnlocked;
}

export function exportFullSavePayload() {
  return {
    app: 'valgravia-checkpoint',
    v: 1,
    exportedAt: new Date().toISOString(),
    campaign: loadCampaign(),
    records: loadRecords(),
    medals: loadMedals(),
    settings: loadSettings()
  };
}

export function exportFullSaveCode() {
  const json = JSON.stringify(exportFullSavePayload());
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return `VLG1:${btoa(bin)}`;
}

export function importFullSaveCode(input) {
  if (typeof input !== 'string') throw new Error('EMPTY');
  const trimmed = input.trim();
  if (!trimmed) throw new Error('EMPTY');
  let payload;
  if (trimmed.startsWith('{')) {
    payload = JSON.parse(trimmed);
  } else {
    const b64 = trimmed.startsWith('VLG1:') ? trimmed.slice(5).trim() : trimmed;
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    payload = JSON.parse(new TextDecoder().decode(bytes));
  }
  if (!payload || payload.app !== 'valgravia-checkpoint') {
    throw new Error('INVALID_APP');
  }
  if (payload.campaign && typeof payload.campaign === 'object') {
    saveCampaign(payload.campaign);
  } else if (payload.campaign === null) {
    clearCampaign();
  }
  if (payload.records && typeof payload.records === 'object') {
    localStorage.setItem(KEY_RECORDS, JSON.stringify({ ...DEFAULT_RECORDS, ...payload.records }));
  }
  if (payload.medals && typeof payload.medals === 'object') {
    const merged = { ...loadMedals(), ...payload.medals };
    localStorage.setItem(KEY_MEDALS, JSON.stringify(merged));
  }
  if (payload.settings && typeof payload.settings === 'object') {
    saveSettings({ ...DEFAULT_SETTINGS, ...payload.settings });
  }
  return payload;
}
