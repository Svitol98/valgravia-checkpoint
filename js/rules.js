// Progressive infinite rulebook generator for Day 1 -> Day ∞

import { NATIONS, HOME_NATION_ID, VACCINES, getDateForDay } from './lore.js';
import { createRandomFace } from './portrait.js';

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pickFrom(arr, rng) {
  return arr[Math.floor(rng() * arr.length)];
}

function pickUnique(arr, count, rng) {
  const copy = [...arr];
  const out = [];
  while (out.length < count && copy.length > 0) {
    const idx = Math.floor(rng() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

function generateWantedFugitive(rng, index) {
  const nation = pickFrom(NATIONS, rng);
  const sex = rng() < 0.65 ? 'M' : 'F';
  const firstPool = sex === 'M' ? nation.firstNamesM : nation.firstNamesF;
  const firstName = pickFrom(firstPool, rng);
  const lastName = pickFrom(nation.lastNames, rng);
  const age = 24 + Math.floor(rng() * 38);
  const face = createRandomFace(sex, rng, { age });
  const crimes = [
    { it: 'Sabotaggio industriale', en: 'Industrial sabotage' },
    { it: 'Spionaggio estero', en: 'Foreign espionage' },
    { it: 'Contrabbando d\'armi', en: 'Arms smuggling' },
    { it: 'Falsificazione di Stato', en: 'State forgery' },
    { it: 'Evasione da detenzione', en: 'Prison break' }
  ];
  return {
    id: `WANTED-${index}-${Math.floor(rng() * 9999)}`,
    name: `${lastName}, ${firstName}`,
    firstName,
    lastName,
    sex,
    age,
    nationId: nation.id,
    face,
    crime: pickFrom(crimes, rng),
    caught: false
  };
}

/**
 * Generates the active Ministry Rules for a given shift day (or Endless tier).
 * Scales infinitely while keeping every day crisp, learnable, and exciting.
 */
export function buildDayRules(day, runSeed = 1982) {
  const rng = seededRand(runSeed * 31 + day * 7919);
  const foreignNations = NATIONS.filter((n) => n.id !== HOME_NATION_ID);
  const todayDate = getDateForDay(day);

  const rules = {
    day,
    todayDate,
    requirePassport: true,
    requireEntryPermit: day >= 2,
    bannedNations: [],
    wanted: [],
    requireIdCardForCitizens: day >= 4,
    requireIdCardForAll: day >= 7 && day % 2 === 1,
    outbreakNations: [],
    requiredVaccine: null,
    requireWorkPass: day >= 5,
    banWorkToday: day >= 8 && day % 4 === 0,
    bannedPurposes: [],
    maxStayIdx: null, // null = no cap, or index into DURATIONS (1=14 DAYS, 2=1 MONTH, 3=3 MONTHS)
    citizensOnlyToday: false,
    strictSealCheck: day >= 6,
    allowDiplomatic: day >= 6,
    allowFingerprints: day >= 4,
    highContrabandAlert: day >= 4,
    // Discrepancy probability scales gently so early shifts feel fair and late shifts tense
    discrepancyRate: Math.min(0.68, 0.36 + (day - 1) * 0.035),
    shiftDurationSec: 225, // 3m 45s per shift in survival mode (relaxed, deliberate pace)
    rewardPerCorrect: 5 + Math.min(5, Math.floor((day - 1) / 3)),
    detainBonus: 15 + Math.min(15, Math.floor((day - 1) / 2) * 5)
  };

  // Day 3+: Banned nations (1 on days 3-6, 1-2 on days 7-11, up to 3 on days 12+)
  // Day 10+: Occasional total foreign embargo ("Valgravia Citizens Only")
  const storyForeignDays = new Set([3, 6, 8, 12, 16, 20, 24, 28, 35, 39, 46, 50]);
  if (day >= 10 && !storyForeignDays.has(day) && rng() < 0.14) {
    rules.citizensOnlyToday = true;
    rules.bannedNations = [];
  } else if (day >= 3) {
    const banCount = day >= 12 && rng() < 0.28 ? 3 : (day >= 7 && rng() < 0.52 ? 2 : 1);
    const banPool = day === 35 ? foreignNations.filter((n) => n.id !== 'OSTRAVA') : foreignNations;
    rules.bannedNations = pickUnique(banPool, banCount, rng).map((n) => n.id);
  }

  // Day 5+: Additional purpose restrictions (STOP IMMIGRATION or STOP TRANSIT on rotating days)
  if (rules.banWorkToday) {
    rules.bannedPurposes.push('WORK');
  } else if (day >= 5 && !rules.citizensOnlyToday && rng() < 0.42) {
    const extraPurpose = day >= 7 && rng() < 0.5 ? 'TRANSIT' : 'IMMIGRATE';
    rules.bannedPurposes.push(extraPurpose);
  }

  // Day 6+: Maximum allowed stay duration cap on Entry Permits (14 DAYS, 1 MONTH, or 3 MONTHS)
  if (day >= 6 && !rules.citizensOnlyToday && rng() < 0.48) {
    rules.maxStayIdx = pickFrom([1, 2, 3], rng);
  }

  // Day 3+: Wanted fugitives
  if (day >= 3) {
    const wantedCount = day >= 8 ? 3 : day >= 5 ? 2 : 1;
    for (let i = 0; i < wantedCount; i++) {
      rules.wanted.push(generateWantedFugitive(rng, i + 1));
    }
  }

  // Day 5+: Outbreak vaccine requirement (choose nations not banned today)
  if (day >= 5) {
    const eligible = foreignNations.filter((n) => !rules.bannedNations.includes(n.id));
    const outbreakCount = day >= 9 ? 2 : 1;
    rules.outbreakNations = pickUnique(eligible, outbreakCount, rng).map((n) => n.id);
    rules.requiredVaccine = pickFrom(VACCINES, rng);
  }

  return rules;
}
