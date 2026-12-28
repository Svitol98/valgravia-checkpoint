// LocalStorage persistence for campaign saves, endless high scores, and settings

const KEY_SETTINGS = 'valgravia_settings_v1';
const KEY_CAMPAIGN = 'valgravia_campaign_v1';
const KEY_RECORDS = 'valgravia_records_v1';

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
