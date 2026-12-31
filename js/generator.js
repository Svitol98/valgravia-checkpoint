// Infinite procedural traveler, document, and discrepancy generator

import {
  NATIONS,
  HOME_NATION_ID,
  FAKE_NATION,
  FAKE_CITIES,
  PURPOSES,
  DURATIONS_IT,
  DURATIONS_EN,
  VACCINES,
  EMPLOYERS,
  WORK_FIELDS_IT,
  WORK_FIELDS_EN,
  OFFICIAL_SEALS,
  FORGED_SEALS,
  getNationById,
  formatDate,
  addDays
} from './lore.js';
import { createRandomFace, createImposterFace } from './portrait.js';

let travelerSeq = 1;

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function makePassportNumber(nationCode) {
  const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
  const rChar = () => letters[Math.floor(Math.random() * letters.length)];
  const rDigit = () => String(Math.floor(Math.random() * 10));
  return `${nationCode.slice(0, 2)}${rDigit()}${rChar()}-${rDigit()}${rDigit()}${rChar()}${rDigit()}`;
}

function mutatePassportNumber(num) {
  const idx = num.length - 1;
  const ch = num[idx];
  const repl = ch === '7' ? '3' : '7';
  return num.slice(0, idx) + repl;
}

function makeDob(todayDate, fixedAge = null) {
  const age = typeof fixedAge === 'number' ? fixedAge : randInt(19, 67);
  const year = todayDate.getUTCFullYear() - age;
  const month = randInt(1, 12);
  const day = randInt(1, 28);
  return { dob: `${String(day).padStart(2, '0')}.${String(month).padStart(2, '0')}.${year}`, age };
}

const MILO_FRIEND_CHATS = {
  it: [
    [
      'Ehi, amico mio! Tutto in regola stavolta, giuro sul Valkistan! Passavo solo a salutarti e a comprare del pane caldo a Krasnograd.',
      'Milo! Devo ammettere che vedere un tuo passaporto vero ancora mi stupisce. Come va il tuo pub?',
      'Alla grande, ispettore! Ti tengo sempre una zuppa calda pagata se mai passi da me. A presto!'
    ],
    [
      'Buongiorno ispettore Novak! Guarda che documenti perfetti: nemmeno un pastello a cera stavolta!',
      'Bravo Milo, finalmente hai imparato le regole del Ministero. Sei quasi un cittadino modello.',
      'Non esageriamo, ispettore, o mi toccherà pagare le tasse due volte! Stammi bene!'
    ],
    [
      'Ciao amico! Che freddo fa oggi al cancello, vero? Ho portato un po\' di allegria in mezzo a tutte queste facce lunghe.',
      'In effetti la fila oggi era piuttosto cupa, Milo. I tuoi fogli sembrano impeccabili.',
      'Con un maestro severo come te ho imparato in fretta! Un saluto a tua moglie Anna e al piccolo Lukas!'
    ],
    [
      'Rieccomi, ispettore! Niente spezie nascoste, niente foto di cugini: solo il buon vecchio Milo in visita!',
      'Meno male, Milo, altrimenti le guardie avrebbero dovuto farti un altro giro in cella.',
      'Ahaha, meglio il caffè del bar che la cella di Valgravia! Ci vediamo tra qualche giorno!'
    ],
    [
      'Gloria a Valgravia... e gloria anche al Valkistan! Ecco i miei documenti veri, freschi di timbro.',
      'Sei incorreggibile, Milo. Controllo comunque la data, non mi fido mai al cento per cento.',
      'Fai benissimo, è per questo che sei il miglior ispettore della frontiera! Buona giornata!'
    ],
    [
      'Ehi Novak! Ho fatto il bravo per tutta la settimana: niente contrabbando, solo affari puliti.',
      'Mi fa piacere sentirlo, Milo. La carta è in ordine e la bilancia non segna sorprese.',
      'Visto? Sono un uomo nuovo! Tieni duro allo Sportello 4, amico!'
    ],
    [
      'Salve ispettore! Passavo in città a trovare mia sorella e mi sono detto: devo salutare il mio doganiere preferito!',
      'Sempre bello vederti quando hai i documenti giusti, Milo. Ti risparmio pure lo Scanner X.',
      'Che onore! Salutami la famiglia, ispettore. A presto!'
    ],
    [
      'Buongiorno, amico mio! Sai che al mio paese ora mi chiamano "Milo il Regolare"? Tutto merito tuo!',
      'Se continui così il Ministero finirà per darti una medaglia, Milo.',
      'Preferisco un bel timbro verde e una stretta di mano! Ci rivediamo presto, Novak!'
    ]
  ],
  en: [
    [
      'Hey there, my friend! Everything legit this time, I swear on Valkistan! Just stopping by to say hello and grab warm bread in Krasnograd.',
      'Milo! Still amazes me seeing a real passport in your hand. How\'s your pub doing?',
      'Thriving, inspector! There\'s always a free bowl of hot soup waiting for you. See you around!'
    ],
    [
      'Good morning, Inspector Novak! Look at these spotless papers—not a single crayon mark!',
      'Well done, Milo, you finally learned the Ministry\'s rules. Practically a model traveler.',
      'Let\'s not go crazy, inspector, or they\'ll tax me twice! Take care!'
    ],
    [
      'Hello friend! Freezing out by the gate today, eh? Thought I\'d bring a smile to this gloomy line.',
      'The queue has been pretty grim today, Milo. Your papers look completely in order.',
      'With a strict teacher like you, I learned fast! Say hi to Anna and little Lukas for me!'
    ],
    [
      'I\'m back, inspector! No hidden spices, no cousin\'s photo—just good old Milo visiting legally!',
      'Good thing too, Milo, otherwise the guards would be giving you another tour of the cell.',
      'Haha, I prefer cafe coffee over Valgravia\'s holding cell! Catch you in a few days!'
    ],
    [
      'Glory to Valgravia... and glory to Valkistan too! Here are my genuine, freshly stamped papers.',
      'You\'re incorrigible, Milo. I\'m still checking the date—never trust you a hundred percent.',
      'Spoken like the finest inspector on the border! Have a great shift!'
    ],
    [
      'Hey Novak! Behaved myself all week: zero smuggling, strictly honest business.',
      'Glad to hear it, Milo. Papers check out and the scale shows no surprises.',
      'See? A brand-new man! Hang tough in Booth 4, my friend!'
    ],
    [
      'Morning inspector! Visiting my sister in town and figured I\'d say hello to my favorite border officer!',
      'Always good seeing you when your papers are legit, Milo. I\'ll even spare you the X-Ray.',
      'What an honor! Best wishes to your family, inspector. See you soon!'
    ],
    [
      'Good morning, my friend! Back home they call me "Lawful Milo" now—all thanks to you!',
      'Keep this up and the Ministry might pin a medal on you, Milo.',
      'I\'ll settle for a crisp green stamp and a handshake! See you soon, Novak!'
    ]
  ]
};
let miloChatCursor = 0;

function makeMiloTraveler(rules, stage = 0) {
  const today = rules.todayDate;
  const miloStage = Math.max(0, Math.min(5, stage));
  const isFriendMode = miloStage >= 5;
  const face = {
    sex: 'M',
    skinIdx: 1,
    faceShape: 3,
    hairStyle: 6,
    hairColor: '#5e4028',
    eyeStyle: 2,
    browStyle: 1,
    noseStyle: 2,
    mouthStyle: 2,
    facialHair: 2,
    glasses: 0,
    hat: 2,
    hatColor: '#45382c',
    coatColor: '#5c4632',
    scar: 0,
    wrinkles: true,
    lipstick: false
  };

  // Stage 0: Classic hand-drawn crayon passport from imaginary "Valkistan"!
  if (miloStage === 0) {
    return {
      seqId: travelerSeq++,
      isMilo: true,
      miloStage: 0,
      isWanted: false,
      wantedRef: null,
      isPlea: false,
      hasBribe: false,
      bribeAmount: 0,
      bribeOffered: false,
      bribeAccepted: false,
      voicePitch: 215,
      trueSex: 'M',
      trueFace: face,
      trueHeight: 168,
      trueWeight: 82,
      hasContraband: false,
      contrabandType: null,
      benignItem: 'keys',
      pocketDocs: [],
      scanned: false,
      interrogated: false,
      purpose: 'VISIT',
      nationId: FAKE_NATION.id,
      documents: [
        {
          type: 'passport',
          isFakeHandDrawn: true,
          nationId: FAKE_NATION.id,
          nationName: FAKE_NATION.name,
          name: 'Balkanov, Milo',
          dob: '14.03.1939',
          sex: 'M',
          issuingCity: 'Valkigrad',
          expiryDate: addDays(today, 400),
          expiryStr: formatDate(addDays(today, 400)),
          passportNo: 'BEST-0001',
          photoFace: face,
          stamp: null
        }
      ],
      discrepancies: [
        {
          type: 'fake_nation',
          reasonKey: 'disc_fake_nation',
          expectedAction: 'DETAIN_OR_DENY'
        }
      ],
      requiredAction: 'DETAIN_OR_DENY'
    };
  }

  // Stages 1..5+: Milo ALWAYS holds a real Ostrava passport (Brno-Nord, fixed number OS8M-1939)!
  const nation = getNationById('OSTRAVA');
  const passportNo = 'OS8M-1939';
  const passportExpiry = addDays(today, 320);

  const passport = {
    type: 'passport',
    isFakeHandDrawn: false,
    nationId: nation.id,
    nationName: nation.name,
    name: 'Balkanov, Milo',
    dob: '14.03.1939',
    sex: 'M',
    issuingCity: nation.cities[0],
    expiryDate: passportExpiry,
    expiryStr: formatDate(passportExpiry),
    passportNo,
    photoFace: face,
    stamp: null
  };

  const documents = [passport];
  const discrepancies = [];
  let hasContraband = false;
  let contrabandType = null;
  let displayWeight = 82;

  // Add Entry Permit unless Stage 1 (forgot Entry Permit!)
  if (rules.requireEntryPermit && miloStage !== 1) {
    const enterBy = addDays(today, 30);
    documents.push({
      type: 'entry_permit',
      name: 'Balkanov, Milo',
      passportNo,
      purpose: 'VISIT',
      durationIdx: 0, // 3 DAYS — always complies with any maxStayIdx cap!
      enterByDate: enterBy,
      enterByStr: formatDate(enterBy),
      seal: OFFICIAL_SEALS[0]
    });
  }

  // Add ID Card when required by day rules OR on Stage 3 (so weight anomaly vs scale is clearly visible!)
  if (rules.requireIdCardForAll || miloStage === 3) {
    documents.push({
      type: 'id_card',
      name: 'Balkanov, Milo',
      dob: '14.03.1939',
      sex: 'M',
      district: nation.cities[0],
      height: 168,
      weight: 82
    });
  }

  // Add Vaccine Certificate if Milo's nation is under outbreak today
  if ((rules.outbreakNations || []).includes(nation.id) && rules.requiredVaccine) {
    const otherVax = VACCINES.find((v) => v !== rules.requiredVaccine) || 'TYPHUS-9';
    documents.push({
      type: 'vaccine_cert',
      name: 'Balkanov, Milo',
      passportNo,
      vaccines: [rules.requiredVaccine, otherVax],
      seal: OFFICIAL_SEALS[0]
    });
  }

  if (miloStage === 1) {
    if (rules.requireEntryPermit) {
      discrepancies.push({ type: 'missing_entry_permit', reasonKey: 'disc_missing_entry_permit', expectedAction: 'DENY' });
    } else {
      const exp = addDays(today, -120);
      passport.expiryDate = exp;
      passport.expiryStr = formatDate(exp);
      discrepancies.push({ type: 'expired_passport', reasonKey: 'disc_expired_passport', expectedAction: 'DENY' });
    }
  } else if (miloStage === 2) {
    // Glued his cousin's photo into his real passport!
    passport.photoFace = createImposterFace(face);
    discrepancies.push({ type: 'photo_mismatch', reasonKey: 'disc_photo_mismatch', expectedAction: 'DETAIN_OR_DENY' });
  } else if (miloStage === 3) {
    // Spotless papers... except +14 kg of "Valkistan spices" hidden under his coat!
    hasContraband = true;
    contrabandType = 'drugs';
    displayWeight = 96;
    discrepancies.push({ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' });
  }
  // Stage 4 & 5+: ZERO discrepancies! Milo finally did everything 100% by the book!
  const chatIdx = miloChatCursor++;
  const miloFriendChat = isFriendMode ? {
    it: MILO_FRIEND_CHATS.it[chatIdx % MILO_FRIEND_CHATS.it.length],
    en: MILO_FRIEND_CHATS.en[chatIdx % MILO_FRIEND_CHATS.en.length]
  } : null;

  return {
    seqId: travelerSeq++,
    isMilo: true,
    miloStage,
    miloFriendChat,
    storyTag: isFriendMode ? 'AMICO • MILO BALKANOV' : null,
    isWanted: false,
    wantedRef: null,
    isPlea: false,
    hasBribe: miloStage === 3,
    bribeAmount: miloStage === 3 ? 15 : 0,
    bribeOffered: false,
    bribeAccepted: false,
    voicePitch: 215,
    trueSex: 'M',
    trueFace: face,
    trueHeight: 168,
    trueWeight: displayWeight,
    hasContraband,
    contrabandType,
    benignItem: 'watch',
    pocketDocs: [],
    scanned: false,
    interrogated: false,
    purpose: 'VISIT',
    nationId: nation.id,
    documents,
    discrepancies,
    requiredAction: computeRequiredAction(discrepancies)
  };
}

/**
 * Generates an infinite stream of unique procedural travelers tailored to the active day rules.
 */
export function generateTraveler(rules, options = {}) {
  const today = rules.todayDate;

  // Periodic comedic/friendly visits from Milo Balkanov (skip if Ostrava is under embargo or total foreign embargo!)
  const miloStage = options.miloStage || 0;
  const ostravaBanned = (rules.bannedNations || []).includes('OSTRAVA');
  if (rules.day >= 2 && !rules.citizensOnlyToday && !(miloStage >= 1 && ostravaBanned) && !options.noSpecial && options.allowMilo && Math.random() < 0.14) {
    return makeMiloTraveler(rules, miloStage);
  }

  // Balanced Papers, Please pacing: even on Day 42+ with heavy embargoes & stay caps,
  // guarantee a healthy ~42-48% valid-traveler ratio instead of multiplicative 95% rejections!
  const targetValidRate = Math.max(0.42, 0.58 - (rules.day - 1) * 0.012);
  const wantValid = !!options.forceValid || Math.random() < targetValidRate;

  // Check if an uncaught wanted fugitive who hasn't appeared yet today should appear (only on invalid rolls)
  const uncaughtWanted = (rules.wanted || []).filter((w) => !w.caught && !w.appeared && !w.storyOnly);
  const spawnWanted = !wantValid && uncaughtWanted.length > 0 && Math.random() < 0.24;

  let wantedRef = null;
  let nation;
  let sex;
  let firstName;
  let lastName;
  let fullName;
  let trueFace;
  let forceDiplomatForValid = false;
  let travelerAge = randInt(19, 67);

  if (spawnWanted) {
    wantedRef = pick(uncaughtWanted);
    wantedRef.appeared = true;
    nation = getNationById(wantedRef.nationId);
    sex = wantedRef.sex;
    firstName = wantedRef.firstName;
    lastName = wantedRef.lastName;
    fullName = wantedRef.name;
    trueFace = wantedRef.face;
    if (typeof wantedRef.age === 'number') travelerAge = wantedRef.age;
    else if (typeof wantedRef.face?.age === 'number') travelerAge = wantedRef.face.age;
  } else if (wantValid) {
    const allowedForeign = NATIONS.filter(
      (n) => n.id !== HOME_NATION_ID && !(rules.bannedNations || []).includes(n.id)
    );
    if (rules.citizensOnlyToday) {
      if (rules.allowDiplomatic && Math.random() < 0.22 && allowedForeign.length > 0) {
        nation = pick(allowedForeign);
        forceDiplomatForValid = true;
      } else {
        nation = getNationById(HOME_NATION_ID);
      }
    } else {
      const isCitizen = allowedForeign.length === 0 || Math.random() < 0.38;
      nation = isCitizen ? getNationById(HOME_NATION_ID) : pick(allowedForeign);
    }
    sex = Math.random() < 0.52 ? 'M' : 'F';
    firstName = pick(sex === 'M' ? nation.firstNamesM : nation.firstNamesF);
    lastName = pick(nation.lastNames);
    fullName = `${lastName}, ${firstName}`;
    trueFace = createRandomFace(sex, Math.random, { age: travelerAge });
  } else {
    // 26% Valgravia citizen, 74% foreign
    const isCitizen = Math.random() < 0.26;
    if (isCitizen) {
      nation = getNationById(HOME_NATION_ID);
    } else {
      const foreign = NATIONS.filter((n) => n.id !== HOME_NATION_ID);
      nation = pick(foreign);
    }
    sex = Math.random() < 0.52 ? 'M' : 'F';
    firstName = pick(sex === 'M' ? nation.firstNamesM : nation.firstNamesF);
    lastName = pick(nation.lastNames);
    fullName = `${lastName}, ${firstName}`;
    trueFace = createRandomFace(sex, Math.random, { age: travelerAge });
  }

  const isForeign = nation.id !== HOME_NATION_ID;
  let purpose;
  if (!isForeign) {
    purpose = 'IMMIGRATE';
  } else if (wantValid) {
    const disallowed = new Set(rules.bannedPurposes || []);
    if (rules.banWorkToday) disallowed.add('WORK');
    const validPurposes = PURPOSES.filter((p) => !disallowed.has(p));
    purpose = pick(validPurposes.length > 0 ? validPurposes : ['VISIT']);
  } else {
    purpose = pick(PURPOSES);
  }

  let durationIdx;
  if (wantValid && typeof rules.maxStayIdx === 'number') {
    durationIdx = randInt(0, Math.max(0, rules.maxStayIdx));
  } else {
    durationIdx = randInt(0, DURATIONS_EN.length - 1);
  }
  const passportNo = makePassportNumber(nation.code);
  const { dob } = makeDob(today, travelerAge);
  const trueHeight = sex === 'M' ? randInt(164, 193) : randInt(154, 181);
  const trueWeight = sex === 'M' ? randInt(62, 98) : randInt(49, 79);

  // Build baseline VALID documents
  const passportExpiry = addDays(today, randInt(15, 720));
  const passport = {
    type: 'passport',
    isFakeHandDrawn: false,
    nationId: nation.id,
    nationName: nation.name,
    name: fullName,
    dob,
    sex,
    issuingCity: pick(nation.cities),
    expiryDate: passportExpiry,
    expiryStr: formatDate(passportExpiry),
    passportNo,
    photoFace: trueFace,
    stamp: null
  };

  const documents = [passport];

  let entryPermit = null;
  let diplomaticPass = null;
  const isDiplomat =
    forceDiplomatForValid ||
    (isForeign &&
      !spawnWanted &&
      rules.allowDiplomatic &&
      purpose !== 'WORK' &&
      Math.random() < 0.11);

  if (isDiplomat) {
    diplomaticPass = {
      type: 'diplomatic_pass',
      nationId: nation.id,
      nationName: nation.name,
      name: fullName,
      passportNo,
      seal: pick(OFFICIAL_SEALS)
    };
    documents.push(diplomaticPass);
  } else if (isForeign && rules.requireEntryPermit) {
    const enterBy = addDays(today, randInt(3, 60));
    entryPermit = {
      type: 'entry_permit',
      name: fullName,
      passportNo,
      purpose,
      durationIdx,
      enterByDate: enterBy,
      enterByStr: formatDate(enterBy),
      seal: pick(OFFICIAL_SEALS)
    };
    documents.push(entryPermit);
  }

  const needsIdCard =
    rules.requireIdCardForAll || (!isForeign && rules.requireIdCardForCitizens);
  let idCard = null;
  if (needsIdCard) {
    idCard = {
      type: 'id_card',
      name: fullName,
      dob,
      sex,
      district: isForeign ? nation.cities[0] : pick(getNationById(HOME_NATION_ID).districts),
      height: trueHeight,
      weight: trueWeight
    };
    documents.push(idCard);
  }

  const needsVaccine =
    rules.outbreakNations.includes(nation.id) && !!rules.requiredVaccine;
  let vaccineCert = null;
  if (needsVaccine) {
    const otherVax = VACCINES.filter((v) => v !== rules.requiredVaccine);
    const list = [rules.requiredVaccine, pick(otherVax)];
    vaccineCert = {
      type: 'vaccine_cert',
      name: fullName,
      passportNo,
      vaccines: list,
      seal: pick(OFFICIAL_SEALS)
    };
    documents.push(vaccineCert);
  }

  const needsWorkPass = isForeign && rules.requireWorkPass && purpose === 'WORK';
  let workPass = null;
  if (needsWorkPass) {
    const validUntil = addDays(today, randInt(30, 360));
    const fieldIdx = randInt(0, WORK_FIELDS_EN.length - 1);
    workPass = {
      type: 'work_pass',
      name: fullName,
      employer: pick(EMPLOYERS),
      fieldIt: WORK_FIELDS_IT[fieldIdx],
      fieldEn: WORK_FIELDS_EN[fieldIdx],
      validUntilDate: validUntil,
      validUntilStr: formatDate(validUntil)
    };
    documents.push(workPass);
  }

  const discrepancies = [];
  let hasContraband = false;
  let contrabandType = null;
  const benignItem = Math.random() < 0.45 ? pick(['watch', 'buckle', 'keys']) : null;
  const pocketDocs = [];
  let actualDisplayWeight = trueWeight;

  // Automatic rule violations already triggered by nation/wanted/work-ban
  if (spawnWanted) {
    // Wanted fugitive sometimes tries using a fake alias on passport!
    if (Math.random() < 0.45) {
      const aliasFirst = pick(sex === 'M' ? nation.firstNamesM : nation.firstNamesF);
      const aliasLast = pick(nation.lastNames);
      const alias = `${aliasLast}, ${aliasFirst}`;
      passport.name = alias;
      if (entryPermit) entryPermit.name = alias;
      if (idCard) idCard.name = alias;
      if (vaccineCert) vaccineCert.name = alias;
      if (workPass) workPass.name = alias;
    }
    discrepancies.push({
      type: 'wanted_criminal',
      reasonKey: 'disc_wanted_criminal',
      expectedAction: 'DETAIN'
    });
  }

  if (!spawnWanted && rules.citizensOnlyToday && isForeign && !diplomaticPass) {
    discrepancies.push({
      type: 'citizens_only',
      reasonKey: 'disc_citizens_only',
      expectedAction: 'DENY'
    });
  }

  if (!spawnWanted && !rules.citizensOnlyToday && rules.bannedNations.includes(nation.id)) {
    discrepancies.push({
      type: 'banned_nation',
      reasonKey: 'disc_banned_nation',
      expectedAction: 'DENY'
    });
  }

  if (!spawnWanted && rules.banWorkToday && isForeign && purpose === 'WORK') {
    discrepancies.push({
      type: 'work_banned_today',
      reasonKey: 'disc_work_banned_today',
      expectedAction: 'DENY'
    });
  } else if (!spawnWanted && isForeign && !diplomaticPass && Array.isArray(rules.bannedPurposes) && rules.bannedPurposes.includes(purpose)) {
    discrepancies.push({
      type: 'purpose_banned',
      reasonKey: 'disc_purpose_banned',
      expectedAction: 'DENY'
    });
  }

  if (!spawnWanted && entryPermit && typeof rules.maxStayIdx === 'number' && entryPermit.durationIdx > rules.maxStayIdx) {
    discrepancies.push({
      type: 'stay_exceeded',
      reasonKey: 'disc_stay_exceeded',
      expectedAction: 'DENY'
    });
  }

  // If this traveler was rolled as INVALID and hasn't triggered a rule ban yet, inject one clear discrepancy!
  if (!wantValid && discrepancies.length === 0) {
    const pool = [
      'expired_passport',
      'invalid_city',
      'photo_mismatch',
      'sex_mismatch'
    ];
    if (diplomaticPass) {
      pool.push('forged_seal', 'forged_seal', 'permit_name_mismatch', 'permit_id_mismatch');
    }
    if (entryPermit) {
      pool.push('missing_entry_permit', 'expired_permit', 'permit_id_mismatch', 'permit_name_mismatch');
      if (rules.strictSealCheck) pool.push('forged_seal');
    }
    if (idCard) {
      pool.push('missing_id_card', 'height_mismatch');
      if (rules.highContrabandAlert) {
        pool.push('contraband', 'contraband');
      } else {
        pool.push('weight_mismatch');
      }
    }
    if (vaccineCert) {
      pool.push('missing_vaccine', 'wrong_vaccine');
      if (rules.strictSealCheck) pool.push('forged_seal');
    }
    if (workPass) {
      pool.push('missing_work_pass', 'expired_work_pass');
    }

    const chosen = pick(pool);
    switch (chosen) {
      case 'expired_passport': {
        const exp = addDays(today, -randInt(2, 160));
        passport.expiryDate = exp;
        passport.expiryStr = formatDate(exp);
        discrepancies.push({ type: chosen, reasonKey: 'disc_expired_passport', expectedAction: 'DENY' });
        break;
      }
      case 'invalid_city': {
        const otherNation = pick(NATIONS.filter((n) => n.id !== nation.id));
        passport.issuingCity = Math.random() < 0.5 ? pick(FAKE_CITIES) : pick(otherNation.cities);
        discrepancies.push({ type: chosen, reasonKey: 'disc_invalid_city', expectedAction: 'DENY' });
        break;
      }
      case 'photo_mismatch': {
        passport.photoFace = createImposterFace(trueFace);
        discrepancies.push({ type: chosen, reasonKey: 'disc_photo_mismatch', expectedAction: 'DENY' });
        break;
      }
      case 'sex_mismatch': {
        // Make sure face has clear visual sex cues while preserving age consistency
        trueFace = createRandomFace(sex, Math.random, { forceDistinctSex: true, age: travelerAge });
        passport.photoFace = trueFace;
        passport.sex = sex === 'M' ? 'F' : 'M';
        discrepancies.push({ type: chosen, reasonKey: 'disc_sex_mismatch', expectedAction: 'DENY' });
        break;
      }
      case 'missing_entry_permit': {
        const idx = documents.indexOf(entryPermit);
        if (idx >= 0) documents.splice(idx, 1);
        entryPermit = null;
        discrepancies.push({ type: chosen, reasonKey: 'disc_missing_entry_permit', expectedAction: 'DENY' });
        break;
      }
      case 'expired_permit': {
        const exp = addDays(today, -randInt(1, 45));
        entryPermit.enterByDate = exp;
        entryPermit.enterByStr = formatDate(exp);
        discrepancies.push({ type: chosen, reasonKey: 'disc_expired_permit', expectedAction: 'DENY' });
        break;
      }
      case 'permit_id_mismatch': {
        const target = entryPermit || diplomaticPass;
        if (target) {
          target.passportNo = mutatePassportNumber(passportNo);
          discrepancies.push({ type: chosen, reasonKey: 'disc_permit_id_mismatch', expectedAction: 'DENY' });
        }
        break;
      }
      case 'permit_name_mismatch': {
        const target = entryPermit || diplomaticPass;
        if (target) {
          const altFirst = pick(sex === 'M' ? nation.firstNamesM : nation.firstNamesF);
          const altLast = pick(nation.lastNames.filter((l) => l !== lastName));
          target.name = `${altLast}, ${altFirst}`;
          discrepancies.push({ type: chosen, reasonKey: 'disc_permit_name_mismatch', expectedAction: 'DENY' });
        }
        break;
      }
      case 'forged_seal': {
        const target = diplomaticPass || entryPermit || vaccineCert;
        if (target) {
          target.seal = pick(FORGED_SEALS);
          discrepancies.push({ type: chosen, reasonKey: 'disc_forged_seal', expectedAction: 'DENY' });
        }
        break;
      }
      case 'missing_id_card': {
        const idx = documents.indexOf(idCard);
        if (idx >= 0) documents.splice(idx, 1);
        idCard = null;
        discrepancies.push({ type: chosen, reasonKey: 'disc_missing_id_card', expectedAction: 'DENY' });
        break;
      }
      case 'height_mismatch': {
        idCard.height = trueHeight + (Math.random() < 0.5 ? 12 : -12);
        discrepancies.push({ type: chosen, reasonKey: 'disc_height_mismatch', expectedAction: 'DENY' });
        break;
      }
      case 'weight_mismatch': {
        idCard.weight = trueWeight - randInt(9, 14);
        discrepancies.push({ type: chosen, reasonKey: 'disc_weight_mismatch', expectedAction: 'DENY' });
        break;
      }
      case 'contraband': {
        hasContraband = true;
        contrabandType = pick(['pistol', 'drugs', 'knife', 'explosive', 'microfilm']);
        actualDisplayWeight = trueWeight + randInt(10, 17);
        // ID card shows trueWeight, Booth Scale shows actualDisplayWeight (+10..17 kg!)
        discrepancies.push({ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' });
        break;
      }
      case 'missing_vaccine': {
        const idx = documents.indexOf(vaccineCert);
        if (idx >= 0) documents.splice(idx, 1);
        vaccineCert = null;
        discrepancies.push({ type: chosen, reasonKey: 'disc_missing_vaccine', expectedAction: 'DENY' });
        break;
      }
      case 'wrong_vaccine': {
        const others = VACCINES.filter((v) => v !== rules.requiredVaccine);
        vaccineCert.vaccines = [others[0], others[1]];
        discrepancies.push({ type: chosen, reasonKey: 'disc_wrong_vaccine', expectedAction: 'DENY' });
        break;
      }
      case 'missing_work_pass': {
        const idx = documents.indexOf(workPass);
        if (idx >= 0) documents.splice(idx, 1);
        workPass = null;
        discrepancies.push({ type: chosen, reasonKey: 'disc_missing_work_pass', expectedAction: 'DENY' });
        break;
      }
      case 'expired_work_pass': {
        const exp = addDays(today, -randInt(2, 90));
        workPass.validUntilDate = exp;
        workPass.validUntilStr = formatDate(exp);
        discrepancies.push({ type: chosen, reasonKey: 'disc_expired_work_pass', expectedAction: 'DENY' });
        break;
      }
    }
  }

  // Realistic Papers, Please mechanic: ~24% of valid travelers with extra papers
  // accidentally forgot one document in their coat pocket until the inspector ASKS for it!
  if (discrepancies.length === 0 && documents.length > 1 && Math.random() < 0.24) {
    const forgettable = documents.filter((d) => d.type !== 'passport');
    const chosenDoc = pick(forgettable);
    const idx = documents.indexOf(chosenDoc);
    if (idx >= 0) {
      documents.splice(idx, 1);
      pocketDocs.push(chosenDoc);
      const missingMap = {
        entry_permit: { type: 'missing_entry_permit', reasonKey: 'disc_missing_entry_permit' },
        id_card: { type: 'missing_id_card', reasonKey: 'disc_missing_id_card' },
        vaccine_cert: { type: 'missing_vaccine', reasonKey: 'disc_missing_vaccine' },
        work_pass: { type: 'missing_work_pass', reasonKey: 'disc_missing_work_pass' }
      };
      const m = missingMap[chosenDoc.type];
      if (m) {
        discrepancies.push({ type: m.type, reasonKey: m.reasonKey, expectedAction: 'DENY' });
      }
    }
  }

  const requiredAction = computeRequiredAction(discrepancies);

  // Moral dilemma flavor: ~22% of invalid non-wanted travelers offer a bribe when interrogated, ~16% plead
  const hasBribe =
    !spawnWanted && discrepancies.length > 0 && Math.random() < 0.25;
  const isPlea =
    !spawnWanted && !hasBribe && discrepancies.length > 0 && Math.random() < 0.2;

  return {
    seqId: travelerSeq++,
    isMilo: false,
    isWanted: spawnWanted,
    wantedRef,
    isPlea,
    hasBribe,
    bribeAmount: hasBribe ? randInt(10, 20) : 0,
    bribeOffered: false,
    bribeAccepted: false,
    voicePitch: sex === 'M' ? randInt(125, 190) : randInt(230, 320),
    trueSex: sex,
    trueFace,
    trueHeight,
    trueWeight: actualDisplayWeight,
    hasContraband,
    contrabandType,
    benignItem,
    pocketDocs,
    scanned: false,
    interrogated: false,
    purpose,
    durationIt: DURATIONS_IT[durationIdx],
    durationEn: DURATIONS_EN[durationIdx],
    nationId: nation.id,
    documents,
    discrepancies,
    requiredAction
  };
}

/**
 * Recomputes requiredAction whenever a traveler hands over a forgotten pocket document.
 */
export function computeRequiredAction(discrepancies) {
  const DETAINABLE_FRAUD = new Set([
    'invalid_city',
    'fake_nation',
    'photo_mismatch',
    'sex_mismatch',
    'permit_id_mismatch',
    'permit_name_mismatch',
    'forged_seal',
    'weight_mismatch',
    'height_mismatch',
    'contraband'
  ]);

  if (discrepancies.some((d) => d.type === 'wanted_criminal')) return 'DETAIN';
  if (discrepancies.some((d) => DETAINABLE_FRAUD.has(d.type))) return 'DETAIN_OR_DENY';
  if (discrepancies.length > 0) return 'DENY';
  return 'APPROVE';
}

/**
 * Evaluates a pair of inspected targets (from Inspection Mode) against the traveler & rules.
 * Each target is { kind, docType, value, label, meta }
 */
export function evaluateInspectionPair(a, b, traveler, rules) {
  if (!a || !b || !traveler) return { status: 'unrelated' };
  const kinds = [a.kind, b.kind].sort().join('+');
  const getByKind = (k) => (a.kind === k ? a : b);

  // 1. Passport Expiry vs Today's Date
  if (kinds === 'date_today+passport_expiry') {
    const exp = getByKind('passport_expiry').meta.date;
    return exp < rules.todayDate
      ? { status: 'mismatch', reasonKey: 'disc_expired_passport', type: 'expired_passport' }
      : { status: 'match' };
  }

  // 2. Entry Permit EnterBy vs Today's Date
  if (kinds === 'date_today+permit_expiry') {
    const exp = getByKind('permit_expiry').meta.date;
    return exp < rules.todayDate
      ? { status: 'mismatch', reasonKey: 'disc_expired_permit', type: 'expired_permit' }
      : { status: 'match' };
  }

  // 3. Work Pass ValidUntil vs Today's Date
  if (kinds === 'date_today+work_expiry') {
    const exp = getByKind('work_expiry').meta.date;
    return exp < rules.todayDate
      ? { status: 'mismatch', reasonKey: 'disc_expired_work_pass', type: 'expired_work_pass' }
      : { status: 'match' };
  }

  // 4. Passport Photo vs Booth Face
  if (kinds === 'booth_face+passport_photo') {
    const bad = traveler.discrepancies.some((d) => d.type === 'photo_mismatch');
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_photo_mismatch', type: 'photo_mismatch' }
      : { status: 'match' };
  }

  // 5. Passport Sex vs Booth Face, ID Card Sex, or Body Scan Sex!
  if (
    kinds === 'booth_face+passport_sex' ||
    kinds === 'id_sex+passport_sex' ||
    kinds === 'passport_sex+scan_sex'
  ) {
    const bad = traveler.discrepancies.some((d) => d.type === 'sex_mismatch');
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_sex_mismatch', type: 'sex_mismatch' }
      : { status: 'match' };
  }

  // 5b. Body Scan Contraband vs Booth Scale / Rulebook
  if (
    kinds === 'booth_scale+scan_contraband' ||
    kinds === 'rule_idcard+scan_contraband' ||
    kinds === 'rule_passport+scan_contraband'
  ) {
    return traveler.hasContraband
      ? { status: 'mismatch', reasonKey: 'disc_contraband', type: 'contraband' }
      : { status: 'match' };
  }

  // 6. Passport Issuing City vs Rulebook Nation / Cities
  if (kinds === 'passport_city+rule_nation' || kinds === 'passport_city+rule_passport') {
    const bad = traveler.discrepancies.some((d) => d.type === 'invalid_city' || d.type === 'fake_nation');
    return bad
      ? { status: 'mismatch', reasonKey: traveler.nationId === FAKE_NATION.id ? 'disc_fake_nation' : 'disc_invalid_city', type: traveler.nationId === FAKE_NATION.id ? 'fake_nation' : 'invalid_city' }
      : { status: 'match' };
  }

  // 7. Passport Nation vs Rulebook Banned / Citizens-Only / Nation / Entry Permit / Vaccine / ID Card
  if (kinds === 'passport_nation+rule_banned') {
    const hasDiplo = traveler.documents?.some((d) => d.type === 'diplomatic_pass');
    const badCitizensOnly = rules.citizensOnlyToday && traveler.nationId !== HOME_NATION_ID && !hasDiplo;
    if (badCitizensOnly) {
      return { status: 'mismatch', reasonKey: 'disc_citizens_only', type: 'citizens_only' };
    }
    const bad = rules.bannedNations.includes(traveler.nationId);
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_banned_nation', type: 'banned_nation' }
      : { status: 'match' };
  }
  if (kinds === 'passport_nation+rule_nation' || kinds === 'passport_nation+rule_passport') {
    const bad = traveler.nationId === FAKE_NATION.id;
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_fake_nation', type: 'fake_nation' }
      : { status: 'match' };
  }
  if (kinds === 'passport_nation+rule_permit') {
    const bad = traveler.discrepancies.some((d) => d.type === 'missing_entry_permit');
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_missing_entry_permit', type: 'missing_entry_permit' }
      : { status: 'match' };
  }
  if (kinds === 'passport_nation+rule_idcard') {
    const bad = traveler.discrepancies.some((d) => d.type === 'missing_id_card');
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_missing_id_card', type: 'missing_id_card' }
      : { status: 'match' };
  }
  if (kinds === 'passport_nation+rule_vaccine') {
    const bad = traveler.discrepancies.some((d) => d.type === 'missing_vaccine' || d.type === 'wrong_vaccine');
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_missing_vaccine', type: 'missing_vaccine' }
      : { status: 'match' };
  }

  // 8. Passport No vs Permit Passport No
  if (kinds === 'passport_no+permit_no') {
    const v1 = getByKind('passport_no').value;
    const v2 = getByKind('permit_no').value;
    return v1 !== v2
      ? { status: 'mismatch', reasonKey: 'disc_permit_id_mismatch', type: 'permit_id_mismatch' }
      : { status: 'match' };
  }

  // 9. Name comparisons across documents
  if (kinds === 'passport_name+permit_name') {
    const v1 = getByKind('passport_name').value;
    const v2 = getByKind('permit_name').value;
    return v1 !== v2
      ? { status: 'mismatch', reasonKey: 'disc_permit_name_mismatch', type: 'permit_name_mismatch' }
      : { status: 'match' };
  }

  // 10. Weight & Height vs Booth Scale
  if (kinds === 'booth_scale+id_weight') {
    const idW = getByKind('id_weight').meta.weight;
    const diff = Math.abs(traveler.trueWeight - idW);
    return diff > 5
      ? { status: 'mismatch', reasonKey: 'disc_weight_mismatch', type: 'weight_mismatch' }
      : { status: 'match' };
  }
  if (kinds === 'booth_scale+id_height') {
    const idH = getByKind('id_height').meta.height;
    const diff = Math.abs(traveler.trueHeight - idH);
    return diff > 5
      ? { status: 'mismatch', reasonKey: 'disc_height_mismatch', type: 'height_mismatch' }
      : { status: 'match' };
  }

  // 11. Vaccine list vs Rulebook Vaccine directive
  if (kinds === 'rule_vaccine+vaccine_list') {
    const list = getByKind('vaccine_list').meta.vaccines || [];
    const ok = !rules.requiredVaccine || list.includes(rules.requiredVaccine);
    return !ok
      ? { status: 'mismatch', reasonKey: 'disc_wrong_vaccine', type: 'wrong_vaccine' }
      : { status: 'match' };
  }

  // 12. Seal vs Rulebook Seal directive
  if (kinds === 'doc_seal+rule_seal' || kinds === 'doc_seal+rule_permit') {
    const seal = getByKind('doc_seal').meta.seal;
    return seal && !seal.valid
      ? { status: 'mismatch', reasonKey: 'disc_forged_seal', type: 'forged_seal' }
      : { status: 'match' };
  }

  // 13. Purpose vs Work / Purpose-Ban rule
  if (kinds === 'permit_purpose+rule_work') {
    const bad = traveler.discrepancies.some(
      (d) => d.type === 'missing_work_pass' || d.type === 'work_banned_today'
    );
    const isBanned = traveler.discrepancies.some((d) => d.type === 'work_banned_today');
    const reason = isBanned ? 'disc_work_banned_today' : 'disc_missing_work_pass';
    const dType = isBanned ? 'work_banned_today' : 'missing_work_pass';
    return bad
      ? { status: 'mismatch', reasonKey: reason, type: dType }
      : { status: 'match' };
  }
  if (kinds === 'permit_purpose+rule_purpose_ban') {
    const pVal = getByKind('permit_purpose').value;
    const bad = Array.isArray(rules.bannedPurposes) && rules.bannedPurposes.includes(pVal);
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_purpose_banned', type: 'purpose_banned' }
      : { status: 'match' };
  }

  // 13b. Entry Permit Duration vs Max Stay Limit rule
  if (kinds === 'permit_duration+rule_max_stay') {
    const dIdx = getByKind('permit_duration').meta?.durationIdx ?? 0;
    const bad = typeof rules.maxStayIdx === 'number' && dIdx > rules.maxStayIdx;
    return bad
      ? { status: 'mismatch', reasonKey: 'disc_stay_exceeded', type: 'stay_exceeded' }
      : { status: 'match' };
  }

  // 14. Wanted poster vs Booth face or Passport photo/name
  if (
    kinds === 'booth_face+rule_wanted' ||
    kinds === 'passport_photo+rule_wanted' ||
    kinds === 'passport_name+rule_wanted'
  ) {
    const wantedTarget = getByKind('rule_wanted').meta.wantedId;
    const isMatchWanted = traveler.isWanted && traveler.wantedRef && traveler.wantedRef.id === wantedTarget;
    return isMatchWanted
      ? { status: 'mismatch', reasonKey: 'disc_wanted_criminal', type: 'wanted_criminal' }
      : { status: 'match' };
  }

  // 15. Fingerprint Card vs Booth Face / Passport Name / Passport Photo / Rulebook
  if (
    kinds === 'booth_face+fp_result' ||
    kinds === 'fp_result+passport_name' ||
    kinds === 'fp_result+passport_photo' ||
    kinds === 'fp_result+rule_passport'
  ) {
    const fp = getByKind('fp_result');
    if (fp.meta && fp.meta.matched === false) {
      const wanted = traveler.isWanted || traveler.discrepancies.some((d) => d.type === 'wanted_criminal');
      return wanted
        ? { status: 'mismatch', reasonKey: 'disc_wanted_criminal', type: 'wanted_criminal' }
        : { status: 'mismatch', reasonKey: 'disc_fp_mismatch', type: 'photo_mismatch' };
    }
    return { status: 'match' };
  }

  return { status: 'unrelated' };
}
