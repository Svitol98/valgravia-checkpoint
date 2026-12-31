// 50-Day 5-Act Border Saga + Infinite Post-Story Chronicle (Bilingual IT / EN)
// Inspired by iconic real & fictional border history:
// Berlin Wall, Tunnel 57, Hot Air Balloon Escape, Chiune Sugihara, Checkpoint Charlie,
// Glienicke Bridge, Conrad Schumann, Ellis Island, Diplomatic Pouches, Bornholmer Strasse.

import { getNationById, formatDate, addDays, OFFICIAL_SEALS, FORGED_SEALS, DURATIONS_IT, DURATIONS_EN } from './lore.js';
import { getLang } from './i18n.js';
import { pickSupervisorOpener, pickSupervisorBanter } from './supervisor_pack.js';

export const STORY_TOTAL_DAYS = 100; // Handcrafted story extends to Day 100+, then continues infinitely with regional transfers!

// 6 distinct border postings across regions & nations (Inspector gets transferred every 25 days after Day 50 — infinitely!)
export const POSTINGS = [
  {
    id: 'valgravia_east',
    nationId: 'VALGRAVIA',
    boothCode: '#4',
    eastLabel: 'VALGRAVIA',
    flagPrimary: '#7a2323',
    flagAccent: '#d4aa57',
    shortIt: 'Krasnograd Est (Valgravia)',
    shortEn: 'East Krasnograd (Valgravia)',
    boothTitleIt: 'SPORTELLO #4 — KRASNOGRAD EST (VALGRAVIA)',
    boothTitleEn: 'BOOTH #4 — EAST KRASNOGRAD (VALGRAVIA)',
    overviewIt: 'SORVEGLIANZA AEREA — CORTILE CONFINE #4',
    overviewEn: 'OVERHEAD CAM — BORDER COURTYARD #4',
    paperIt: 'LA VOCE DI VALGRAVIA',
    paperEn: 'THE VALGRAVIA HERALD',
    stampTop: '★ VALGRAVIA • M.O.A. ★',
    stampFootIt: 'SPORTELLO #4',
    stampFootEn: 'BOOTH #4'
  },
  {
    id: 'ostrava_drava',
    nationId: 'OSTRAVA',
    boothCode: 'P2',
    eastLabel: 'OSTRAVA',
    flagPrimary: '#1f593b',
    flagAccent: '#e3cf86',
    shortIt: 'Passo Drava (Ostrava)',
    shortEn: 'Drava Pass (Ostrava)',
    boothTitleIt: 'VALICO ALPINO P2 — PASSO DRAVA (OSTRAVA)',
    boothTitleEn: 'ALPINE POST P2 — DRAVA PASS (OSTRAVA)',
    overviewIt: 'SORVEGLIANZA AEREA — VALICO PASSO DRAVA',
    overviewEn: 'OVERHEAD CAM — DRAVA ALPINE PASS',
    paperIt: 'GAZZETTA DI OSTRAVA',
    paperEn: 'THE OSTRAVA GAZETTE',
    stampTop: '★ OSTRAVA • CONFINE ALPINO ★',
    stampFootIt: 'PASSO DRAVA',
    stampFootEn: 'DRAVA PASS'
  },
  {
    id: 'koldaria_port',
    nationId: 'KOLDARIA',
    boothCode: 'M9',
    eastLabel: 'KOLDARIA',
    flagPrimary: '#1f446b',
    flagAccent: '#c4e0fc',
    shortIt: 'Porto Vinterhavn (Koldaria)',
    shortEn: 'Port Vinterhavn (Koldaria)',
    boothTitleIt: 'TERMINAL M9 — PORTO VINTERHAVN (KOLDARIA)',
    boothTitleEn: 'TERMINAL M9 — PORT VINTERHAVN (KOLDARIA)',
    overviewIt: 'SORVEGLIANZA AEREA — DARSENA PORTO M9',
    overviewEn: 'OVERHEAD CAM — VINTERHAVN DOCK M9',
    paperIt: 'CORRIERE MARITTIMO DI KOLDARIA',
    paperEn: 'KOLDARIA MARITIME CHRONICLE',
    stampTop: '★ KOLDARIA • DOGANA PORTUALE ★',
    stampFootIt: 'PORTO M9',
    stampFootEn: 'PORT M9'
  },
  {
    id: 'tarkistan_fort',
    nationId: 'TARKISTAN',
    boothCode: 'S7',
    eastLabel: 'TARKISTAN',
    flagPrimary: '#7d4a1b',
    flagAccent: '#f2ce7c',
    shortIt: 'Forte Sabbia (Tarkistan)',
    shortEn: 'Fort Sand (Tarkistan)',
    boothTitleIt: 'DOGANA SUD S7 — FORTE SABBIA (TARKISTAN)',
    boothTitleEn: 'SOUTH CUSTOMS S7 — FORT SAND (TARKISTAN)',
    overviewIt: 'SORVEGLIANZA AEREA — DOGANA FORTE SABBIA',
    overviewEn: 'OVERHEAD CAM — FORT SAND CUSTOMS',
    paperIt: 'CRONACA DI TARKISTAN',
    paperEn: 'THE TARKISTAN DISPATCH',
    stampTop: '★ TARKISTAN • FRONTIERA SUD ★',
    stampFootIt: 'FORTE SABBIA',
    stampFootEn: 'FORT SAND'
  },
  {
    id: 'brevia_bridge',
    nationId: 'BREVIA',
    boothCode: 'B3',
    eastLabel: 'BREVIA',
    flagPrimary: '#4d2d61',
    flagAccent: '#e2c5f5',
    shortIt: 'Ponte Ferroviario (Brevia)',
    shortEn: 'Rail Bridge (Brevia)',
    boothTitleIt: 'STAZIONE B3 — PONTE FERROVIARIO (BREVIA)',
    boothTitleEn: 'STATION B3 — RAIL BRIDGE (BREVIA)',
    overviewIt: 'SORVEGLIANZA AEREA — PONTE BREVIA B3',
    overviewEn: 'OVERHEAD CAM — BREVIA RAIL BRIDGE',
    paperIt: 'L\'ARALDO DI BREVIA',
    paperEn: 'THE BREVIA HERALD',
    stampTop: '★ BREVIA • DOGANA FERROVIARIA ★',
    stampFootIt: 'PONTE B3',
    stampFootEn: 'BRIDGE B3'
  },
  {
    id: 'solennya_peace',
    nationId: 'SOLENNYA',
    boothCode: 'C1',
    eastLabel: 'SOLENNYA',
    flagPrimary: '#245e56',
    flagAccent: '#a8e8dd',
    shortIt: 'Corridoio di Pace (Solennya)',
    shortEn: 'Peace Corridor (Solennya)',
    boothTitleIt: 'VARCO C1 — CORRIDOIO DI PACE (SOLENNYA)',
    boothTitleEn: 'GATE C1 — PEACE CORRIDOR (SOLENNYA)',
    overviewIt: 'SORVEGLIANZA AEREA — VARCO SOLENNYA C1',
    overviewEn: 'OVERHEAD CAM — SOLENNYA GATE C1',
    paperIt: 'LA STELLA DI SOLENNYA',
    paperEn: 'THE SOLENNYA STAR',
    stampTop: '★ SOLENNYA • COMMISSIONE MISTA ★',
    stampFootIt: 'VARCO C1',
    stampFootEn: 'GATE C1'
  }
];

export function getPostingForDay(day) {
  const lang = getLang();
  let p;
  let tourNum = 1;
  if (day <= 50) {
    p = POSTINGS[0];
  } else {
    const slot = Math.floor((day - 51) / 25); // 0=Ostrava(51-75), 1=Koldaria(76-100), 2=Tarkistan(101-125), ...
    p = POSTINGS[(slot + 1) % POSTINGS.length];
    tourNum = Math.floor((slot + 1) / POSTINGS.length) + 1;
  }
  return {
    ...p,
    tourNum,
    shortName: lang === 'it' ? p.shortIt : p.shortEn,
    boothTitle: lang === 'it' ? p.boothTitleIt : p.boothTitleEn,
    overviewTitle: lang === 'it' ? p.overviewIt : p.overviewEn,
    paperName: lang === 'it' ? p.paperIt : p.paperEn,
    stampFoot: lang === 'it' ? p.stampFootIt : p.stampFootEn
  };
}

export function isTransferDay(day) {
  return day === 51 || (day > 51 && (day - 51) % 25 === 0);
}

export const APARTMENT_CLASSES = {
  8: { cls: 8, rent: 25, upgradeCost: 150, salaryBonus: 0, warmShield: false, nameIt: 'Seminterrato di Periferia', nameEn: 'Suburban Basement' },
  7: { cls: 7, rent: 35, upgradeCost: 300, salaryBonus: 1, warmShield: false, nameIt: 'Bilocale con Doppi Vetri', nameEn: 'Double-Glazed Flat' },
  6: { cls: 6, rent: 50, upgradeCost: 550, salaryBonus: 2, warmShield: true,  nameIt: 'Casa in Centro Krasnograd', nameEn: 'Central Krasnograd Home' },
  5: { cls: 5, rent: 70, upgradeCost: 0,   salaryBonus: 4, warmShield: true,  nameIt: 'Residenza Ministeriale', nameEn: 'Ministry Luxury Residence' }
};

export const KEEPSAKES_CATALOG = {
  clara_drawing: {
    id: 'clara_drawing', icon: '🖼', frame: '#b58d52', suspicious: false,
    nameIt: 'Disegno di Clara & Tomas', nameEn: 'Clara & Tomas\'s Drawing',
    descIt: 'Un disegno a matita di due mani unite oltre il muro. Donato da Clara dopo averla salvata.',
    descEn: 'A pencil sketch of two hands joined across the wall. Gifted by Clara after you saved her.'
  },
  lantern_emblem: {
    id: 'lantern_emblem', icon: '🏮', frame: '#b84b39', suspicious: true,
    nameIt: 'Lanterna d\'Ottone', nameEn: 'Brass Lantern Emblem',
    descIt: 'Piccolo ciondolo della Rete Lanterne lasciato da Elena Solis.',
    descEn: 'Small brass token of the Lantern Network left by Elena Solis.'
  },
  mira_medallion: {
    id: 'mira_medallion', icon: '🩺', frame: '#4fa38c', suspicious: false,
    nameIt: 'Medaglione di Brevia', nameEn: 'Brevian Medical Medallion',
    descIt: 'Dono della Dott.ssa Mira per aver lasciato passare gli antibiotici.',
    descEn: 'Gift from Dr. Mira for letting her antibiotic vials through.'
  },
  sofia_brooch: {
    id: 'sofia_brooch', icon: '👑', frame: '#9e74b5', suspicious: false,
    nameIt: 'Spilla Reale di Solennya', nameEn: 'Solennya Royal Brooch',
    descIt: 'Un piccolo stemma d\'argento lasciato dalla misteriosa "Granduchessa Sofia".',
    descEn: 'A silver crest left behind by the mysterious "Grand Duchess Sofia".'
  },
  konrad_patch: {
    id: 'konrad_patch', icon: '🎖', frame: '#6e8056', suspicious: true,
    nameIt: 'Mostrina di Konrad', nameEn: 'Konrad\'s Uniform Patch',
    descIt: 'La mostrina strappata dalla giacca della giovane guardia fuggita alla libertà.',
    descEn: 'Patch torn from the coat of the young guard who fled to freedom.'
  },
  tunnel_sketch: {
    id: 'tunnel_sketch', icon: '🗺', frame: '#8a6f45', suspicious: true,
    nameIt: 'Schizzo del Tunnel 47', nameEn: 'Tunnel 47 Sketch',
    descIt: 'Un minuscolo frammento di mappa donato dall\'ingegnere Reinhard.',
    descEn: 'A tiny blueprint fragment gifted by tunnel engineer Reinhard.'
  },
  nadia_feather: {
    id: 'nadia_feather', icon: '🕊', frame: '#94a8b8', suspicious: false,
    nameIt: 'Piuma di Nonna Nadia', nameEn: 'Grandma Nadia\'s Feather',
    descIt: 'Portafortuna dei piccioni viaggiatori di Nonna Nadia.',
    descEn: 'Good-luck charm from Grandma Nadia\'s homing pigeons.'
  },
  jozef_candle: {
    id: 'jozef_candle', icon: '🕯', frame: '#c29954', suspicious: false,
    nameIt: 'Lume di Jozef', nameEn: 'Jozef\'s Keepsake Candle',
    descIt: 'Un piccolo lume in memoria del bambino salvato nel carro funebre.',
    descEn: 'A small vigil candle for the child saved inside the hearse.'
  },
  sato_calligraphy: {
    id: 'sato_calligraphy', icon: '📜', frame: '#c9a66b', suspicious: true,
    nameIt: 'Calligrafia del Console Sato', nameEn: 'Consul Sato\'s Calligraphy',
    descIt: 'Un "Visto per la Vita" incorniciato, donato da Samira in segno di gratitudine.',
    descEn: 'A framed "Visa for Life" calligraphy gifted in gratitude by Samira.'
  },
  milo_pennant: {
    id: 'milo_pennant', icon: '🖍', frame: '#d9b84a', suspicious: false,
    nameIt: 'Bandierina di Valkistan', nameEn: 'Valkistan Crayon Pennant',
    descIt: 'Disegnata a pastello dal tuo amico Milo: "MIGLIOR ISPETTORE #1!"',
    descEn: 'Crayon-drawn pennant from your friend Milo: "BEST INSPECTOR #1!"'
  },
  daria_cassette: {
    id: 'daria_cassette', icon: '📻', frame: '#a84a4a', suspicious: true,
    nameIt: 'Cassetta Radio Pirata', nameEn: 'Pirate Radio Cassette',
    descIt: 'Copia della registrazione di Daria che ha scosso tutta Valgravia.',
    descEn: 'Copy of Daria\'s broadcast tape that shook all of Valgravia.'
  },
  mercy_postcard: {
    id: 'mercy_postcard', icon: '✉', frame: '#7d9e74', suspicious: false,
    nameIt: 'Cartolina di Gratitudine', nameEn: 'Postcard of Gratitude',
    descIt: 'Spedita da un rifugiato che hai lasciato passare nonostante i documenti imperfetti.',
    descEn: 'Sent by a refugee you let through despite imperfect papers.'
  },
  mercy_painting: {
    id: 'mercy_painting', icon: '🎨', frame: '#a68251', suspicious: false,
    nameIt: 'Acquerello del Confine', nameEn: 'Border Watercolor',
    descIt: 'Dipinto a mano da un viaggiatore in difficoltà che hai aiutato allo sportello.',
    descEn: 'Hand-painted by a struggling traveler you helped at the booth.'
  },
  // Buyable booth art & plaques
  plaque_glory: {
    id: 'plaque_glory', icon: '🦅', frame: '#d4aa57', suspicious: false, shopCost: 90,
    nameIt: 'Targa "Gloria a Valgravia"', nameEn: '"Glory to Valgravia" Plaque',
    descIt: 'Targa ufficiale in ottone del Ministero. Fa un\'ottima impressione durante gli audit!',
    descEn: 'Official Ministry brass plaque. Impresses supervisors during booth audits!'
  },
  oil_krasnograd: {
    id: 'oil_krasnograd', icon: '🏔', frame: '#8c6d42', suspicious: false, shopCost: 140,
    nameIt: 'Quadro "Inverno a Krasnograd"', nameEn: '"Winter in Krasnograd" Painting',
    descIt: 'Elegante dipinto a olio della capitale innevata per rendere accogliente la cabina.',
    descEn: 'Handsome oil painting of the snow-covered capital to warm up your booth.'
  },
  clock_brass: {
    id: 'clock_brass', icon: '🕰', frame: '#c29b4e', suspicious: false, shopCost: 200,
    nameIt: 'Orologio da Parete d\'Ottone', nameEn: 'Brass Wall Chronometer',
    descIt: 'Orologio di precisione che aggiunge +15 secondi a ogni turno!',
    descEn: 'Precision wall chronometer granting +15 seconds to every shift!'
  },
  family_photo_frame: {
    id: 'family_photo_frame', icon: '👨‍👩‍👦', frame: '#b58d46', suspicious: false, shopCost: 85,
    nameIt: 'Foto Famiglia Novak', nameEn: 'Novak Family Portrait',
    descIt: 'Foto incorniciata di Anna e Lukas da tenere appesa in cabina per darti forza.',
    descEn: 'Framed photograph of Anna and Lukas to keep your spirits up inside the booth.'
  },
  valgravia_map_frame: {
    id: 'valgravia_map_frame', icon: '🗺', frame: '#6b7a5a', suspicious: false, shopCost: 110,
    nameIt: 'Carta Geografica del Continente', nameEn: 'Framed Continent Map',
    descIt: 'Mappa murale d\'epoca con tutte le sette nazioni del blocco.',
    descEn: 'Vintage wall chart displaying all seven nations of the continent.'
  },
  bronze_eagle: {
    id: 'bronze_eagle', icon: '🏛', frame: '#c79e48', suspicious: false, shopCost: 170,
    nameIt: 'Emblema Aquila di Bronzo', nameEn: 'Bronze Eagle Crest',
    descIt: 'Bassorilievo ufficiale del Ministero: aggiunge +1 Kr extra per ogni turno perfetto!',
    descEn: 'Official Ministry bronze relief: honors your spotless checkpoint service!'
  }
};

export function createInitialStoryState() {
  return {
    loyalty: 0,
    lantern: 0,
    mercy: 0,
    bribesTaken: 0,
    endingSeen: false,
    flags: {},
    log: [],
    spawnedToday: {}
  };
}

export function getActInfo(day) {
  const lang = getLang();
  if (day <= 10) return { num: 1, title: lang === 'it' ? 'ATTO I • IL NUOVO MURO' : 'ACT I • THE NEW WALL' };
  if (day <= 20) return { num: 2, title: lang === 'it' ? 'ATTO II • IL SOTTOSUOLO' : 'ACT II • THE UNDERGROUND' };
  if (day <= 30) return { num: 3, title: lang === 'it' ? 'ATTO III • VISTI PER LA VITA' : 'ACT III • VISAS FOR LIFE' };
  if (day <= 40) return { num: 4, title: lang === 'it' ? 'ATTO IV • LA MORSA DI FERRO' : 'ACT IV • THE IRON GRIP' };
  if (day <= 50) return { num: 5, title: lang === 'it' ? 'ATTO V • LA NOTTE DELLA SBARRA' : 'ACT V • NIGHT OF THE BARRIER' };
  if (day <= 63) return { num: 6, title: lang === 'it' ? 'ATTO VI • PASSO DRAVA (OSTRAVA)' : 'ACT VI • DRAVA PASS (OSTRAVA)' };
  if (day <= 75) return { num: 7, title: lang === 'it' ? 'ATTO VII • NEVE E PRIGIONIERI' : 'ACT VII • SNOW & PRISONERS' };
  if (day <= 88) return { num: 8, title: lang === 'it' ? 'ATTO VIII • PORTO VINTERHAVN (KOLDARIA)' : 'ACT VIII • PORT VINTERHAVN (KOLDARIA)' };
  if (day <= 100) return { num: 9, title: lang === 'it' ? 'ATTO IX • LA NAVE DELLE LANTERNE' : 'ACT IX • THE LANTERN VESSEL' };
  const actNum = 10 + Math.floor((day - 101) / 25);
  const p = getPostingForDay(day);
  return {
    num: actNum,
    title: lang === 'it'
      ? `ATTO ${actNum} • ${p.shortIt.toUpperCase()}`
      : `ACT ${actNum} • ${p.shortEn.toUpperCase()}`
  };
}

// 50 hand-crafted daily front-page editions: [mood, itHeadline, enHeadline, itSub, enSub, itBody, enBody]
const NEWSPAPERS_50 = {
  1: ['normal',
    'IL MURO È SIGILLATO: APRE LO SPORTELLO 4', 'THE WALL IS SEALED: BOOTH 4 OPENS',
    'Dopo la Guerra delle Sei Settimane, Krasnograd è divisa in due.', 'After the Six-Week War, Krasnograd stands divided in two.',
    'Il Ministero dell\'Ammissione inaugura il varco orientale. Centinaia di famiglie separate dal conflitto si accalcano nella neve. Ordine del giorno: controlla ogni passaporto con rigore.',
    'The Ministry of Admission opens the eastern crossing. Hundreds of families split by the war crowd in the snow. Standing order: inspect every passport rigorously.'],
  2: ['normal',
    'RUBATE "LETTERE DI TRANSITO" AL CONSOLATO', '"LETTERS OF TRANSIT" STOLEN FROM CONSULATE',
    'Obbligatorio il Permesso d\'Ingresso per tutti gli stranieri.', 'Entry Permits now mandatory for all foreign entrants.',
    'Si vocifera di una rete clandestina chiamata "Le Lanterne", pronta a far passare giornalisti e dissidenti con documenti alterati. Attenzione ai numeri di passaporto.',
    'Whispers speak of an underground network called "The Lanterns", smuggling journalists and dissidents on altered permits. Watch passport numbers closely.'],
  3: ['dawn',
    'SCAMBIO DI SPIE ALL\'ALBA SUL PONTE GRIGIO', 'DAWN SPY EXCHANGE AT THE GREY BRIDGE',
    'Caccia aperta ai latitanti; scatta il primo embargo.', 'Manhunt for fugitives; diplomatic embargo begins.',
    'Nella nebbia dell\'alba due agenti sono stati scambiati sul ponte neutrale. Il Ministero teme infiltrati in fila allo Sportello 4: consulta subito la scheda RICERCATI.',
    'In the dawn fog two intelligence agents were traded on the neutral bridge. The Ministry fears infiltrators waiting at Booth 4: check the WANTED bulletin immediately.'],
  4: ['normal',
    'VERIFICHE DI LEALTÀ E NUOVA BILANCIA', 'LOYALTY AUDITS & PRECISION SCALE',
    'Il Servizio Interno avvia ispezioni a sorpresa agli sportelli.', 'Internal Security begins surprise audits at the border.',
    'I cittadini di Valgravia devono presentare la Carta d\'Identità. Ogni chilo anomalo sulla bilancia può nascondere merce illegale: usa lo Scanner X.',
    'Valgravia citizens must show Identity Cards. Any weight anomaly on the booth scale may hide smuggled goods: deploy the X-Ray Scanner.'],
  5: ['tank',
    'CARRI ARMATI AL CONFINE: CRISI DIPLOMATICA!', 'TANKS AT THE BORDER: DIPLOMATIC STANDOFF!',
    'Mezzi corazzati schierati oltre la rete da 16 ore. Allerta vaccini.', 'Armored units deployed beyond the fence for 16 hours. Vaccine alert.',
    'Una scintilla potrebbe riaccendere la guerra. I carri armati bloccano le ambulanze e un focolaio impone il Certificato Vaccinale obbligatorio per le nazioni a rischio.',
    'A single spark could reignite war. Tanks are blocking ambulances while an outbreak forces mandatory Vaccination Certificates for flagged nations.'],
  6: ['normal',
    'ALLERTA FALSARI: SIGILLI CLONATI IN CIRCOLAZIONE', 'FORGERY ALERT: CLONED SEALS IN CIRCULATION',
    'Una stamperia clandestina produce permessi quasi identici.', 'An underground printshop is forging near-perfect permits.',
    'Solo piccoli errori ortografici nei sigilli tradiscono i documenti falsi. Ricorda: chi presenta documenti falsificati può essere sia respinto che arrestato.',
    'Only subtle spelling mistakes in official seals betray forged papers. Remember: entrants carrying forged documents can be either denied or detained.'],
  7: ['dawn',
    'LE CONSEGUENZE DEL PRIMO GIORNO', 'ECHOES OF OPENING DAY',
    'L\'inverno morde Krasnograd: le famiglie resistono a stento.', 'Winter bites Krasnograd: families endure harsh rations.',
    'In città si rincorrono storie di chi è riuscito a riabbracciare i propri cari e di chi invece è rimasto intrappolato dall\'altra parte del cemento.',
    'Across the city, stories circulate of loved ones miraculously reunited—and of those still trapped behind cold concrete.'],
  8: ['normal',
    'UNA "PRINCIPESSA" SCONOSCIUTA AI CONFINI?', 'A MYSTERY "PRINCESS" AT THE BORDER?',
    'Sospesi oggi i visti di lavoro per ordine del Ministero.', 'Work visas suspended today by Ministry decree.',
    'Circola la voce di una donna che si dichiara erede reale di Solennya, sfuggita alla rivoluzione con gioielli nascosti. I burocrati ridono, i contrabbandieri osservano.',
    'Rumors swirl of a woman claiming to be Solennya\'s lost royal heir, fleeing with hidden jewels. Bureaucrats laugh while smugglers watch.'],
  9: ['normal',
    'FALSO STATO "VALKISTAN" DENUNCIATO DAL MINISTERO', 'FAKE STATE "VALKISTAN" MOCKED BY MINISTRY',
    'Aumentano i tentativi di ingresso con passaporti artigianali.', 'Rise in amateur hand-drawn passports at checkpoints.',
    'Le guardie del Settore 2 hanno sequestrato un passaporto disegnato a pastello. Il Ministero intima tolleranza zero verso gli impostori.',
    'Sector 2 guards confiscated a crayon-drawn passport. The Ministry demands zero tolerance for impostors.'],
  10: ['dawn',
    'DISERZIONI TRA LE GUARDIE DI FRONTIERA', 'DEFECTIONS AMONG BORDER GUARDS',
    'Un giovane soldato ha saltato il filo spinato al Settore 1.', 'A young conscript leaped the barbed wire at Sector 1.',
    'Una fotografia del "Salto verso la Libertà" sta facendo il giro delle capitali estere. Il Ministero ordina controlli spietati anche sui propri ex militari.',
    'A photograph of the "Jump to Freedom" is circulating in foreign capitals. The Ministry orders ruthless checks even on former soldiers.'],

  // ACT II: THE UNDERGROUND (Days 11-20)
  11: ['normal',
    'STRANI RUMORI SOTTO IL PANIFICIO ABBANDONATO', 'STRANGE NOISES UNDER THE ABANDONED BAKERY',
    'Inizia l\'Atto II: voci di scavi sotterranei lungo il Muro.', 'Act II begins: rumors of subterranean digging beneath the Wall.',
    'Gli abitanti vicino al confine giurano di sentire colpi di piccone di notte. Le autorità parlano di "lavori alle fogne", ma le Lanterne tacciono.',
    'Residents near the wall swear they hear pickaxes at night. Authorities blame "sewer repairs", while the Lanterns stay silent.'],
  12: ['normal',
    'STUDENTI DI OSTRAVA SOSPETTATI DI SCAVARE UN TUNNEL', 'OSTRAVA STUDENTS SUSPECTED OF DIGGING A TUNNEL',
    'Rafforzati i controlli con Scanner X per progetti rubati.', 'Tightened X-Ray checks for smuggled blueprints.',
    'L\'intelligence teme che ingegneri stranieri stiano progettando un cunicolo profondo 12 metri sotto le torrette di guardia. Controlla ogni visitatore tecnico.',
    'Intelligence fears foreign engineers are mapping a 12-meter-deep tunnel beneath the watchtowers. Scrutinize technical visitors closely.'],
  13: ['normal',
    'SCANDALO VALIGIE DIPLOMATICHE AL VARCO EST', 'DIPLOMATIC POUCH SCANDAL AT EAST GATE',
    'L\'immunità diplomatica copre radio clandestine e libri proibiti?', 'Does diplomatic immunity shield clandestine radios and banned books?',
    'Diversi corrieri d\'ambasciata sfruttano i loro privilegi per contrabbandare apparecchiature spia. Il peso sulla bilancia non mente mai.',
    'Embassy couriers are exploiting immunity to smuggle espionage gear. Yet the checkpoint scale never lies.'],
  14: ['dawn',
    'SPIONAGGIO CON PICCIONI VIAGGIATORI!', 'ESPIONAGE VIA HOMING PIGEONS!',
    'Messaggi su micro-seta sorvolano le torrette di Krasnograd.', 'Micro-silk dispatches fly right over Krasnograd watchtowers.',
    'Le guardie hanno intercettato un piccione con una capsula di microfilm legata alla zampa. Anche gli anziani più innocui potrebbero essere corrieri.',
    'Guards intercepted a pigeon carrying a microfilm canister on its leg. Even the gentlest elderly citizens may be couriers.'],
  15: ['dawn',
    'AUMENTANO I TRANSITI FUNEBRI VERSO OVEST', 'SURGE IN FUNERAL TRANSITS HEADING WEST',
    'Sospetti sui doppi fondi nei carri funebri.', 'Suspicions of false compartments inside funeral hearses.',
    'Per rispetto, i carri funebri venivano controllati di rado. Ora il Ministero teme che vi vengano nascosti vivi fuggitivi con permessi alterati.',
    'Out of respect, funeral hearses were rarely searched. Now the Ministry fears living refugees are hidden inside on altered passes.'],
  16: ['normal',
    'FURTO DI CENTINAIA DI METRI DI NYLON TESSILE', 'HUNDREDS OF METERS OF NYLON FABRIC STOLEN',
    'Chi sta comprando stoffa e bombole di propano di nascosto?', 'Who is secretly buying fabric and propane tanks?',
    'La polizia indaga su acquisti frammentati di tela impermeabile in tutta Valgravia. Nessuno capisce ancora cosa stiano costruendo quei due operai.',
    'Police investigate piecemeal purchases of waterproof cloth across Valgravia. Nobody yet guesses what two factory workers are building.'],
  17: ['normal',
    'NUOVA ONDATA DI PASSAPORTI FANTASIA', 'FRESH WAVE OF FANTASY PASSPORTS',
    'Il misterioso "Milo" visto di nuovo nei bar di frontiera.', 'The mysterious "Milo" spotted again in border taverns.',
    'Nonostante gli arresti e i respingimenti, il contrabbandiere più ottimista del continente continua a giurare che "Valkistan" esista davvero.',
    'Despite detentions and denials, the continent\'s most optimistic smuggler still swears "Valkistan" is a real country.'],
  18: ['normal',
    'BLACKOUT DI DUE ORE A KRASNOGRAD', 'TWO-HOUR BLACKOUT HITS KRASNOGRAD',
    'Sabotaggio alla centrale elettrica: i generatori reggono il varco.', 'Power plant sabotage: backup generators keep Booth 4 lit.',
    'Nel buio totale della notte scorsa diverse ombre hanno attraversato la terra di nessuno. Oggi l\'allerta allo Sportello 4 è ai massimi livelli.',
    'Under cover of last night\'s blackout, shadows crossed no-man\'s-land. Booth 4 stands on maximum alert today.'],
  19: ['normal',
    'VEKLER ANNUNCIA EPURAZIONI AL MINISTERO', 'VEKLER ANNOUNCES MINISTRY PURGES',
    'Il Supervisore Capo esige risultati concreti entro domani.', 'The Chief Supervisor demands hard arrests by tomorrow.',
    'Troppi fuggitivi stanno sparendo nel nulla. Il Supervisore Vekler ispezionerà personalmente gli sportelli sospettati di indulgenza.',
    'Too many fugitives are vanishing without trace. Supervisor Vekler will personally audit booths suspected of leniency.'],
  20: ['crowd',
    'SCOPERTO IL "TUNNEL 47": 47 CITTADINI IN FUGA!', '"TUNNEL 47" UNCOVERED: 47 CITIZENS ESCAPE!',
    'Sparatoria sotto il panificio: caccia a un fisico ricercato.', 'Shootout beneath the bakery: manhunt for a wanted physicist.',
    'Quarantasette persone sono riuscite a strisciare sotto il muro prima dell\'arrivo delle guardie. Un noto scienziato dissidente è ancora nei paraggi dello Sportello 4!',
    'Forty-seven citizens crawled beneath the wall before guards arrived. A renowned dissident physicist is still near Booth 4!'],

  // ACT III: VISAS FOR LIFE (Days 21-30)
  21: ['tank',
    'GUERRA LAMPO IN TARKISTAN: ONDATA DI PROFUGHI', 'FLASH WAR IN TARKISTAN: REFUGEE WAVE',
    'Inizia l\'Atto III: migliaia di civili in fuga bussano a Valgravia.', 'Act III begins: thousands of fleeing civilians knock on Valgravia.',
    'I bombardamenti al confine sud hanno spinto migliaia di famiglie verso nord. Il Ministero risponde chiudendo i visti e stringendo gli embarghi.',
    'Shelling on the southern frontier drives thousands northward. The Ministry responds by freezing visas and tightening embargoes.'],
  22: ['dawn',
    'CONSOLE RIBELLE SCRIVE VISTI A MANO CONTRO GLI ORDINI!', 'ROGUE CONSUL HAND-WRITES VISAS AGAINST ORDERS!',
    'Il Console Sato sfida il suo governo per salvare i profughi.', 'Consul Sato defies his own government to save refugees.',
    'Lavorando 18 ore al giorno, il diplomatico Sato ha emesso migliaia di "Visti per la Vita" con un sigillo non autorizzato da Valgravia. Il Ministero ordina di respingerli tutti.',
    'Working 18 hours a day, diplomat Sato issued thousands of "Visas for Life" bearing an unauthorized consular seal. The Ministry orders every one of them denied.'],
  23: ['normal',
    'AUTO DECAPPOTTABILE PASSA SOTTO LA SBARRA AL VARCO 2!', 'CONVERTIBLE DUCKS UNDER BARRIER AT CHECKPOINT 2!',
    'Un innamorato senza parabrezza beffa le guardie a 90 km/h.', 'Windshield-less lover outruns guards at 90 km/h.',
    'L\'impresa rocambolesca ha umiliato il comando di frontiera: tutte le sbarre vengono abbassate di 20 centimetri e i permessi di visita vengono setacciati uno a uno.',
    'The daring stunt humiliated border command: barriers are lowered by 20 cm and visit permits face intense scrutiny.'],
  24: ['normal',
    'CODICI SEGRETI CUCITI NEI SACCHI DELLA LAVANDERIA', 'SECRET CODES STITCHED INTO LAUNDRY BAGS',
    'Scoperta una rete di spie travestite con identità rubate.', 'Spy ring using stolen identities uncovered.',
    'Agenti stranieri usano passaporti con sesso alterato per confondere gli ispettori. Ricorda: lo Scanner X rivela subito l\'anatomia reale.',
    'Foreign agents are using altered-sex passports to fool inspectors. Remember: the X-Ray Scanner reveals true anatomy immediately.'],
  25: ['dawn',
    'GELATA DI DICEMBRE: TREGUA NON UFFICIALE AL MURO', 'DECEMBER FREEZE: UNOFFICIAL TRUCE AT THE WALL',
    'Temperature a -18°C: canti natalizi oltre il filo spinato.', 'Temperatures hit -18°C: carols echo across the barbed wire.',
    'Nonostante il freddo polare e le razioni scarse, qualcuno continua a portare cure e speranza tra le due metà di Krasnograd.',
    'Despite polar cold and thin rations, quiet acts of kindness keep medicine and hope alive across divided Krasnograd.'],
  26: ['tank',
    'CLAMOROSO: PILOTA DI MARDOVIA DISERTA CON UN JET SEGRETO!', 'SHOCK: MARDOVIAN PILOT DEFECTS WITH SECRET JET!',
    'Atterraggio d\'emergenza a nord: caccia all\'ufficiale in fuga.', 'Emergency landing up north: manhunt for defecting officer.',
    'Il pilota avrebbe consegnato piani aeronautici riservati e ora tenta di raggiungere l\'ovest sotto falsa foto. Controlla con cura ogni volto.',
    'The pilot allegedly handed over top-secret blueprints and now tries crossing west under a swapped photo. Scrutinize every face.'],
  27: ['normal',
    'CONTRABBANDO DI LUSSO NEI BAGAGLIAI DI STATO', 'LUXURY SMUGGLING IN STATE TRUNKS',
    'Funzionari corrotti importano radio ed elettronica occidentale.', 'Corrupt officials smuggle western electronics.',
    'Mentre i cittadini fanno la fila per il pane, alti burocrati usano i varchi per traffici milionari e offrono tangenti generose.',
    'While citizens queue for bread, high bureaucrats exploit checkpoints for black-market luxury goods and offer fat bribes.'],
  28: ['dawn',
    'ESPULSO IL CONSOLE SATO: ULTIMO TRENO PER L\'ESILIO', 'CONSUL SATO EXPELLED: LAST TRAIN TO EXILE',
    'Fino all\'ultimo minuto ha lanciato visti dal finestrino.', 'He tossed hand-signed visas from the train window until departure.',
    'Il Ministero lo definisce un traditore, i profughi un santo. Oggi Sato attraverserà lo Sportello 4 per l\'ultima volta.',
    'The Ministry calls him a traitor; refugees call him a saint. Today Sato crosses Booth 4 one final time.'],
  29: ['dawn',
    'INCREDIBILE: DUE FAMIGLIE SORVOLANO IL MURO IN MONGOLFIERA!', 'UNBELIEVABLE: TWO FAMILIES FLY OVER THE WALL BY HOT AIR BALLOON!',
    'Un pallone cucito in casa ha superato i fari sotto la pioggia.', 'A homemade balloon drifted past the searchlights in pouring rain.',
    'Ecco a cosa servivano i rotoli di nylon rubati! Otto persone sono atterrate sane e salve oltre confine. Il Ministero è furibondo.',
    'So that is what the stolen nylon rolls were for! Eight people landed safely across the border. The Ministry is incandescent with rage.'],
  30: ['normal',
    'VEKLER NOMINATO VICE-MINISTRO DELLA SICUREZZA', 'VEKLER APPOINTED DEPUTY MINISTER OF SECURITY',
    'Promessa una "Morsa di Ferro" per il nuovo anno.', 'An "Iron Grip" promised for the coming New Year.',
    'Dopo la fuga in mongolfiera e il Tunnel 47, Dimitri Vekler prende il controllo totale dei confini. L\'Atto III si chiude sotto minaccia di legge marziale.',
    'After the balloon escape and Tunnel 47, Dimitri Vekler seizes total border command. Act III closes under threat of martial law.'],

  // ACT IV: THE IRON GRIP (Days 31-40)
  31: ['dawn',
    'COPRIFUOCO INVERNALE: DICEMBRE SOTTO ASSEDIO', 'WINTER CURFEW: DECEMBER UNDER SIEGE',
    'Inizia l\'Atto IV: la stampa estera pubblica dossier su Valgravia.', 'Act IV begins: foreign press publishes exposés on Valgravia.',
    'Le strade sono presidiate da pattuglie raddoppiate. Gli articoli filtrati dall\'estero stanno incrinando la propaganda del regime.',
    'Doubled patrols stalk the streets. Articles leaked abroad are cracking the regime\'s propaganda wall.'],
  32: ['normal',
    'LOTTA INTERNA AI SERVIZI SEGRETI!', 'INFIGHTING INSIDE SECRET INTELLIGENCE!',
    'Voci di tradimenti ai vertici del Ministero dell\'Ammissione.', 'Rumors of treason at the very top of the Ministry.',
    'Un agente doppiogiochista sostiene di avere le prove che alti dirigenti vendono segreti a Mardovia. Occhio alle armi nascoste allo Scanner X!',
    'A double agent claims to hold proof that senior officials sell secrets to Mardovia. Watch for concealed weapons on the X-Ray Scanner!'],
  33: ['normal',
    'FINTI UFFICIALI SMASCHERATI AI POSTI DI BLOCCO', 'FAKE OFFICERS UNMASKED AT CHECKPOINTS',
    'Fuggitivi cuciono uniformi militari per superare i varchi.', 'Escapees tailor fake uniforms to bluff past guards.',
    'Nessun cappello militare esenta dal controllo documenti: verifica sempre città di emissione, sigilli e scadenze.',
    'No officer\'s cap grants exemption from document checks: always verify issuing cities, seals, and expiration dates.'],
  34: ['normal',
    'FUGGITIVI NASCOSTI NEI COFANI DELLE MICROAUTO', 'DEFECTORS HIDDEN INSIDE MICROCAR ENGINES',
    'Meccanici di Ostrava scavano vani minuscoli accanto al motore.', 'Ostrava mechanics hollow out tiny spaces beside microcar engines.',
    'La polizia ha sequestrato tre utilitarie modificate. Il meccanico responsabile è ricercato ma molti cittadini lo considerano un eroe.',
    'Police impounded three modified microcars. The mechanic behind them is hunted, yet many citizens hail him as a hero.'],
  35: ['normal',
    'VALKISTAN "PROCLAMA L\'INDIPENDENZA" (IN UN PUB)', 'VALKISTAN "DECLARES INDEPENDENCE" (IN A PUB)',
    'Il solito Milo torna allo Sportello 4... con una sorpresa!', 'Old friend Milo returns to Booth 4... with a surprise!',
    'Stanco di vedersi stracciare i fogli a pastello, Milo giura di essersi messo finalmente in regola. Ma sarà vero? Controlla bene ogni riga!',
    'Tired of seeing his crayon papers torn up, Milo swears he finally got real documents. Can it be true? Check every line carefully!'],
  36: ['normal',
    'EMERGENZA QUARANTENA: OSPEDALI AL COLLASSO', 'QUARANTINE EMERGENCY: HOSPITALS OVERWHELMED',
    'Controllo vaccinale rigidissimo su tutti i valichi orientali.', 'Strictest vaccine screening across all eastern crossings.',
    'Un\'ondata influenzale mette in ginocchio le province vicine. Senza vaccino corretto, nessuno può attraversare lo Sportello 4.',
    'An outbreak strains neighboring provinces. Without the mandated vaccine, nobody may pass Booth 4.'],
  37: ['dawn',
    'SORVEGLIANZA SEGRETA SUI CONDOMINI DEGLI ISPETTORI', 'SECRET SURVEILLANCE ON INSPECTOR APARTMENTS',
    'Il Vice-Ministro Vekler non si fida più di nessuno.', 'Deputy Minister Vekler trusts no one anymore.',
    'Un\'auto nera è parcheggiata da tre notti sotto casa tua. Le Lanterne potrebbero offrirti l\'unica via d\'uscita prima della resa dei conti.',
    'A black sedan has parked outside your apartment for three nights. The Lanterns may offer the only way out before the reckoning.'],
  38: ['tank',
    'ALLERTA ATTENTATO AI POSTI DI BLOCCO!', 'BOMB THREAT ALERT AT BORDER CHECKPOINTS!',
    'Cellula estremista minaccia di far saltare lo Sportello 4.', 'Extremist cell threatens to blow up Booth 4.',
    'Massima attenzione alla bilancia e allo Scanner X! Un attentatore potrebbe nascondere esplosivo sotto il cappotto. Arrestalo immediatamente!',
    'Watch the scale and X-Ray Scanner closely! A bomber may hide explosives under a coat. Detain them immediately!'],
  39: ['dawn',
    'RADIO PIRATA PROMETTE "LA VERITÀ SU VEKLER" STASERA', 'PIRATE RADIO PROMISES "THE TRUTH ABOUT VEKLER" TONIGHT',
    'Caccia a una studentessa che trasporta la cassetta audio.', 'Manhunt for a student carrying the master cassette tape.',
    'Se quella registrazione raggiungerà il trasmettitore oltre confine, l\'intera nazione ascolterà i segreti del Vice-Ministro. La scelta sarà tua.',
    'If that recording reaches the transmitter across the border, the entire nation will hear the Deputy Minister\'s secrets. The choice will be yours.'],
  40: ['crowd',
    'LA TRASMISSIONE PIRATA SCUOTE VALGRAVIA!', 'PIRATE BROADCAST SHAKES VALGRAVIA!',
    'Migliaia di cittadini scendono in piazza a Krasnograd.', 'Thousands pour into Krasnograd\'s squares.',
    'Le voci di corruzione e abusi corrono di palazzo in palazzo. L\'Atto IV si conclude mentre le prime crepe attraversano il regime.',
    'Stories of corruption and abuse race from building to building. Act IV ends as deep cracks split the regime.'],

  // ACT V: NIGHT OF THE BARRIER (Days 41-50)
  41: ['tank',
    'STATO D\'EMERGENZA: SCIOPERO GENERALE A EST', 'STATE OF EMERGENCY: GENERAL STRIKE IN THE EAST',
    'Le tensioni a Krasnograd raggiungono il punto di rottura.', 'Tensions in Krasnograd reach the breaking point.',
    'Le acciaierie sono ferme e i blindati pattugliano i viali. Il Ministero ordina di mantenere aperto lo Sportello 4 per dimostrare che "tutto è sotto controllo".',
    'Steelworks stand silent as armored cars patrol the avenues. The Ministry orders Booth 4 kept open to prove "everything is under control".'],
  42: ['normal',
    'FUGA DEI GERARCHI: VALIGIE PIENE D\'ORO AL CONFINE', 'ELITES FLEE: SUITCASES OF GOLD AT THE BORDER',
    'I primi funzionari del regime tentano di scappare all\'estero.', 'Senior regime officials begin trying to flee abroad.',
    'Chi fino a ieri predicava sacrifici ora offre tangenti enormi pur di ottenere un timbro d\'uscita su passaporti affrettati.',
    'Those who preached sacrifice yesterday now offer huge bribes for an exit stamp on rushed passports.'],
  43: ['dawn',
    'UN PONTE DI SOLIDARIETÀ NELLA NEVE', 'A BRIDGE OF SOLIDARITY IN THE SNOW',
    'I panifici distribuiscono pane caldo alle file del confine.', 'Bakeries hand out warm bread along the border queues.',
    'Nonostante la paura, la città sembra risvegliarsi. Vecchie conoscenze dello Sportello 4 non hanno dimenticato i tuoi gesti.',
    'Despite fear, the city feels awake. Familiar faces from Booth 4 have not forgotten how you treated them.'],
  44: ['normal',
    'INFILTRATI ARMATI TRA I MANIFESTANTI', 'ARMED INFILTRATORS AMONG PROTESTERS',
    'Servizi deviati tentano di provocare scontri di piazza.', 'Rogue agents seek to spark violent street clashes.',
    'Usa lo Scanner X con estrema attenzione: fermare chi porta lame o armi nascoste può evitare una strage.',
    'Use the X-Ray Scanner carefully: stopping anyone carrying concealed blades or weapons may prevent bloodshed.'],
  45: ['dawn',
    'CINQUANTAMILA LANTERNE ACCESE LUNGO IL MURO', 'FIFTY THOUSAND LANTERNS LIT ALONG THE WALL',
    'Veglia pacifica da entrambi i lati nella notte gelida.', 'Peaceful vigil on both sides in the freezing night.',
    'Una scia di luce dorata corre per chilometri lungo il filo spinato. Anche le guardie sulle torrette guardano in silenzio.',
    'A ribbon of golden light stretches for miles along the barbed wire. Even guards in the watchtowers look on in silence.'],
  46: ['crowd',
    'CADUTA DI VEKLER: MANDATO D\'ARRESTO CONTRO IL VICE-MINISTRO!', 'FALL OF VEKLER: ARREST WARRANT FOR DEPUTY MINISTER!',
    'Lo scandalo travolge i vertici del Ministero!', 'Scandal engulfs Ministry leadership!',
    'Dimitri Vekler è scomparso dal suo ufficio con un passaporto falso! Se dovesse presentarsi allo Sportello 4, il destino sarà finalmente nelle tue mani.',
    'Dimitri Vekler vanished from his office with a forged passport! Should he appear at Booth 4, his fate will finally rest in your hands.'],
  47: ['dawn',
    'LE GUARDIE ABBASSANO I FUCILI AI SETTORI 1, 2 E 3', 'GUARDS LOWER RIFLES AT SECTORS 1, 2 & 3',
    'Nessuno vuole più sparare sui propri concittadini.', 'No one is willing to fire on fellow citizens anymore.',
    'Gli ordini dal centro arrivano contraddittori e confusi. I turni al confine sono diventati una prova di coscienza.',
    'Orders from headquarters arrive tangled and contradictory. Shifts at the border have become a test of conscience.'],
  48: ['crowd',
    'LA GRANDE MARCIA VERSO LO SPORTELLO 4', 'THE GREAT MARCH TOWARD BOOTH 4',
    'La fila fuori dal varco è raddoppiata all\'orizzonte.', 'The queue outside the gate doubles to the horizon.',
    'Famiglie intere attendono con valigie e candele. Il Ministero continua a inviare direttive burocratiche come se il mondo fuori non stesse cambiando.',
    'Whole families wait with suitcases and candles. The Ministry keeps printing bureaucratic decrees as if the world outside were not changing.'],
  49: ['crowd',
    'LA VIGILIA DELLA SBARRA: ULTIMA NOTTE DEL MURO?', 'EVE OF THE BARRIER: LAST NIGHT OF THE WALL?',
    'Domani si decide il futuro di Krasnograd.', 'Tomorrow decides the future of Krasnograd.',
    'Le Lanterne sono pronte all\'appello decisivo, i lealisti preparano l\'ultima linea di difesa. Ogni scelta compiuta in questo inverno converge qui.',
    'The Lanterns prepare their decisive call; loyalists hold the last line. Every choice made this winter converges here.'],
  50: ['crowd',
    'DECRETO CONFUSO IN DIRETTA TV: "IL MURO APRE... SUBITO?!"', 'CONFUSED LIVE TV DECREE: "THE WALL OPENS... EFFECTIVE NOW?!"',
    'NOTTE STORICA A KRASNOGRAD! La folla assedia lo Sportello 4!', 'HISTORIC NIGHT IN KRASNOGRAD! Crowds besiege Booth 4!',
    'Un portavoce ha letto per errore in TV un decreto non firmato sulla libera circolazione "con effetto immediato". Le linee telefoniche col Ministero sono mute. Reggi questo turno storico: domani nulla sarà più come prima.',
    'A spokesman accidentally read an unsigned free-travel decree on live TV—"effective immediately". Ministry phone lines are dead. Hold this historic shift: tomorrow nothing will ever be the same.'],

  // ACT VI & VII: OSTRAVA — VALICO ALPINO PASSO DRAVA (Days 51-75)
  51: ['dawn',
    'NUOVO INCARICO AL VALICO ALPINO DI PASSO DRAVA', 'NEW ASSIGNMENT AT DRAVA ALPINE PASS',
    'Commissione Mista Ostrava–Valgravia: si riapre il valico di montagna.', 'Joint Ostrava–Valgravia Commission reopens the mountain crossing.',
    'Dopo i fatti di Krasnograd sei stato trasferito a 1.800 metri di quota, al Valico P2 di Passo Drava. Qui transitano convogli sanitari, montanari e contrabbandieri di neve.',
    'Following events in Krasnograd, you have been transferred to 1,800 meters altitude at Drava Pass Post P2. Medical convoys, mountaineers, and alpine smugglers cross here.'],
  52: ['normal',
    'FEBBRE DELLE CIME: MEDICI SENZA FRONTIERE IN CODA', 'ALPINE FEVER: MOUNTAIN DOCTORS AT THE GATE',
    'I villaggi d\'alta quota chiedono rifornimenti urgenti.', 'High-altitude villages plead for urgent supplies.',
    'Una tormenta ha isolato tre vallate sul lato di Ostrava. Attenzione ai permessi sanitari affrettati: non tutti quelli che trasportano fiale sono contrabbandieri.',
    'A blizzard cut off three valleys on the Ostravan side. Watch rushed medical permits closely—not everyone carrying vials is a smuggler.'],
  53: ['normal',
    'CONTRABBANDO SUGLI SCI: PATTUGLIE IN ALLERTA', 'SKI SMUGGLING RING: PATROLS ON HIGH ALERT',
    'Scoperti zaini a doppio fondo lungo i sentieri del passo.', 'False-bottom backpacks found along mountain trails.',
    'La gendarmeria alpina segnala carichi di componenti radio nascosti sotto i cappotti pesanti. Confronta sempre il peso sulla bilancia!',
    'Alpine gendarmes report radio parts hidden beneath heavy wool coats. Always check the booth scale weight!'],
  54: ['dawn',
    'TRATTATIVE PER LO SCAMBIO DEI PRIGIONIERI DI GUERRA', 'POW EXCHANGE NEGOTIATIONS BEGIN',
    'Delegazioni di entrambi i Paesi attese al Valico P2.', 'Delegations from both nations expected at Post P2.',
    'Le famiglie dei dispersi della Guerra delle Sei Settimane sperano nel rientro dei propri cari. I diplomatici chiedono corsie preferenziali ma le regole restano rigide.',
    'Families of soldiers missing from the Six-Week War hope for repatriation. Diplomats demand fast lanes while written directives remain strict.'],
  55: ['tank',
    'CONFLITTO SUI CONFINI DEI GHIACCIAI: BLINDATI SULLA STATALE', 'GLACIER BORDER DISPUTE: ARMORED CARS ON THE HIGHWAY',
    'Tensioni sui cippi di confine spostati dalla valanga.', 'Dispute erupts over boundary markers buried by avalanches.',
    'Due colonne corazzate si fronteggiano a un chilometro dal valico. Massima cautela sui sigilli ufficiali.',
    'Two armored columns face off a kilometer from the pass. Exercise extreme caution with official seals.'],
  56: ['dawn',
    'GIORNO DELLO SCAMBIO: CONVOI DELLA CROCE GRIGIA', 'EXCHANGE DAY: GREY CROSS CONVOYS',
    'Prigionieri e osservatori attraversano Passo Drava.', 'Prisoners and observers cross Drava Pass.',
    'Un ufficiale incaricato dello scambio sta per presentarsi allo sportello con una lista incompleta. La sua firma può salvare dodici soldati.',
    'An officer overseeing the swap approaches your booth with incomplete paperwork. His clearance could bring twelve soldiers home.'],
  57: ['normal',
    'FALSI PERMESSI DI MINIERA IN CIRCOLAZIONE', 'FORGED MINING PERMITS IN CIRCULATION',
    'Le miniere di ferro di Brno-Nord denunciano furti di moduli.', 'Brno-North iron mines report stolen blank forms.',
    'Verifica con cura le date di scadenza e i numeri di passaporto su ogni Permesso di Lavoro.',
    'Inspect expiration dates and passport numbers closely on every Work Pass today.'],
  58: ['normal',
    'LA POSTA BLOCCATA DAL GELO: CORRIERI PRIVATI AL VALICO', 'MAIL FROZEN BY BLIZZARD: PRIVATE COURIERS AT THE PASS',
    'I treni postali non salgono al passo da quattro giorni.', 'Mail trains have not climbed the pass in four days.',
    'Cittadini comuni portano pacchi di lettere cucite nelle fodere per i parenti rimasti a valle.',
    'Ordinary citizens carry bundles of letters sewn into coat linings for relatives in the valleys below.'],
  59: ['dawn',
    'GIORNALISTA INDAGA SULLE FOSSE DEL FIUME DRAVA', 'JOURNALIST PROBES DRAVA RIVER WAR GRAVES',
    'Il Ministero di Ostrava ordina il sequestro di pellicole non autorizzate.', 'Ostrava Ministry orders confiscation of unauthorized film.',
    'Le autorità temono uno scandalo internazionale. Usa lo Scanner X se noti anomalie di peso.',
    'Authorities fear an international scandal. Deploy the X-Ray Scanner if you spot weight anomalies.'],
  60: ['normal',
    'TEMPERATURA RECORD A -24°C SUL PASSO', 'RECORD -24°C FREEZE ON THE MOUNTAIN PASS',
    'I rifugi alpini sono al completo.', 'Mountain shelters are packed to capacity.',
    'Il gelo mette a dura prova viaggiatori e guardie. Anche il riscaldamento della tua nuova casa alpina consuma più carbone del previsto.',
    'Bitter cold tests travelers and guards alike. Even heating your alpine quarters burns more coal than expected.'],
  61: ['crowd',
    'ONDATA DI PROFUGHI DAI VILLAGGI SEPOLTI DALLA NEVE', 'WAVE OF REFUGEES FROM SNOWBOUND VILLAGES',
    'Decine di famiglie chiedono asilo temporaneo oltre il passo.', 'Dozens of families seek temporary shelter across the pass.',
    'Tra la folla arrivano anche vecchi volti fuggiti da Valgravia durante la crisi di Krasnograd.',
    'Among the crowd arrive familiar faces who fled Valgravia during the Krasnograd crisis.'],
  62: ['normal',
    'AUDIT A SORPRESA DELLA COMMISSIONE INTERNAZIONALE', 'SURPRISE AUDIT BY INTERNATIONAL COMMISSION',
    'Osservatori neutrali controllano i registri di Passo Drava.', 'Neutral observers review Drava Pass ledgers.',
    'Oggi ogni errore burocratico pesa doppio sulla tua reputazione tra i due governi.',
    'Every clerical mistake today weighs doubly on your standing between both governments.'],
  63: ['normal',
    'GALLERIA FERROVIARIA OSTRUITA: TUTTO IL TRAFFICO SU STRADA', 'RAIL TUNNEL BLOCKED: ALL TRAFFIC DIVERTED TO ROAD',
    'Fine dell\'Atto VI — la coda al Valico P2 si allunga a vista d\'occhio.', 'End of Act VI — the queue at Post P2 stretches out of sight.',
    'Camion, corriere e pellegrini confluiscono sull\'unica strada libera del passo.',
    'Trucks, buses, and travelers funnel onto the last open mountain highway.'],
  64: ['dawn',
    'ATTO VII: LA GRANDE VALANGA DEL SETTORE NORD', 'ACT VII: THE GREAT NORTH SECTOR AVALANCHE',
    'Soccorsi bloccati: servono lasciapassare d\'emergenza.', 'Rescue teams stalled: emergency clearances needed.',
    'Una slavina ha spazzato via il ponte secondario. Il Valico P2 è ora l\'unico collegamento tra Ostrava e il resto del continente.',
    'An avalanche swept away the secondary bridge. Post P2 is now the sole link between Ostrava and the wider continent.'],
  65: ['normal',
    'MERCATO NERO DI CARBONE E GENERI ALIMENTARI', 'BLACK MARKET IN COAL AND RATIONS',
    'Speculatori approfittano dell\'isolamento alpino.', 'Profiteers exploit the mountain isolation.',
    'Diversi commercianti tentano di corrompere gli ispettori pur di passare con documenti scaduti.',
    'Several merchants are offering bribes to slip past the barrier on expired papers.'],
  66: ['normal',
    'SOSTEGNO DI KOLDARIA: CONVOGLIO NAVALE IN ARRIVO A NORD', 'KOLDARIAN SUPPORT: NAVAL CONVOY HEADED NORTH',
    'Voci di una futura ristrutturazione delle dogane portuali.', 'Rumors of an upcoming overhaul of northern port customs.',
    'Gli ispettori più esperti di Passo Drava potrebbero presto essere richiesti anche nei porti del Mar Grigio.',
    'Experienced inspectors from Drava Pass may soon be requisitioned for the Grey Sea ports.'],
  67: ['tank',
    'ALLARME SABOTATORI SULLA DIGA DEL DRAVA', 'SABOTEUR ALERT AT DRAVA HYDROELECTRIC DAM',
    'Rinforzi militari attorno alla centrale elettrica.', 'Military reinforcements surround the power station.',
    'Un gruppo armato minaccia di far saltare le turbine. Controlla i ricercati e usa lo Scanner X senza esitazione!',
    'An armed cell threatens to blow the turbines. Check wanted bulletins and use the X-Ray Scanner without hesitation!'],
  68: ['dawn',
    'CORRIERE DELLA VALANGA: MEDICINALI PER L\'ORFANO TROFIO', 'AVALANCHE COURIER: MEDICINE FOR THE MOUNTAIN ORPHANAGE',
    'Una guida alpina rischia il congelamento per arrivare allo sportello.', 'An alpine guide braves frostbite to reach the booth.',
    'I suoi documenti sono rimasti nella neve, ma lo zaino contiene insulina salvavita.',
    'Their papers were lost in the drift, yet their pack holds life-saving insulin.'],
  69: ['normal',
    'INCHIESTA SULLE TANGENTI IN DOGANA', 'INVESTIGATION INTO CUSTOMS BRIBERY',
    'Due ispettori del turno notturno sono stati arrestati.', 'Two night-shift inspectors arrested.',
    'Il clima in caserma è tesissimo: qualcuno sta facendo nomi per salvarsi.',
    'Tension runs high in the barracks—someone is naming names to save themselves.'],
  70: ['normal',
    'FESTA D\'INVERNO DEI MONTANARI AL CONFINE', 'HIGHLANDERS\' WINTER FESTIVAL AT THE BORDER',
    'Canti e fisarmoniche riscaldano la fila nella neve.', 'Songs and accordions warm the snowbound queue.',
    'Per un giorno il confine sembra quasi un mercato di paese, ma le direttive del Ministero non fanno sconti.',
    'For one day the crossing feels like a village fair, though Ministry directives grant no exceptions.'],
  71: ['dawn',
    'UN VECCHIO AMICO CON UN PASSAPORTO "ALPINO" FATTO A MANO', 'AN OLD FRIEND WITH A HAND-DRAWN "ALPINE" PASSPORT',
    'Anche a 1.800 metri certi viaggiatori non si arrendono mai!', 'Even at 1,800 meters, some travelers never give up!',
    'Le guardie ridono parlando di un tizio con la barba che disegna montagne a pastello sui documenti.',
    'Guards chuckle about a bearded fellow drawing crayon mountains onto homemade papers.'],
  72: ['normal',
    'TRATTATO DEL PASSO DRAVA: FIRMA IMMINENTE', 'DRAVA PASS TREATY: SIGNING IMMINENT',
    'Valgravia e Ostrava vicine alla smilitarizzazione del valico.', 'Valgravia and Ostrava near demilitarization of the pass.',
    'L\'ordine di ritiro delle artiglierie è pronto, ma gli estremisti di entrambe le parti vogliono farlo saltare.',
    'Artillery withdrawal orders are drafted, yet hardliners on both sides aim to derail them.'],
  73: ['normal',
    'TELEGRAMMA CIFRATO DA PORTO VINTERHAVN', 'CODED TELEGRAM FROM PORT VINTERHAVN',
    'Koldaria chiede ispettori veterani per il Terminal Marittimo M9.', 'Koldaria requests veteran inspectors for Maritime Terminal M9.',
    'Si parla di spionaggio navale e cantieri segreti: il tuo nome è già sulla lista dei trasferimenti.',
    'Whispers mention naval espionage and secret shipyards—your name is already on the transfer roster.'],
  74: ['tank',
    'TENTATO ATTENTATO AL CONVOGLIO DEL TRATTATO!', 'ATTACK PLOT AGAINST THE TREATY CONVOY!',
    'Un attentatore vuole colpire il Valico P2 prima della firma!', 'A bomber plans to strike Post P2 before the signing!',
    'Massima allerta oggi allo sportello: controlla ogni peso sospetto con lo Scanner X!',
    'Maximum alert at the booth today: scan every suspicious weight with the X-Ray Scanner!'],
  75: ['crowd',
    'FIRMATO IL TRATTATO DI PASSO DRAVA — ARRIVA L\'ORDINE DI TRASFERIMENTO!', 'DRAVA PASS TREATY SIGNED — TRANSFER ORDERS ARRIVE!',
    'Ultimo turno sulle montagne di Ostrava!', 'Final shift in the mountains of Ostrava!',
    'Le campane suonano in tutta la valle mentre il trattato entra in vigore. A fine turno aprirai la busta sigillata con la tua prossima destinazione internazionale!',
    'Bells ring across the valley as the treaty takes effect. At shift\'s end, open the sealed envelope naming your next international posting!'],

  // ACT VIII & IX: KOLDARIA — TERMINAL PORTUALE M9, VINTERHAVN (Days 76-100)
  76: ['dawn',
    'BENVENUTO A PORTO VINTERHAVN — TERMINAL MARITTIMO M9', 'WELCOME TO PORT VINTERHAVN — MARITIME TERMINAL M9',
    'Inizia il servizio nella gelida Koldaria sul Mar Grigio.', 'Duty begins in icy Koldaria on the Grey Sea.',
    'Navi rompighiaccio, gru d\'acciaio e nebbia salmastra: dal Terminal M9 transitano marinai, ingegneri navali e spie travestite da mercanti.',
    'Icebreakers, steel cranes, and salt fog: sailors, naval engineers, and spies disguised as merchants pour through Terminal M9.'],
  77: ['normal',
    'SCIOPERO AI CANTIERI NAVALI DI VINTERHAVN', 'STRIKE AT VINTERHAVN SHIPYARDS',
    'I portuali chiedono salari migliori e turni sicuri.', 'Dockworkers demand fair pay and safer shifts.',
    'Tensione alle banchine: controlla con rigore i Permessi di Lavoro e i sigilli portuali.',
    'Tension along the piers: inspect Work Passes and harbor seals rigorously.'],
  78: ['normal',
    'FURTO DI PROGETTI AL BACINO SOMMERGIBILI #3', 'BLUEPRINTS STOLEN FROM SUBMARINE DRYDOCK #3',
    'Caccia a microfilm nascosti nei bagagli dei marinai.', 'Hunt for microfilm hidden in sailors\' gear.',
    'La Marina di Koldaria teme una fuga di segreti verso sud. Lo Scanner X oggi è la tua arma più preziosa.',
    'The Koldarian Navy fears secrets leaking south. Your X-Ray Scanner is your sharpest tool today.'],
  79: ['dawn',
    'NAVE MERCANTILE IN QUARANTENA: ALLERTA VACCINI', 'FREIGHTER UNDER QUARANTINE: VACCINE ALERT',
    'Due marinai sbarcati con febbre alta al Molo 4.', 'Two sailors landed with high fever at Pier 4.',
    'L\'Autorità Portuale impone controlli vaccinali strettissimi su tutti gli equipaggi.',
    'Port Authority imposes strict vaccination checks on all incoming crews.'],
  80: ['normal',
    'CONTRABBANDO DI AMBRA E VALUTA ESTERA', 'AMBER AND FOREIGN CURRENCY SMUGGLING',
    'I doganieri hanno intercettato casse nascoste sotto il pesce congelato.', 'Customs seized crates hidden beneath frozen fish.',
    'Aspettati offerte di tangenti molto generose da mercanti "rispettabili".',
    'Expect generous bribe offers from "respectable" shipping brokers.'],
  81: ['normal',
    'LA NEBBIA DEL MAR GRIGIO BLOCCA I TRAGHETTI', 'GREY SEA FOG HALTS FERRY TRAFFIC',
    'Centinaia di passeggeri fermi al Terminal M9.', 'Hundreds of passengers stranded at Terminal M9.',
    'Molti permessi rischiano di scadere proprio mentre i viaggiatori attendono in coda.',
    'Many entry permits risk expiring right while travelers wait in line.'],
  82: ['dawn',
    'SEGNALE RADIO IN CODICE DAL FARO ABBANDONATO', 'CODED RADIO SIGNAL FROM THE ABANDONED LIGHTHOUSE',
    'Le Lanterne hanno aperto una rotta marittima verso il nord?', 'Have the Lanterns opened a northern sea route?',
    'Un peschereccio fantasma è stato avvistato a luci spente fuori dal porto.',
    'A dark trawler was spotted running without lights outside the harbor.'],
  83: ['normal',
    'L\'INGEGNERE DEI SOMMERGIBILI CHIEDE ASILO', 'SUBMARINE ENGINEER SEEKS ASYLUM',
    'Un tecnico navale tenta di fuggire con i propri familiari.', 'A naval engineer tries to flee with family.',
    'Se si presenterà al Terminal M9, la tua decisione peserà sugli equilibri dell\'intero Mar Grigio.',
    'Should he appear at Terminal M9, your stamp will tip the balance across the Grey Sea.'],
  84: ['tank',
    'CACCIATORPEDINIERE IN RADA: ESERCITAZIONE O BLOCCO?', 'DESTROYER IN THE HARBOR: DRILL OR BLOCKADE?',
    'Sirene navali risuonano per tutta Vinterhavn.', 'Naval sirens echo across Vinterhavn.',
    'Embargo improvviso e lista ricercati aggiornata all\'alba.',
    'Sudden embargo and updated wanted list issued at dawn.'],
  85: ['normal',
    'IL MISTERO DEI PASSAPORTI DUPLICATI DEL CONSOLATO', 'MYSTERY OF DUPLICATED CONSULATE PASSPORTS',
    'Due viaggiatori con lo stesso numero di serie arrestati ieri.', 'Two travelers with identical serial numbers detained yesterday.',
    'Confronta sempre nome e numero di passaporto tra tutti i documenti sulla scrivania!',
    'Always cross-check names and passport numbers across every paper on your desk!'],
  86: ['normal',
    'TEMPESTA DI GHIACCIO: LE GRU DEL PORTO SI FERMANO', 'ICE STORM HALTS HARBOR CRANES',
    'Ondata polare su tutta la costa di Koldaria.', 'Polar blast strikes Koldaria\'s coast.',
    'Le navi restano intrappolate nel ghiaccio mentre il traffico di terra esplode.',
    'Vessels sit locked in sea ice while overland border traffic surges.'],
  87: ['dawn',
    'CONFERENZA SEGRETA DEI SERVIZI A VINTERHAVN', 'SECRET INTELLIGENCE SUMMIT IN VINTERHAVN',
    'Agenti di tutte e sei le nazioni si incrociano al Terminal M9.', 'Agents from all six nations cross paths at Terminal M9.',
    'Dietro ogni sorriso diplomatico potrebbe nascondersi un doppio gioco.',
    'Behind every diplomatic smile may hide a double game.'],
  88: ['normal',
    'FINE DELL\'ATTO VIII: LA RETE DI "FROST" RIEMERGE', 'END OF ACT VIII: "FROST\'S" NETWORK RESURFACES',
    'Vecchie spie del Ponte Grigio tornano a muoversi nei porti.', 'Old Grey Bridge spies stir again in the shipyards.',
    'I dossier di Krasnograd e quelli di Vinterhavn si intrecciano: il passato bussa allo sportello.',
    'Dossiers from Krasnograd and Vinterhavn collide—the past knocks at your window.'],
  89: ['dawn',
    'ATTO IX: IL CORRIERE DEL GHIACCIO', 'ACT IX: THE ICE COURIER',
    'Un agente doppiogiochista sta per attraversare il Terminal M9.', 'A double agent is about to cross Terminal M9.',
    'Porta con sé documenti quasi perfetti... e un segreto che riguarda il tuo vecchio incarico a Valgravia.',
    'They carry near-flawless papers—and a secret tied to your old posting in Valgravia.'],
  90: ['normal',
    'TENSIONI A SUD: CRISI DEL PETROLIO IN TARKISTAN', 'TENSIONS SOUTH: OIL CRISIS IN TARKISTAN',
    'Carovane armate lungo la frontiera desertica di Forte Sabbia.', 'Armed caravans mass along Tarkistan\'s Fort Sand border.',
    'Le capitali discutono l\'invio di ispettori internazionali verso il deserto meridionale.',
    'Capitals debate deploying veteran international inspectors to the southern desert frontier.'],
  91: ['normal',
    'NAVE OSPEDALE IN ARRIVO AL MOLO 1', 'HOSPITAL SHIP DOCKS AT PIER 1',
    'Volontari e medici da Solennya portano vaccini e viveri.', 'Volunteers and doctors from Solennya bring vaccines and food.',
    'La burocrazia doganale rallenta lo sbarco dei medicinali.',
    'Customs red tape slows unloading of critical medical supplies.'],
  92: ['crowd',
    'MARCIA DEI PORTUALI CON LE FIACCOLE SUL MOLO', 'DOCKWORKERS\' TORCHLIGHT MARCH ALONG THE PIER',
    'Migliaia di operai chiedono la fine della censura marittima.', 'Thousands of workers demand an end to maritime censorship.',
    'La fila davanti al Terminal M9 è agitata ma pacifica.',
    'The queue outside Terminal M9 is restless yet peaceful.'],
  93: ['normal',
    'ISPEZIONE A SORPRESA DELL\'AMMIRAGLIATO', 'SURPRISE ADMIRALTY INSPECTION',
    'Controllo severo su sigilli, visti e bollettini ricercati.', 'Strict audit on seals, visas, and wanted bulletins.',
    'Ogni timbro sbagliato oggi attira l\'attenzione diretta del comando portuale.',
    'Every wrong stamp today draws direct scrutiny from Harbor Command.'],
  94: ['dawn',
    'LA NAVE DELLE LANTERNE SALPA STANOTTE!', 'THE LANTERN VESSEL SAILS TONIGHT!',
    'Un capitano coraggioso tenta di imbarcare trenta rifugiati politici.', 'A daring captain plans to board thirty political refugees.',
    'Il Capitano passerà dal Terminal M9 con un manifesto alterato. Aiutarlo o fermarlo cambierà il destino di trenta vite.',
    'The Captain will pass through Terminal M9 with an altered manifest. Helping or stopping him will decide thirty lives.'],
  95: ['normal',
    'ROTTA APERTA TRA I GHIACCI: LA NAVE SCOMPARE NELLA NEBBIA', 'CHANNEL THROUGH THE ICE: SHIP VANISHES INTO THE FOG',
    'Le motovedette rientrano in porto a mani vuote o con prigionieri.', 'Patrol boats return to port either empty-handed or with captives.',
    'In città non si parla d\'altro mentre il vento del nord spazza le banchine.',
    'The whole city whispers about last night as northern winds sweep the docks.'],
  96: ['tank',
    'EMERGENZA AL CONFINE MERIDIONALE: FORTE SABBIA CHIAMA RINFORZI', 'SOUTHERN BORDER EMERGENCY: FORT SAND CALLS FOR VETERANS',
    'Il Consiglio delle Frontiere prepara nuovi trasferimenti.', 'The Border Council drafts new reassignments.',
    'Solo gli ispettori sopravvissuti a Valgravia, Ostrava e Koldaria hanno i nervi per il deserto di Tarkistan.',
    'Only inspectors who survived Valgravia, Ostrava, and Koldaria have the nerves for Tarkistan\'s desert.'],
  97: ['normal',
    'COMMERCIANTI DI ARMI TRAVESTITI DA ARCHEOLOGI', 'ARMS DEALERS DISGUISED AS ARCHAEOLOGISTS',
    'Passaporti esotici e casse sospette al controllo.', 'Exotic passports and suspicious crates at customs.',
    'Non fidarti delle apparenze: controlla città di emissione e Scanner X.',
    'Never trust appearances: verify issuing cities and X-Ray scans.'],
  98: ['dawn',
    'VERTICE DEI SEI CONFINI A VINTERHAVN', 'SUMMIT OF THE SIX BORDERS IN VINTERHAVN',
    'Ambasciatori di tutte le nazioni arrivano al porto per un accordo storico.', 'Ambassadors from all six nations arrive for a historic accord.',
    'La sicurezza è ai massimi livelli: un solo sabotatore può mandare all\'aria mesi di diplomazia.',
    'Security is at peak alert: a single saboteur could shatter months of diplomacy.'],
  99: ['crowd',
    'L\'INVIATO DEL VERTICE AL TERMINAL M9', 'THE SUMMIT ENVOY AT TERMINAL M9',
    'Un diplomatico chiave arriva con documenti incompleti per un errore dell\'ambasciata.', 'A key diplomat arrives with incomplete papers due to an embassy blunder.',
    'Le regole dicono una cosa, la pace del continente ne dice un\'altra.',
    'The rulebook says one thing; continental peace says another.'],
  100: ['crowd',
    'CENTESIMO GIORNO DI SERVIZIO: IL DISCORSO DEL PORTO E NUOVI ORIZZONTI!', 'HUNDREDTH DAY OF DUTY: HARBOR ADDRESS & NEW HORIZONS!',
    'Un traguardo leggendario nella carriera di frontiera — ma il viaggio continua verso sud!', 'A legendary milestone in your border career—yet the journey continues south!',
    'Hai resistito a Krasnograd, Passo Drava e Porto Vinterhavn. A fine turno riceverai il tuo grado da Ispettore Veterano e l\'Ordine di Trasferimento per la Dogana del Deserto di Tarkistan — e oltre, all\'infinito!',
    'You endured Krasnograd, Drava Pass, and Port Vinterhavn. At shift\'s end, receive your Veteran Inspector commendation and Transfer Orders to Tarkistan\'s Desert Customs—and endlessly beyond!']
};

export function getNewspaperForDay(day, rules, story) {
  const lang = getLang();
  const dateStr = formatDate(rules.todayDate);
  const act = getActInfo(day);
  const posting = getPostingForDay(day);

  const row = NEWSPAPERS_50[day];
  if (row) {
    const [mood, hIt, hEn, sIt, sEn, bIt, bEn] = row;
    return {
      day,
      dateStr,
      mood,
      actTitle: act.title,
      paperName: posting.paperName,
      postingName: posting.shortName,
      headline: lang === 'it' ? hIt : hEn,
      subhead: lang === 'it' ? sIt : sEn,
      body: lang === 'it' ? bIt : bEn,
      edition: lang === 'it'
        ? `${posting.shortIt.toUpperCase()} • ${act.title} • GIORNO ${day}`
        : `${posting.shortEn.toUpperCase()} • ${act.title} • DAY ${day}`
    };
  }

  // Infinite Day 101+ regional procedural newspapers tailored to current Posting & daily rules!
  const bannedNames = (rules.bannedNations || []).map((id) => getNationById(id).name).join(', ');
  const outbreakNames = (rules.outbreakNations || []).map((id) => getNationById(id).name).join(', ');
  const moods = ['normal', 'dawn', 'crowd', 'tank'];
  const mood = moods[day % moods.length];
  const dayInPosting = ((day - 51) % 25) + 1;

  const themesIt = [
    [`ALLERTA DOGANA A ${posting.shortIt.toUpperCase()}: CAROVANE E CONTROLLI`, 'Nuovi flussi di viaggiatori mettono sotto pressione lo sportello.'],
    [`TRATTATIVE DI FRONTIERA IN ${posting.eastLabel}: DIPLOMATICI IN TRANSITO`, 'Osservatori esteri attraversano il varco sotto scorta armata.'],
    [`RETATA ANTI-CONTRABBANDO A ${posting.shortIt.toUpperCase()}`, 'Le guardie segnalano doppi fondi e sigilli clonati tra i viaggiatori.'],
    [`TEMPESTA STAGIONALE SUL CONFINE DI ${posting.eastLabel}`, 'Code lunghe all\'orizzonte e permessi vicini alla scadenza.'],
    [`VOCI DI TRASFERIMENTI E NUOVI ACCORDI TRA LE SEI NAZIONI`, 'Il Consiglio delle Frontiere aggiorna le direttive del settore.']
  ];
  const themesEn = [
    [`CUSTOMS ALERT AT ${posting.shortEn.toUpperCase()}: HEAVY TRAFFIC`, 'Fresh waves of travelers put pressure on the inspection booth.'],
    [`BORDER TALKS IN ${posting.eastLabel}: ENVOYS IN TRANSIT`, 'Foreign observers cross the checkpoint under armed escort.'],
    [`ANTI-SMUGGLING SWEEP AT ${posting.shortEn.toUpperCase()}`, 'Guards report false linings and cloned seals among entrants.'],
    [`SEASONAL STORM HITS ${posting.eastLabel} FRONTIER`, 'Long queues on the horizon and permits nearing expiration.'],
    [`NEW REASSIGNMENTS & ACCORDS AMONG THE SIX NATIONS`, 'The Border Council updates regional security directives.']
  ];
  const themeIdx = (day + posting.id.length) % themesIt.length;

  let headlineIt = bannedNames
    ? `TENSIONI CON ${bannedNames.toUpperCase()}: ${posting.shortIt.toUpperCase()} IN ALLERTA`
    : themesIt[themeIdx][0];
  let headlineEn = bannedNames
    ? `TENSIONS WITH ${bannedNames.toUpperCase()}: ${posting.shortEn.toUpperCase()} ON ALERT`
    : themesEn[themeIdx][0];
  let subIt = themesIt[themeIdx][1];
  let subEn = themesEn[themeIdx][1];

  if (dayInPosting === 1) {
    headlineIt = `NUOVA SEDE: INIZIA IL SERVIZIO A ${posting.shortIt.toUpperCase()}!`;
    headlineEn = `NEW POSTING: DUTY BEGINS AT ${posting.shortEn.toUpperCase()}!`;
    subIt = `Giorno 1 dell'incarico internazionale in ${posting.eastLabel}.`;
    subEn = `Day 1 of your international assignment in ${posting.eastLabel}.`;
  } else if (dayInPosting === 25) {
    headlineIt = `ULTIMO TURNO A ${posting.shortIt.toUpperCase()}: NUOVO TRASFERIMENTO IN ARRIVO!`;
    headlineEn = `FINAL SHIFT AT ${posting.shortEn.toUpperCase()}: NEW TRANSFER ORDERS INCOMING!`;
    subIt = 'A fine turno si aprirà la busta sigillata con la prossima frontiera.';
    subEn = 'At shift\'s end, open the sealed envelope for your next frontier.';
  }

  const bodyIt = [
    bannedNames ? `Embargo attivo oggi sui cittadini di ${bannedNames}.` : '',
    outbreakNames ? `Allerta sanitaria da ${outbreakNames}: richiesto vaccino ${rules.requiredVaccine}.` : '',
    rules.wanted?.length ? `Segnalati ${rules.wanted.length} latitanti nella zona di ${posting.shortIt}.` : '',
    `Turno ${dayInPosting}/25 dell'incarico presso ${posting.shortIt}. Mantieni la vigilanza: la storia delle frontiere non si ferma mai.`
  ].filter(Boolean).join(' ');

  const bodyEn = [
    bannedNames ? `Embargo active today on citizens of ${bannedNames}.` : '',
    outbreakNames ? `Health alert from ${outbreakNames}: ${rules.requiredVaccine} vaccine required.` : '',
    rules.wanted?.length ? `${rules.wanted.length} fugitives reported near ${posting.shortEn}.` : '',
    `Shift ${dayInPosting}/25 at ${posting.shortEn}. Stay sharp—the frontier chronicle never ends.`
  ].filter(Boolean).join(' ');

  return {
    day,
    dateStr,
    mood,
    actTitle: act.title,
    paperName: posting.paperName,
    postingName: posting.shortName,
    headline: lang === 'it' ? headlineIt : headlineEn,
    subhead: lang === 'it' ? subIt : subEn,
    body: lang === 'it' ? bodyIt : bodyEn,
    edition: lang === 'it'
      ? `${posting.shortIt.toUpperCase()} • ${act.title} • GIORNO ${day}`
      : `${posting.shortEn.toUpperCase()} • ${act.title} • DAY ${day}`
  };
}

// Memorable recurring & iconic faces
const FACES = {
  tomas: { sex: 'M', skinIdx: 0, faceShape: 0, hairStyle: 1, hairColor: '#5e4028', eyeStyle: 3, browStyle: 0, noseStyle: 0, mouthStyle: 1, facialHair: 1, glasses: 0, hat: 3, hatColor: '#263442', coatColor: '#394238', scar: 0, wrinkles: false, lipstick: false },
  clara: { sex: 'F', skinIdx: 0, faceShape: 0, hairStyle: 8, hairColor: '#8a5d34', eyeStyle: 2, browStyle: 3, noseStyle: 0, mouthStyle: 1, facialHair: 0, glasses: 0, hat: 4, hatColor: '#522b2b', coatColor: '#4a3a32', scar: 0, wrinkles: false, lipstick: false },
  viktor: { sex: 'M', skinIdx: 2, faceShape: 2, hairStyle: 2, hairColor: '#1f1a17', eyeStyle: 1, browStyle: 2, noseStyle: 1, mouthStyle: 3, facialHair: 3, glasses: 1, hat: 2, hatColor: '#2a2d28', coatColor: '#303338', scar: 1, wrinkles: true, lipstick: false },
  elena: { sex: 'F', skinIdx: 1, faceShape: 2, hairStyle: 7, hairColor: '#1f1a17', eyeStyle: 0, browStyle: 1, noseStyle: 0, mouthStyle: 0, facialHair: 0, glasses: 2, hat: 0, hatColor: '#2a2d28', coatColor: '#2c3a4a', scar: 0, wrinkles: false, lipstick: true },
  vekler: { sex: 'M', skinIdx: 5, faceShape: 1, hairStyle: 5, hairColor: '#6e6d68', eyeStyle: 1, browStyle: 1, noseStyle: 3, mouthStyle: 3, facialHair: 2, glasses: 0, hat: 1, hatColor: '#2a2d28', coatColor: '#523434', scar: 2, wrinkles: true, lipstick: false },
  mira: { sex: 'F', skinIdx: 1, faceShape: 0, hairStyle: 9, hairColor: '#3a2a1e', eyeStyle: 0, browStyle: 0, noseStyle: 0, mouthStyle: 2, facialHair: 0, glasses: 1, hat: 0, hatColor: '#2a2d28', coatColor: '#3e4d4a', scar: 0, wrinkles: false, lipstick: false },
  frost: { sex: 'M', skinIdx: 0, faceShape: 1, hairStyle: 0, hairColor: '#a3a29c', eyeStyle: 1, browStyle: 2, noseStyle: 1, mouthStyle: 3, facialHair: 0, glasses: 3, hat: 2, hatColor: '#263442', coatColor: '#303338', scar: 3, wrinkles: true, lipstick: false },
  milo: { sex: 'M', skinIdx: 1, faceShape: 3, hairStyle: 6, hairColor: '#5e4028', eyeStyle: 2, browStyle: 1, noseStyle: 2, mouthStyle: 2, facialHair: 2, glasses: 0, hat: 2, hatColor: '#45382c', coatColor: '#5c4632', scar: 0, wrinkles: true, lipstick: false },
  sofia: { sex: 'F', skinIdx: 5, faceShape: 0, hairStyle: 10, hairColor: '#b88b4a', eyeStyle: 2, browStyle: 3, noseStyle: 0, mouthStyle: 2, facialHair: 0, glasses: 0, hat: 0, hatColor: '#2a2d28', coatColor: '#3d3347', scar: 0, wrinkles: false, lipstick: true },
  konrad: { sex: 'M', skinIdx: 0, faceShape: 2, hairStyle: 0, hairColor: '#8a5d34', eyeStyle: 3, browStyle: 0, noseStyle: 0, mouthStyle: 1, facialHair: 0, glasses: 0, hat: 3, hatColor: '#2a2d28', coatColor: '#394238', scar: 0, wrinkles: false, lipstick: false },
  reinhard: { sex: 'M', skinIdx: 1, faceShape: 0, hairStyle: 3, hairColor: '#3a2a1e', eyeStyle: 0, browStyle: 1, noseStyle: 1, mouthStyle: 0, facialHair: 1, glasses: 1, hat: 0, hatColor: '#2a2d28', coatColor: '#4a4736', scar: 0, wrinkles: false, lipstick: false },
  blanc: { sex: 'M', skinIdx: 5, faceShape: 3, hairStyle: 2, hairColor: '#a3a29c', eyeStyle: 1, browStyle: 1, noseStyle: 2, mouthStyle: 3, facialHair: 2, glasses: 2, hat: 0, hatColor: '#2a2d28', coatColor: '#2c3a4a', scar: 0, wrinkles: true, lipstick: false },
  nadia: { sex: 'F', skinIdx: 5, faceShape: 3, hairStyle: 9, hairColor: '#a3a29c', eyeStyle: 3, browStyle: 0, noseStyle: 0, mouthStyle: 2, facialHair: 0, glasses: 2, hat: 4, hatColor: '#4d4a3a', coatColor: '#4a3a32', scar: 0, wrinkles: true, lipstick: false },
  jozef: { sex: 'M', skinIdx: 2, faceShape: 2, hairStyle: 4, hairColor: '#6e6d68', eyeStyle: 3, browStyle: 2, noseStyle: 3, mouthStyle: 1, facialHair: 4, glasses: 0, hat: 2, hatColor: '#2a2d28', coatColor: '#303338', scar: 0, wrinkles: true, lipstick: false },
  zeman: { sex: 'M', skinIdx: 0, faceShape: 2, hairStyle: 6, hairColor: '#a3a29c', eyeStyle: 3, browStyle: 1, noseStyle: 1, mouthStyle: 1, facialHair: 4, glasses: 2, hat: 0, hatColor: '#2a2d28', coatColor: '#394238', scar: 1, wrinkles: true, lipstick: false },
  samira: { sex: 'F', skinIdx: 3, faceShape: 0, hairStyle: 12, hairColor: '#1f1a17', eyeStyle: 2, browStyle: 3, noseStyle: 0, mouthStyle: 1, facialHair: 0, glasses: 0, hat: 4, hatColor: '#263442', coatColor: '#3e4d4a', scar: 0, wrinkles: false, lipstick: false },
  sato: { sex: 'M', skinIdx: 1, faceShape: 0, hairStyle: 1, hairColor: '#1f1a17', eyeStyle: 1, browStyle: 0, noseStyle: 0, mouthStyle: 0, facialHair: 2, glasses: 2, hat: 0, hatColor: '#2a2d28', coatColor: '#303338', scar: 0, wrinkles: true, lipstick: false },
  pilot: { sex: 'M', skinIdx: 1, faceShape: 1, hairStyle: 0, hairColor: '#3a2a1e', eyeStyle: 1, browStyle: 2, noseStyle: 1, mouthStyle: 3, facialHair: 1, glasses: 0, hat: 1, hatColor: '#263442', coatColor: '#2c3a4a', scar: 2, wrinkles: false, lipstick: false },
  daria: { sex: 'F', skinIdx: 0, faceShape: 0, hairStyle: 8, hairColor: '#8c3323', eyeStyle: 2, browStyle: 0, noseStyle: 0, mouthStyle: 0, facialHair: 0, glasses: 0, hat: 3, hatColor: '#522b2b', coatColor: '#3d3347', scar: 0, wrinkles: false, lipstick: true },
  assassin: { sex: 'M', skinIdx: 2, faceShape: 1, hairStyle: 4, hairColor: '#1f1a17', eyeStyle: 1, browStyle: 2, noseStyle: 3, mouthStyle: 3, facialHair: 3, glasses: 3, hat: 3, hatColor: '#2a2d28', coatColor: '#303338', scar: 1, wrinkles: true, lipstick: false }
};

function buildStoryTraveler(cfg, rules) {
  const today = rules.todayDate;
  const lang = getLang();
  const nation = getNationById(cfg.nationId);
  const isForeign = nation.id !== 'VALGRAVIA';
  const sex = cfg.trueSex || cfg.face.sex;
  const height = cfg.height || (sex === 'M' ? 178 : 166);
  const weight = cfg.weight || (sex === 'M' ? 76 : 58);

  const exp = addDays(today, cfg.expiredDays ? -cfg.expiredDays : 240);
  const passport = {
    type: 'passport',
    isFakeHandDrawn: !!cfg.isFakeHandDrawn,
    nationId: nation.id,
    nationName: nation.name,
    name: cfg.name,
    dob: cfg.dob || '14.05.1949',
    sex: cfg.passportSex || sex,
    issuingCity: cfg.issuingCity || nation.cities[0],
    expiryDate: exp,
    expiryStr: formatDate(exp),
    passportNo: cfg.passportNo || `${nation.code.slice(0, 2)}7S-401K`,
    photoFace: cfg.photoFace || cfg.face,
    stamp: null
  };

  const documents = [passport];

  if (isForeign && rules.requireEntryPermit && !cfg.omitPermit) {
    const enterBy = addDays(today, cfg.permitExpiredDays ? -cfg.permitExpiredDays : 18);
    documents.push({
      type: 'entry_permit',
      name: cfg.permitName || cfg.name,
      passportNo: cfg.permitNo || passport.passportNo,
      purpose: cfg.purpose || 'VISIT',
      durationIdx: cfg.durationIdx ?? 1,
      enterByDate: enterBy,
      enterByStr: formatDate(enterBy),
      seal: cfg.forgedSeal ? FORGED_SEALS[0] : OFFICIAL_SEALS[0]
    });
  }

  const needsId = rules.requireIdCardForAll || (!isForeign && rules.requireIdCardForCitizens);
  if ((needsId || cfg.forceIdCard) && !cfg.omitIdCard) {
    documents.push({
      type: 'id_card',
      name: cfg.name,
      dob: passport.dob,
      sex,
      district: isForeign ? nation.cities[0] : 'Krasnograd-Est',
      height,
      weight
    });
  }

  if (rules.outbreakNations.includes(nation.id) && rules.requiredVaccine && !cfg.omitVaccine) {
    documents.push({
      type: 'vaccine_cert',
      name: cfg.name,
      passportNo: passport.passportNo,
      vaccines: [rules.requiredVaccine, 'POLIO-V'],
      seal: OFFICIAL_SEALS[0]
    });
  }

  if (cfg.secretNote) {
    documents.push({
      type: 'secret_note',
      noteId: cfg.secretNote.noteId || `note_${cfg.storyId || rules.day}`,
      targetDay: cfg.secretNote.targetDay ?? rules.day,
      targetStoryId: cfg.secretNote.targetStoryId || cfg.storyId || null,
      titleIt: cfg.secretNote.titleIt,
      titleEn: cfg.secretNote.titleEn,
      bodyIt: cfg.secretNote.bodyIt,
      bodyEn: cfg.secretNote.bodyEn
    });
  }

  let wantedRef = null;
  if (cfg.wantedObj) {
    wantedRef = { ...cfg.wantedObj, storyOnly: true, appeared: true };
    if (!rules.wanted.some((w) => w.id === wantedRef.id)) {
      rules.wanted.unshift(wantedRef);
    }
  }

  const discrepancies = [...(cfg.discrepancies || [])];
  let requiredAction = cfg.requiredAction;
  if (!requiredAction) {
    if (discrepancies.some((d) => d.type === 'wanted_criminal')) requiredAction = 'DETAIN';
    else if (discrepancies.some((d) => ['invalid_city', 'fake_nation', 'photo_mismatch', 'sex_mismatch', 'permit_id_mismatch', 'permit_name_mismatch', 'forged_seal', 'contraband'].includes(d.type))) {
      requiredAction = 'DETAIN_OR_DENY';
    } else if (discrepancies.length > 0) {
      requiredAction = 'DENY';
    } else {
      requiredAction = 'APPROVE';
    }
  }

  if (requiredAction === 'APPROVE' && rules.bannedNations.includes(nation.id)) {
    discrepancies.push({ type: 'banned_nation', reasonKey: 'disc_banned_nation', expectedAction: 'DENY' });
    requiredAction = 'DENY';
  }

  return {
    seqId: 9000 + (cfg.seqOffset || 1),
    storyId: cfg.storyId,
    storyTag: lang === 'it' ? cfg.tagIt : cfg.tagEn,
    storyGreeting: cfg.greeting,
    rewardGift: cfg.rewardGift || 0,
    isMilo: !!cfg.isMilo,
    isWanted: !!wantedRef,
    wantedRef,
    isPlea: !!cfg.isPlea,
    hasBribe: !!cfg.bribeAmount,
    bribeAmount: cfg.bribeAmount || 0,
    bribeOffered: false,
    bribeAccepted: false,
    voicePitch: cfg.pitch || (sex === 'M' ? 145 : 255),
    trueSex: sex,
    trueFace: cfg.face,
    trueHeight: height,
    trueWeight: cfg.hasContraband ? weight + 13 : weight,
    hasContraband: !!cfg.hasContraband,
    contrabandType: cfg.contrabandType || null,
    benignItem: cfg.benignItem || null,
    pocketDocs: cfg.pocketDocs || [],
    scanned: false,
    interrogated: false,
    purpose: cfg.purpose || 'VISIT',
    nationId: nation.id,
    documents,
    discrepancies,
    requiredAction
  };
}

const NEW_RULE_TUTORIALS = {
  1: {
    it: 'ADDESTRAMENTO BASE: apri il LIBRO DEL REGOLAMENTO (R) per le città valide. Controlla scadenza, foto, sesso e città su ogni passaporto (usa ISPEZIONA [I] per confrontare due dati). Poi apri TIMBRI (S), timbra APPROVATO o NEGATO e premi RESTITUISCI DOCUMENTI. Prova subito sul mio lasciapassare!',
    en: 'BASIC TRAINING: open the RULEBOOK (R) for valid cities. Check expiry, photo, sex, and city on each passport (use INSPECT [I] to compare two fields). Then open STAMPS (S), stamp APPROVED or DENIED, and click RETURN DOCUMENTS. Practice on my pass now!'
  },
  2: {
    it: 'NUOVO CONTROLLO DA OGGI — PERMESSO D\'INGRESSO: tutti gli stranieri devono presentarlo insieme al passaporto. Verifica che NOME, NUMERO PASSAPORTO e SCADENZA combacino! Se manca un foglio, clicca CHIEDI DOC. (Q) prima di respingere: a volte lo dimenticano in tasca.',
    en: 'NEW CHECK STARTING TODAY — ENTRY PERMIT: all foreign travelers must present one alongside their passport. Verify NAME, PASSPORT NO., and EXPIRY match! If a paper is missing, click ASK DOC (Q) first: sometimes they left it in their pocket.'
  },
  3: {
    it: 'NUOVI CONTROLLI DA OGGI — EMBARGO & RICERCATI: respingi tutti i cittadini delle nazioni sotto EMBARGO. Inoltre controlla la scheda RICERCATI nel libro: se riconosci un latitante allo sportello, premi subito ARRESTA! La serranda si abbasserà per proteggerti e riceverai un premio.',
    en: 'NEW CHECKS STARTING TODAY — EMBARGO & WANTED: deny everyone from embargoed nations. Also check the WANTED tab in your rulebook: if you recognize a fugitive, hit DETAIN immediately! The shutter will drop for your safety and you earn a bounty.'
  },
  4: {
    it: 'NUOVI CONTROLLI DA OGGI — CARTA D\'IDENTITÀ, BILANCIA & SCANNER X: i cittadini di Valgravia devono avere la Carta d\'Identità. Confronta ALTEZZA e PESO con la BILANCIA: se il peso reale supera molto quello sul documento, usa SCANNER X (X) per scovare contrabbando e ARRESTA il colpevole!',
    en: 'NEW CHECKS STARTING TODAY — ID CARD, SCALE & X-RAY SCANNER: Valgravia citizens need an ID Card. Compare HEIGHT and WEIGHT against your SCALE: if actual weight is much higher, run X-RAY SCAN (X) to expose hidden contraband and DETAIN the smuggler!'
  },
  5: {
    it: 'NUOVI CONTROLLI DA OGGI — VACCINI & LAVORO: chi arriva da nazioni in emergenza sanitaria deve esibire il CERTIFICATO VACCINALE col vaccino obbligatorio di oggi. Chi entra per motivo LAVORO deve inoltre avere un PERMESSO DI LAVORO valido!',
    en: 'NEW CHECKS STARTING TODAY — VACCINES & WORK PASS: entrants from outbreak nations need a VACCINATION CERTIFICATE with today\'s required vaccine. Anyone entering for WORK must also carry a valid WORK PASS!'
  },
  6: {
    it: 'NUOVO CONTROLLO DA OGGI — SIGILLI FALSIFICATI: girano falsari esperti! Controlla sempre il SIGILLO in basso su Permessi d\'Ingresso e Certificati Vaccinali: deve riportare un sigillo ufficiale del Ministero (non una copia alterata). Puoi respingere o ARRESTARE chi usa falsi!',
    en: 'NEW CHECK STARTING TODAY — FORGED SEALS: skilled forgers are active! Always inspect the SEAL at the bottom of Entry Permits and Vaccination Certificates—it must be an official Ministry seal. You may DENY or DETAIN anyone carrying forged papers!'
  },
  7: {
    it: 'NUOVA DISPOSIZIONE DA OGGI — CARTA D\'IDENTITÀ PER TUTTI: nei giorni dispari come oggi la Carta d\'Identità è obbligatoria per TUTTI i viaggiatori (anche stranieri). Controlla sempre peso e altezza sulla bilancia!',
    en: 'NEW DIRECTIVE STARTING TODAY — ID CARD FOR ALL: on odd days like today, an Identity Card is mandatory for EVERYONE (including foreigners). Always double-check weight and height on your scale!'
  },
  8: {
    it: 'NUOVA DISPOSIZIONE DA OGGI — BLOCCO ASSUNZIONI: nei giorni di blocco lavoro come oggi, il Ministero sospende tutti gli ingressi per motivo LAVORO! Respingi chiunque voglia entrare per lavorare, anche se i documenti sembrano in regola.',
    en: 'NEW DIRECTIVE STARTING TODAY — WORK FREEZE: on work-ban days like today, the Ministry suspends all WORK entries! Deny anyone entering for work, even if their papers look valid.'
  }
};

function buildDailyRulesSummary(day, rules, lang) {
  if (NEW_RULE_TUTORIALS[day]) {
    const tut = NEW_RULE_TUTORIALS[day][lang] || NEW_RULE_TUTORIALS[day].it;
    if (day === 1) return tut;
    // Append a concise list of today's active nations/wanted/vaccine right after the new-rule tutorial!
    const quick = [];
    if (rules.bannedNations.length > 0) {
      const names = rules.bannedNations.map((id) => getNationById(id).name.toUpperCase()).join(', ');
      quick.push(lang === 'it' ? `EMBARGO: ${names}` : `EMBARGO: ${names}`);
    }
    if (rules.outbreakNations.length > 0 && rules.requiredVaccine) {
      const names = rules.outbreakNations.map((id) => getNationById(id).name.toUpperCase()).join(', ');
      quick.push(lang === 'it' ? `VACCINO ${rules.requiredVaccine}: ${names}` : `${rules.requiredVaccine} VAX: ${names}`);
    }
    if (rules.wanted.length > 0) {
      quick.push(lang === 'it' ? `${rules.wanted.length} RICERCATI` : `${rules.wanted.length} WANTED`);
    }
    return quick.length > 0 ? `${tut} [${quick.join(' • ')}]` : tut;
  }

  const parts = [];

  if (rules.citizensOnlyToday) {
    parts.push(lang === 'it'
      ? 'EMBARGO TOTALE STRANIERI: oggi entrano SOLO cittadini di Valgravia (e diplomatici)'
      : 'TOTAL FOREIGN EMBARGO: ONLY Valgravia citizens (and diplomats) admitted today');
  } else if (rules.bannedNations.length > 0) {
    const names = rules.bannedNations.map((id) => getNationById(id).name.toUpperCase()).join(', ');
    parts.push(lang === 'it' ? `EMBARGO su ${names} (respingere tutti)` : `EMBARGO on ${names} (deny all)`);
  }
  if (Array.isArray(rules.bannedPurposes) && rules.bannedPurposes.length > 0) {
    rules.bannedPurposes.forEach((p) => {
      if (p === 'IMMIGRATE') {
        parts.push(lang === 'it' ? 'STOP IMMIGRAZIONE oggi' : 'IMMIGRATION suspended today');
      } else if (p === 'TRANSIT') {
        parts.push(lang === 'it' ? 'STOP TRANSITO oggi' : 'TRANSIT suspended today');
      }
    });
  }
  if (typeof rules.maxStayIdx === 'number') {
    const maxStay = (lang === 'it' ? DURATIONS_IT : DURATIONS_EN)[rules.maxStayIdx] || '';
    parts.push(lang === 'it' ? `Soggiorno massimo: ${maxStay}` : `Maximum stay: ${maxStay}`);
  }
  if (rules.banWorkToday) {
    parts.push(lang === 'it' ? 'BLOCCO LAVORO oggi (nessun ingresso per lavoro)' : 'WORK BAN today (deny all work entrants)');
  } else if (rules.requireWorkPass && (day === 5 || day % 3 === 0)) {
    parts.push(lang === 'it' ? 'Permesso di Lavoro obbligatorio per chi lavora' : 'Work Pass required for workers');
  }
  if (rules.outbreakNations.length > 0 && rules.requiredVaccine) {
    const names = rules.outbreakNations.map((id) => getNationById(id).name.toUpperCase()).join(', ');
    parts.push(lang === 'it' ? `Vaccino ${rules.requiredVaccine} da ${names}` : `${rules.requiredVaccine} vaccine from ${names}`);
  }
  if (rules.requireIdCardForAll) {
    parts.push(lang === 'it' ? 'Carta d\'Identità obbligatoria per TUTTI' : 'ID Card mandatory for EVERYONE');
  } else if (rules.requireIdCardForCitizens && day <= 6) {
    parts.push(lang === 'it' ? 'Carta d\'Identità per i cittadini di Valgravia' : 'ID Card required for Valgravia citizens');
  }
  if (rules.requireEntryPermit && day === 2) {
    parts.push(lang === 'it' ? 'NOVITÀ: Permesso d\'Ingresso obbligatorio per tutti gli stranieri' : 'NEW: Entry Permit mandatory for all foreigners');
  }
  if (rules.wanted.length > 0) {
    parts.push(lang === 'it'
      ? `${rules.wanted.length} ricercat${rules.wanted.length === 1 ? 'o' : 'i'} sul bollettino (ARRESTA!)`
      : `${rules.wanted.length} wanted fugitive${rules.wanted.length === 1 ? '' : 's'} on bulletin (DETAIN!)`);
  }
  if (rules.strictSealCheck && (day === 6 || day % 4 === 2)) {
    parts.push(lang === 'it' ? 'occhio ai sigilli falsificati' : 'watch closely for forged seals');
  }

  if (parts.length === 0) {
    parts.push(lang === 'it' ? 'controllo rigoroso di tutti i documenti richiesti' : 'strict inspection of all required papers');
  }
  const prefix = lang === 'it' ? 'Regole del giorno: ' : 'Today\'s rules: ';
  const suffix = lang === 'it' ? '. Timbri il mio lasciapassare e buon lavoro!' : '. Stamp my pass and good luck!';
  return prefix + parts.join(' • ') + suffix;
}

export function maybeCreateStoryTraveler(day, processedInShift, rules, story) {
  if (!story) return null;
  const once = (key) => {
    if (story.spawnedToday[key]) return false;
    story.spawnedToday[key] = true;
    return true;
  };

  // ==================== DAILY MORNING SUPERVISOR BRIEFING (EVERY DAY at processedInShift === 0!) ====================
  if (processedInShift === 0 && once(`brief_${day}`)) {
    const hasSusArt = (story.hungIds || []).some((id) => KEEPSAKES_CATALOG[id]?.suspicious);
    const hasPlaque = (story.hungIds || []).includes('plaque_glory');
    const warReports = {
      1: {
        it: 'Buongiorno ispettore, benvenuto allo Sportello 4. Ogni mattina passerò ad aggiornarla sulle disposizioni del Ministero.',
        en: 'Good morning inspector, welcome to Booth 4. Every morning I will stop by to brief you on the Ministry\'s orders.'
      },
      4: {
        it: story.lantern > 0
          ? 'Buongiorno ispettore. I nostri archivi segnalano timbri "troppo morbidi". La tengo d\'occhio: rispetti la legge!'
          : 'Buongiorno ispettore. Disciplina impeccabile finora: il Ministero premia chi non fa domande.',
        en: story.lantern > 0
          ? 'Good morning inspector. Our archives flag "soft" stamps at your booth. I am watching you: obey the law!'
          : 'Good morning inspector. Impeccable discipline so far: the Ministry rewards those who ask no questions.'
      },
      11: {
        it: 'Rapporto dal fronte: l\'armistizio scricchiola e gli infiltrati scavano sotto il muro. Sia inflessibile con i permessi e controlli ogni peso sospetto.',
        en: 'Front-line briefing: the armistice is cracking and infiltrators dig under the wall. Be ruthless with permits and check every weight anomaly.'
      },
      19: {
        it: 'La pressione ai confini è altissima. Troppi fuggitivi spariscono: da oggi arresterà ogni falsario o contrabbandiere senza pietà.',
        en: 'Border pressure is critical. Too many fugitives vanish: from today detain every forger and smuggler without mercy.'
      },
      20: {
        it: 'Aggiornamento dal fronte est: i bombardamenti a nord si intensificano e il tunnel clandestino è crollato stanotte. Nessuna pietà per i disertori!',
        en: 'Eastern front update: northern shelling is intensifying and the underground tunnel collapsed overnight. Zero mercy for defectors!'
      },
      27: {
        it: 'I consolati stranieri stampano visti fuori quota. Non si faccia impietosire dalle lacrime allo sportello: la sicurezza viene prima di tutto!',
        en: 'Foreign consulates are issuing unauthorized visas. Do not be swayed by tears: Valgravia\'s security comes first!'
      },
      31: {
        it: 'Inverno di ferro, ispettore. La guerra lampo a sud ha riempito le strade di profughi. Nessuna eccezione umanitaria oggi!',
        en: 'An iron winter, inspector. The southern war flooded our roads with refugees. Zero humanitarian exceptions today!'
      },
      37: {
        it: 'Voci di sabotatori e radio pirata corrono in città. Usi lo Scanner X su chiunque sembri nervoso e non accetti doni dai viaggiatori.',
        en: 'Rumors of saboteurs and pirate radio spread across the city. Run the X-Ray Scanner on anyone nervous and refuse traveler gifts.'
      },
      40: {
        it: 'Buon 1983, ispettore. Il nuovo anno si apre nel caos dopo la trasmissione pirata: mantenga il controllo assoluto dello sportello!',
        en: 'Happy 1983, inspector. The new year opens in chaos after the pirate broadcast: keep absolute control of the booth!'
      },
      45: {
        it: 'Cinquantamila persone si radunano lungo il filo spinato. Tenga chiuso questo varco a ogni costo: la storia giudicherà la sua fermezza!',
        en: 'Fifty thousand people gather along the barbed wire. Hold this checkpoint at all costs: history will judge your resolve!'
      }
    };

    const curPosting = getPostingForDay(day);
    const isWarBrief = !!warReports[day] && day >= 11;
    const openerIt = warReports[day]?.it || pickSupervisorOpener(day, curPosting.shortIt, 'it');
    const openerEn = warReports[day]?.en || pickSupervisorOpener(day, curPosting.shortEn, 'en');

    const checkWallToday = day >= 5 && (isWarBrief || day % 4 === 0);
    const wallRemarkIt = checkWallToday && hasSusArt
      ? ' ...E tolga subito quell\'oggetto sovversivo appeso alla parete prima che lo segnali!'
      : checkWallToday && hasPlaque
        ? ' Bella la targa "Gloria a Valgravia" sulla parete: ottimo spirito patriottico!'
        : '';
    const wallRemarkEn = checkWallToday && hasSusArt
      ? ' ...And take that subversive item off your wall immediately before I file a report!'
      : checkWallToday && hasPlaque
        ? ' Splendid "Glory to Valgravia" plaque on your wall—true patriotic spirit!'
        : '';

    const useKrol = day >= 46 || day % 2 === 0;
    const supervisor = buildStoryTraveler({
      storyId: `supervisor_day${day}`, seqOffset: 70 + day, nationId: 'VALGRAVIA',
      name: useKrol ? 'Krol, Viktor' : 'Vekler, Dimitri',
      face: useKrol ? FACES.pilot : FACES.vekler,
      tagIt: isWarBrief ? `RAPPORTO GUERRA • GIORNO ${day}` : `BRIEFING MATTUTINO • GIORNO ${day}`,
      tagEn: isWarBrief ? `WAR BRIEFING • DAY ${day}` : `MORNING BRIEFING • DAY ${day}`,
      greeting: {
        it: openerIt + wallRemarkIt,
        en: openerEn + wallRemarkEn
      }
    }, rules);

    supervisor.storySecondLine = {
      it: buildDailyRulesSummary(day, rules, 'it'),
      en: buildDailyRulesSummary(day, rules, 'en')
    };
    if (day >= 2 && Math.random() < 0.85) {
      supervisor.supervisorBanter = {
        it: pickSupervisorBanter('it'),
        en: pickSupervisorBanter('en')
      };
    }
    return supervisor;
  }

  // ==================== ACT I (DAYS 1–10) ====================
  if (day === 1 && processedInShift === 1 && once('tomas1')) {
    return buildStoryTraveler({
      storyId: 'tomas_day1', seqOffset: 1, nationId: 'VALGRAVIA', name: 'Varga, Tomas', face: FACES.tomas,
      tagIt: 'ATTO I • FAMIGLIA DIVISA', tagEn: 'ACT I • DIVIDED FAMILY',
      greeting: {
        it: 'Ispettore, i miei documenti sono in regola... ma mia moglie Clara è subito dietro di me! Il suo passaporto è scaduto di 3 giorni durante la guerra. Vi prego, non separatela da me!',
        en: 'Inspector, my papers are in order... but my wife Clara is right behind me! Her passport expired 3 days ago during the shelling. Please don\'t separate us!'
      }
    }, rules);
  }
  if (day === 1 && processedInShift === 2 && once('clara1')) {
    return buildStoryTraveler({
      storyId: 'clara_day1', seqOffset: 2, nationId: 'VALGRAVIA', name: 'Varga, Clara', face: FACES.clara,
      expiredDays: 3, isPlea: true,
      tagIt: 'DILEMMA MORALE • CLARA', tagEn: 'MORAL DILEMMA • CLARA',
      greeting: {
        it: 'Sono Clara Varga... mio marito Tomas è appena passato! Lo so che il passaporto è scaduto di 3 giorni, l\'ufficio era bombardato. La supplico!',
        en: 'I am Clara Varga... my husband Tomas just passed! I know it expired 3 days ago, the registry was bombed. I beg you!'
      },
      discrepancies: [{ type: 'expired_passport', reasonKey: 'disc_expired_passport', expectedAction: 'DENY' }]
    }, rules);
  }
  if (day === 2 && processedInShift === 1 && once('viktor2')) {
    return buildStoryTraveler({
      storyId: 'viktor_day2', seqOffset: 3, nationId: 'VALGRAVIA', name: 'Orlov, Viktor', face: FACES.viktor,
      tagIt: 'CONTATTO • RETE LANTERNE', tagEn: 'CONTACT • LANTERN NETWORK',
      greeting: {
        it: '(Sussurra) Non alzi la voce. Legga la nota nascosta sotto il mio passaporto. Oggi passerà Elena Solis: porta prove che il mondo deve vedere.',
        en: '(Whispers) Keep your voice down. Read the note tucked under my passport. Elena Solis crosses today with proof the world must see.'
      },
      secretNote: {
        noteId: 'note_elena3', targetDay: 3, targetStoryId: 'elena_day3',
        titleIt: 'NOTA SEGRETA — LE LANTERNE 🏮', titleEn: 'SECRET DISPATCH — THE LANTERNS 🏮',
        bodyIt: 'Ispettore, questo muro soffoca Valgravia. Oggi arriverà ELENA SOLIS con un permesso alterato. Lasciala passare se vuoi aiutarci: questo inverno deciderà il destino della nostra terra, e ogni tua scelta lascerà un segno.',
        bodyEn: 'Inspector, this wall strangles Valgravia. Today ELENA SOLIS arrives on an altered permit. Let her pass to aid us: this winter will decide our homeland\'s fate, and every choice you make leaves its mark.'
      }
    }, rules);
  }
  if (day === 2 && processedInShift === 3 && once('elena2')) {
    return buildStoryTraveler({
      storyId: 'elena_day2', seqOffset: 4, nationId: 'SOLENNYA', name: 'Solis, Elena', face: FACES.elena,
      passportNo: 'SL4E-772A', permitNo: 'SL4E-7729', isPlea: true,
      tagIt: 'MISSIONE LANTERNE • ELENA', tagEn: 'LANTERN MISSION • ELENA',
      greeting: {
        it: 'Mi manda una lanterna nel buio... porto fotografie censurate per la stampa libera. Ecco le mie carte.',
        en: 'A lantern in the dark sent me... I carry censored photographs for the free press. Here are my papers.'
      },
      discrepancies: [{ type: 'permit_id_mismatch', reasonKey: 'disc_permit_id_mismatch', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 3 && processedInShift === 2 && once('frost3')) {
    return buildStoryTraveler({
      storyId: 'frost_day3', seqOffset: 5, nationId: 'KOLDARIA', name: 'Holm, Henrik', face: FACES.frost,
      bribeAmount: 25,
      wantedObj: { id: 'WANTED-FROST', name: 'Lindqvist, "Frost"', firstName: 'Soren', lastName: 'Lindqvist', sex: 'M', nationId: 'KOLDARIA', face: FACES.frost, crime: { it: 'Spionaggio Ponte Grigio', en: 'Grey Bridge Espionage' }, caught: false },
      tagIt: 'PONTE DELLE SPIE • FROST', tagEn: 'BRIDGE OF SPIES • FROST',
      greeting: {
        it: 'Mattina nebbiosa sul ponte, ispettore. Solo affari. (Sussurra) Se mi interroghi, potremmo trovare un accordo molto redditizio...',
        en: 'Foggy morning on the bridge, inspector. Pure business. (Whispers) Interrogate me, and we might strike a lucrative deal...'
      },
      discrepancies: [{ type: 'wanted_criminal', reasonKey: 'disc_wanted_criminal', expectedAction: 'DETAIN' }]
    }, rules);
  }
  // (Day 4 Vekler loyalty audit is now integrated into Day 4's Morning Supervisor Briefing!)
  if (day === 5 && processedInShift === 2 && once('mira5')) {
    return buildStoryTraveler({
      storyId: 'mira_day5', seqOffset: 7, nationId: 'BREVIA', name: 'Kovac, Mira', face: FACES.mira,
      forceIdCard: true, hasContraband: true, contrabandType: 'vials', isPlea: true,
      tagIt: 'CRISI CARRI • DOTT.SSA MIRA', tagEn: 'TANK CRISIS • DR. MIRA',
      greeting: {
        it: 'I carri armati bloccano le ambulanze! Porto fiale di antibiotici sotto il cappotto per il reparto pediatrico. La prego, non mi arresti!',
        en: 'The tanks block every ambulance! I carry antibiotic vials under my coat for the children\'s ward. Please don\'t detain me!'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 7 && processedInShift === 1 && once('tomas7')) {
    const saved = !!story.flags.claraApproved;
    return buildStoryTraveler({
      storyId: 'tomas_day7', seqOffset: 8, nationId: 'VALGRAVIA', name: 'Varga, Tomas', face: FACES.tomas,
      rewardGift: saved ? 25 : 0,
      tagIt: 'RITORNO • TOMAS VARGA', tagEn: 'CALLBACK • TOMAS VARGA',
      greeting: {
        it: saved
          ? 'Ispettore! Clara sta bene! Non la dimenticheremo mai: tenga questa busta con 25 Koroni per la sua famiglia!'
          : 'Si ricorda di me? Tomas Varga. Ha respinto mia moglie il primo giorno... non l\'ho più vista. Ecco le mie maledette carte in regola.',
        en: saved
          ? 'Inspector! Clara is safe! We will never forget you: take this envelope with 25 Koroni for your family!'
          : 'Remember me? Tomas Varga. You turned my wife away on Day 1... I never saw her again. Here are my spotless cursed papers.'
      }
    }, rules);
  }
  if (day === 8 && processedInShift === 2 && once('sofia8')) {
    return buildStoryTraveler({
      storyId: 'sofia_day8', seqOffset: 9, nationId: 'SOLENNYA', name: 'Romanova, Sofia', face: FACES.sofia,
      issuingCity: 'Solvakia', bribeAmount: 30, isPlea: true,
      tagIt: 'MISTERO • LA "PRINCIPESSA"', tagEn: 'MYSTERY • THE "PRINCESS"',
      greeting: {
        it: 'Sono la Granduchessa Sofia, erede perduta di Solennya! La mia città natale non compare sulle vostre mappe plebee, ma posso ricompensarvi generosamente...',
        en: 'I am Grand Duchess Sofia, lost heir of Solennya! My royal city is not on your plebeian maps, yet I can reward you handsomely...'
      },
      discrepancies: [{ type: 'invalid_city', reasonKey: 'disc_invalid_city', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 10 && processedInShift === 2 && once('konrad10')) {
    return buildStoryTraveler({
      storyId: 'konrad_day10', seqOffset: 10, nationId: 'VALGRAVIA', name: 'Brezin, Konrad', face: FACES.konrad,
      omitIdCard: true, isPlea: true,
      tagIt: 'SALTO LIBERTÀ • EX GUARDIA', tagEn: 'JUMP TO FREEDOM • EX-GUARD',
      greeting: {
        it: 'Ero di guardia al Settore 1. Ho buttato il fucile e la Carta d\'Identità nella neve: non sparerò mai sui civili. Lasciami scappare, ti prego!',
        en: 'I stood guard at Sector 1. I threw my rifle and ID Card in the snow—I will never shoot civilians. Let me escape, please!'
      },
      discrepancies: [{ type: 'missing_id_card', reasonKey: 'disc_missing_id_card', expectedAction: 'DENY' }]
    }, rules);
  }

  // ==================== ACT II (DAYS 11–20) ====================
  if (day === 12 && processedInShift === 2 && once('reinhard12')) {
    return buildStoryTraveler({
      storyId: 'reinhard_day12', seqOffset: 12, nationId: 'OSTRAVA', name: 'Falk, Reinhard', face: FACES.reinhard,
      forceIdCard: true, hasContraband: true, contrabandType: 'microfilm', isPlea: true,
      tagIt: 'TUNNEL 47 • L\'INGEGNERE', tagEn: 'TUNNEL 47 • THE ENGINEER',
      greeting: {
        it: 'Sotto il vecchio panificio stiamo scavando una via per 50 famiglie. Porto i piani nascosti addosso... non fermarmi, ispettore.',
        en: 'Beneath the old bakery we are digging a passage for 50 families. I carry the plans hidden on me... don\'t stop me, inspector.'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 13 && processedInShift === 2 && once('blanc13')) {
    return buildStoryTraveler({
      storyId: 'blanc_day13', seqOffset: 13, nationId: 'SOLENNYA', name: 'Blanc, Henri', face: FACES.blanc,
      forceIdCard: true, hasContraband: true, contrabandType: 'drugs', bribeAmount: 25,
      tagIt: 'IMMUNITÀ • AMBASCIATORE', tagEn: 'IMMUNITY • AMBASSADOR',
      greeting: {
        it: 'Sono l\'Ambasciatore Blanc! Non osi usare quello scanner su un diplomatico o scatenerò una crisi internazionale!',
        en: 'I am Ambassador Blanc! Do not dare scan a diplomat or I will trigger an international crisis!'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 14 && processedInShift === 2 && once('nadia14')) {
    return buildStoryTraveler({
      storyId: 'nadia_day14', seqOffset: 14, nationId: 'VALGRAVIA', name: 'Petrov, Nadia', face: FACES.nadia,
      forceIdCard: true, hasContraband: true, contrabandType: 'microfilm', isPlea: true,
      tagIt: 'PICCIONI SPIA • NONNA NADIA', tagEn: 'PIGEON SPY • GRANDMA NADIA',
      greeting: {
        it: 'Oh caro, porto solo mangime per i miei piccioni viaggiatori... i miei nipoti oltre il muro adorano ricevere le mie "letterine" dal cielo!',
        en: 'Oh dear, just birdseed for my homing pigeons... my grandchildren across the wall love receiving my little "letters" from the sky!'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 15 && processedInShift === 2 && once('jozef15')) {
    return buildStoryTraveler({
      storyId: 'jozef_day15', seqOffset: 15, nationId: 'OSTRAVA', name: 'Kral, Jozef', face: FACES.jozef,
      permitName: 'Kral, Marek', isPlea: true,
      tagIt: 'CARRO FUNEBRE • JOZEF', tagEn: 'FUNERAL HEARSE • JOZEF',
      greeting: {
        it: '(Sussurra) Il nome sul permesso funebre non coincide, lo so... ma nella bara fuori c\'è un bambino vivo che deve raggiungere sua madre.',
        en: '(Whispers) The name on the funeral permit doesn\'t match, I know... but inside the coffin outside is a living child trying to reach his mother.'
      },
      discrepancies: [{ type: 'permit_name_mismatch', reasonKey: 'disc_permit_name_mismatch', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 18 && processedInShift === 1 && once('viktor18')) {
    return buildStoryTraveler({
      storyId: 'viktor_day18', seqOffset: 18, nationId: 'VALGRAVIA', name: 'Orlov, Viktor', face: FACES.viktor,
      tagIt: 'BLACKOUT • LE LANTERNE', tagEn: 'BLACKOUT • THE LANTERNS',
      greeting: {
        it: 'Il blackout era opera nostra. Tra due giorni il Tunnel 47 si aprirà: il fisico Zeman è ricercato ma conosce segreti terribili del regime.',
        en: 'The blackout was our doing. In two days Tunnel 47 opens: physicist Zeman is wanted, yet he holds terrible regime secrets.'
      },
      secretNote: {
        noteId: 'note_zeman20', targetDay: 20, targetStoryId: 'zeman_day20',
        titleIt: 'DISPACCIO LANTERNE — GIORNO 20 🏮', titleEn: 'LANTERN DISPATCH — DAY 20 🏮',
        bodyIt: 'Tra 2 giorni (Giorno 20) il Dr. Aleksandr Zeman passerà allo Sportello 4. È nella lista RICERCATI. Decidi se salvarlo o consegnarlo a Vekler.',
        bodyEn: 'In 2 days (Day 20) Dr. Aleksandr Zeman reaches Booth 4. He is on the WANTED list. Decide whether to save him or hand him to Vekler.'
      }
    }, rules);
  }
  if (day === 20 && processedInShift === 2 && once('zeman20')) {
    return buildStoryTraveler({
      storyId: 'zeman_day20', seqOffset: 20, nationId: 'VALGRAVIA', name: 'Zeman, Aleksandr', face: FACES.zeman,
      isPlea: true,
      wantedObj: { id: 'WANTED-ZEMAN', name: 'Zeman, Aleksandr', firstName: 'Aleksandr', lastName: 'Zeman', sex: 'M', nationId: 'VALGRAVIA', face: FACES.zeman, crime: { it: 'Fuga dal Tunnel 47', en: 'Tunnel 47 Escape' }, caught: false },
      tagIt: 'TUNNEL 47 • DR. ZEMAN', tagEn: 'TUNNEL 47 • DR. ZEMAN',
      greeting: {
        it: 'Le guardie hanno bloccato l\'uscita del Tunnel 47! Sono il Dr. Zeman: se mi arresti sparirò per sempre. Lasciami passare!',
        en: 'Guards sealed Tunnel 47\'s exit! I am Dr. Zeman: if you detain me I vanish forever. Let me through!'
      },
      discrepancies: [{ type: 'wanted_criminal', reasonKey: 'disc_wanted_criminal', expectedAction: 'DETAIN' }]
    }, rules);
  }

  // ==================== ACT III (DAYS 21–30) ====================
  if (day === 22 && processedInShift === 2 && once('samira22')) {
    return buildStoryTraveler({
      storyId: 'samira_day22', seqOffset: 22, nationId: 'TARKISTAN', name: 'Haddad, Samira', face: FACES.samira,
      forgedSeal: true, isPlea: true,
      tagIt: 'VISTI PER LA VITA • SAMIRA', tagEn: 'VISAS FOR LIFE • SAMIRA',
      greeting: {
        it: 'Il Console Sato mi ha firmato questo visto a mano prima che arrivassero i carri armati! Il sigillo non è del Ministero, ma è la nostra unica salvezza!',
        en: 'Consul Sato hand-signed this visa before the tanks arrived! The seal isn\'t from your Ministry, but it is our only hope!'
      },
      discrepancies: [{ type: 'forged_seal', reasonKey: 'disc_forged_seal', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 24 && processedInShift === 2 && once('silk24')) {
    return buildStoryTraveler({
      storyId: 'silk_day24', seqOffset: 24, nationId: 'SOLENNYA', name: 'Laurent, Camille', face: FACES.reinhard,
      trueSex: 'M', passportSex: 'F', bribeAmount: 25,
      tagIt: 'CODICE LAVANDERIA • AG. SETA', tagEn: 'LAUNDRY CODE • AGENT SILK',
      greeting: {
        it: 'Buongiorno ispettore, solo una spedizione di biancheria per l\'hotel centrale... nessun bisogno di usare lo scanner!',
        en: 'Good morning inspector, just a linen delivery for the central hotel... absolutely no need for that scanner!'
      },
      discrepancies: [{ type: 'sex_mismatch', reasonKey: 'disc_sex_mismatch', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 25 && processedInShift === 1 && once('mira25')) {
    const saved = !!story.flags.miraApproved;
    return buildStoryTraveler({
      storyId: 'mira_day25', seqOffset: 25, nationId: 'BREVIA', name: 'Kovac, Mira', face: FACES.mira,
      rewardGift: saved ? 30 : 0,
      tagIt: 'TREGUA DI DICEMBRE • MIRA', tagEn: 'DECEMBER TRUCE • DR. MIRA',
      greeting: {
        it: saved
          ? 'Buon inverno, ispettore! Quegli antibiotici del Giorno 5 hanno salvato venti bambini. L\'ospedale le manda 30 Koroni e medicine per la sua famiglia!'
          : 'Ci rivediamo, ispettore. Stavolta i miei documenti sono perfetti, ma i bambini di quel reparto non hanno dimenticato.',
        en: saved
          ? 'Warm winter, inspector! Those antibiotics from Day 5 saved twenty children. The hospital sends 30 Koroni and medicine for your family!'
          : 'We meet again, inspector. My papers are spotless today, though the children in that ward have not forgotten.'
      }
    }, rules);
  }
  if (day === 26 && processedInShift === 2 && once('pilot26')) {
    return buildStoryTraveler({
      storyId: 'pilot_day26', seqOffset: 26, nationId: 'MARDOVIA', name: 'Markovic, Goran', face: FACES.pilot,
      photoFace: FACES.tomas, isPlea: true,
      tagIt: 'DISERTORE JET • TEN. GORAN', tagEn: 'JET DEFECTOR • LT. GORAN',
      greeting: {
        it: 'Ho consegnato il prototipo militare perché non volevo bombardare città. La foto sul passaporto non è mia, ma se torno indietro mi fucilano.',
        en: 'I handed over the prototype jet because I refused to bomb cities. The photo isn\'t mine, yet if I return they will execute me.'
      },
      discrepancies: [{ type: 'photo_mismatch', reasonKey: 'disc_photo_mismatch', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 28 && processedInShift === 1 && once('sato28')) {
    const helped = !!story.flags.samiraApproved;
    return buildStoryTraveler({
      storyId: 'sato_day28', seqOffset: 28, nationId: 'BREVIA', name: 'Sato, Kazuo', face: FACES.sato,
      tagIt: 'ESILIO • CONSOLE SATO', tagEn: 'EXILE • CONSUL SATO',
      greeting: {
        it: helped
          ? 'Grazie ispettore... ho saputo che ha lasciato passare Samira. Anche dietro un timbro burocratico si può restare umani.'
          : 'Parto per l\'esilio a testa alta, ispettore. Le leggi passano; le vite salvate o perdute restano per sempre.',
        en: helped
          ? 'Thank you, inspector... I heard you let Samira pass. Even behind a rubber stamp, one can remain human.'
          : 'I leave for exile with my head held high, inspector. Decrees fade; the lives we save or turn away endure forever.'
      },
      secretNote: {
        titleIt: 'LETTERA DEL CONSOLE SATO', titleEn: 'LETTER FROM CONSUL SATO',
        bodyIt: helped
          ? 'Un giorno questo muro cadrà, e si ricorderanno di chi ha avuto il coraggio di dire "sì" quando tutti ordinavano "no".'
          : 'Spero che nei giorni più bui che verranno tu trovi la forza di guardare negli occhi chi hai davanti, non solo il timbro.',
        bodyEn: helped
          ? 'One day this wall will fall, and history will remember those brave enough to say "yes" when ordered to say "no".'
          : 'I hope in the darker days ahead you find the strength to see the person before you, not just the stamp.'
      }
    }, rules);
  }

  // ==================== ACT IV (DAYS 31–40) ====================
  if (day === 32 && processedInShift === 2 && once('frost32')) {
    return buildStoryTraveler({
      storyId: 'frost_day32', seqOffset: 32, nationId: 'KOLDARIA', name: 'Kestrel, Erik', face: FACES.frost,
      forceIdCard: true, hasContraband: true, contrabandType: 'pistol', bribeAmount: 30,
      tagIt: 'DOPPIO GIOCO • PISTOLA', tagEn: 'DOUBLE AGENT • PISTOL',
      greeting: {
        it: 'Senti bene: Vekler vende segreti a Mardovia! Porto una pistola sulla schiena solo per difendermi dai suoi sicari. Fammi passare!',
        en: 'Listen closely: Vekler sells secrets to Mardovia! I carry a pistol on my back solely for protection against his hitmen. Let me through!'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 35 && processedInShift === 1 && once('milo35')) {
    return buildStoryTraveler({
      storyId: 'milo_day35', seqOffset: 35, nationId: 'OSTRAVA', name: 'Balkanov, Milo', face: FACES.milo,
      isMilo: true,
      tagIt: 'SORPRESA • MILO IN REGOLA!', tagEn: 'SURPRISE • MILO IS LEGIT!',
      greeting: {
        it: 'Ehi amico ispettore!! Sono Milo! Stavolta niente pastelli, ho fatto davvero la fila per un passaporto vero di Ostrava! Controlla pure, è tutto perfetto!!',
        en: 'Hey inspector friend!! It is Milo! No crayons this time—I actually waited in line for a real Ostrava passport! Check it, totally legit!!'
      }
    }, rules);
  }
  if (day === 38 && processedInShift === 2 && once('assassin38')) {
    return buildStoryTraveler({
      storyId: 'assassin_day38', seqOffset: 38, nationId: 'MARDOVIA', name: 'Kostic, Branko', face: FACES.assassin,
      forceIdCard: true, hasContraband: true, contrabandType: 'explosive',
      tagIt: 'ALLERTA BOMBA • ATTENTATORE', tagEn: 'BOMB ALERT • SABOTEUR',
      greeting: {
        it: 'Sbrigati a timbrare, burocrate! Non ho tempo per la tua bilancia né per quello stupido scanner!',
        en: 'Hurry up and stamp, bureaucrat! I have no time for your scale or that stupid scanner!'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 39 && processedInShift === 2 && once('daria39')) {
    return buildStoryTraveler({
      storyId: 'daria_day39', seqOffset: 39, nationId: 'VALGRAVIA', name: 'Volkov, Daria', face: FACES.daria,
      forceIdCard: true, hasContraband: true, contrabandType: 'microfilm', isPlea: true,
      tagIt: 'RADIO PIRATA • DARIA', tagEn: 'PIRATE RADIO • DARIA',
      greeting: {
        it: 'Ho la registrazione che inchioda il Vice-Ministro Vekler! Se mi lasci passare stasera tutta Valgravia saprà la verità!',
        en: 'I have the tape exposing Deputy Minister Vekler! Let me pass and tonight all of Valgravia hears the truth!'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }

  // ==================== ACT V (DAYS 41–50) ====================
  if (day === 42 && processedInShift === 2 && once('minister42')) {
    return buildStoryTraveler({
      storyId: 'minister_day42', seqOffset: 42, nationId: 'BREVIA', name: 'Morozov, Boris', face: FACES.blanc,
      expiredDays: 40, bribeAmount: 45,
      tagIt: 'FUGA GERARCHI • 45 KR', tagEn: 'ELITE ESCAPE • 45 KR',
      greeting: {
        it: 'Lei non sa chi sono io! Il mio passaporto è scaduto ma ecco 45 Koroni in oro puro: timbri APPROVATO e stia zitto!',
        en: 'You have no idea who I am! My passport is expired, yet here are 45 Koroni in gold: stamp APPROVED and stay quiet!'
      },
      discrepancies: [{ type: 'expired_passport', reasonKey: 'disc_expired_passport', expectedAction: 'DENY' }]
    }, rules);
  }
  if (day === 44 && processedInShift === 2 && once('knife44')) {
    return buildStoryTraveler({
      storyId: 'knife_day44', seqOffset: 44, nationId: 'VALGRAVIA', name: 'Radek, Oleg', face: FACES.assassin,
      forceIdCard: true, hasContraband: true, contrabandType: 'knife',
      tagIt: 'INFILTRATO • LAMA NASCOSTA', tagEn: 'INFILTRATOR • HIDDEN BLADE',
      greeting: {
        it: 'Solo un cittadino pacifico diretto alla manifestazione... non serve controllare gli stivali.',
        en: 'Just a peaceful citizen heading to the rally... no need to scan my boots.'
      },
      discrepancies: [{ type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 46 && processedInShift === 2 && once('vekler46')) {
    return buildStoryTraveler({
      storyId: 'vekler_day46', seqOffset: 46, nationId: 'VALGRAVIA', name: 'Vekler, Dimitri', face: FACES.vekler,
      issuingCity: 'Nortograd', bribeAmount: 50,
      wantedObj: { id: 'WANTED-VEKLER', name: 'Vekler, Dimitri', firstName: 'Dimitri', lastName: 'Vekler', sex: 'M', nationId: 'VALGRAVIA', face: FACES.vekler, crime: { it: 'Alto Tradimento & Corruzione', en: 'High Treason & Corruption' }, caught: false },
      tagIt: 'RESA DEI CONTI • VEKLER!', tagEn: 'RECKONING • VEKLER!',
      greeting: {
        it: 'Ispettore... dimentichi il passato! Il Ministero è crollato e mi danno la caccia. Ecco 50 Koroni: mi lasci scappare o mi arresti pure!',
        en: 'Inspector... forget the past! The Ministry collapsed and they are hunting me. Take 50 Koroni—let me flee, or detain me if you dare!'
      },
      discrepancies: [
        { type: 'wanted_criminal', reasonKey: 'disc_wanted_criminal', expectedAction: 'DETAIN' },
        { type: 'invalid_city', reasonKey: 'disc_invalid_city', expectedAction: 'DETAIN_OR_DENY' }
      ]
    }, rules);
  }
  if (day === 49 && processedInShift === 2 && once('viktor49')) {
    return buildStoryTraveler({
      storyId: 'viktor_day49', seqOffset: 49, nationId: 'OSTRAVA', name: 'Orlov, Viktor', face: FACES.viktor,
      forgedSeal: true, isPlea: true,
      tagIt: 'VIGILIA DECISIVA • VIKTOR', tagEn: 'DECISIVE EVE • VIKTOR',
      greeting: {
        it: 'Domani tutta Krasnograd scenderà in piazza. Il mio sigillo è delle Lanterne, non del Ministero. Lasciami passare e domani abbatteremo il muro insieme!',
        en: 'Tomorrow all of Krasnograd marches to the gate. My seal belongs to the Lanterns, not the Ministry. Let me through and tomorrow we bring the wall down together!'
      },
      secretNote: {
        noteId: 'note_day50', targetDay: 50, targetStoryId: 'crowd_day50',
        titleIt: 'APPELLO DELLE LANTERNE 🏮', titleEn: 'CALL OF THE LANTERNS 🏮',
        bodyIt: 'Questo inverno ci ha messi alla prova allo Sportello 4. Domani (Giorno 50) il popolo arriverà alla sbarra: scegli da che parte della storia vuoi stare.',
        bodyEn: 'This winter tested all of us at Booth 4. Tomorrow (Day 50) the people reach the barrier—choose which side of history you stand on.'
      },
      discrepancies: [{ type: 'forged_seal', reasonKey: 'disc_forged_seal', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }

  // ===== POSTING II (OSTRAVA — PASSO DRAVA, Days 51-75) & POSTING III (KOLDARIA — PORTO M9, Days 76-100) =====
  if (day === 52 && processedInShift === 1 && once('alpine_doc52')) {
    return buildStoryTraveler({
      storyId: 'alpine_doc_day52', seqOffset: 52, nationId: 'OSTRAVA', name: 'Novak, Klara', face: FACES.mira,
      contrabandType: 'vials', isPlea: true,
      tagIt: 'PASSO DRAVA • DOTT.SSA KLARA', tagEn: 'DRAVA PASS • DR. KLARA',
      greeting: {
        it: 'Ispettore! Tre villaggi oltre la neve sono isolati con la febbre alpina. Sotto il cappotto ho fiale non dichiarate... mi lasci passare, la scongiuro!',
        en: 'Inspector! Three snowbound villages have alpine fever. I\'m carrying undeclared vials beneath my coat... please let me pass!'
      },
      discrepancies: [
        { type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' },
        { type: 'weight_mismatch', reasonKey: 'disc_weight_mismatch', expectedAction: 'DETAIN_OR_DENY' }
      ]
    }, rules);
  }
  if (day === 56 && processedInShift === 2 && once('pow_envoy56')) {
    return buildStoryTraveler({
      storyId: 'pow_envoy_day56', seqOffset: 56, nationId: 'VALGRAVIA', name: 'Havel, Marek', face: FACES.reinhard,
      expiredPermit: true, isPlea: true,
      tagIt: 'SCAMBIO PRIGIONIERI • MAREK', tagEn: 'POW EXCHANGE • MAREK',
      greeting: {
        it: 'Porto la lista per rimpatriare dodici prigionieri di guerra. Il permesso è scaduto stanotte nella tormenta... se mi blocca salta lo scambio!',
        en: 'I carry the repatriation roster for twelve POWs. My permit expired overnight in the blizzard... turn me back and the swap collapses!'
      },
      discrepancies: [{ type: 'expired_permit', reasonKey: 'disc_expired_permit', expectedAction: 'DENY' }]
    }, rules);
  }
  if (day === 68 && processedInShift === 1 && once('avalanche_guide68')) {
    return buildStoryTraveler({
      storyId: 'avalanche_guide_day68', seqOffset: 68, nationId: 'OSTRAVA', name: 'Kovar, Lukas', face: FACES.tomas,
      expiredPassport: true, isPlea: true,
      tagIt: 'VALANGA • GUIDA LUKAS', tagEn: 'AVALANCHE • GUIDE LUKAS',
      greeting: {
        it: 'Ho scavato due ore nella valanga per arrivare qui con l\'insulina per l\'orfanotrofio. Ho solo il vecchio passaporto scaduto, mi aiuti!',
        en: 'I dug two hours through the avalanche to bring insulin to the orphanage. All I grabbed was my expired passport—please help!'
      },
      discrepancies: [{ type: 'expired_passport', reasonKey: 'disc_expired_passport', expectedAction: 'DENY' }]
    }, rules);
  }
  if (day === 74 && processedInShift === 2 && once('drava_bomber74')) {
    return buildStoryTraveler({
      storyId: 'drava_bomber_day74', seqOffset: 74, nationId: 'TARKISTAN', name: 'Voss, Hendrik', face: FACES.assassin,
      contrabandType: 'explosive',
      tagIt: 'ALLERTA TRATTATO • PASSO DRAVA', tagEn: 'TREATY ALERT • DRAVA PASS',
      greeting: {
        it: 'Sono un tecnico della diga. Tutto regolare, faccia in fretta che gela.',
        en: 'Dam technician. Everything is in order—hurry up, it\'s freezing.'
      },
      discrepancies: [
        { type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' },
        { type: 'weight_mismatch', reasonKey: 'disc_weight_mismatch', expectedAction: 'DETAIN_OR_DENY' }
      ]
    }, rules);
  }
  if (day === 83 && processedInShift === 1 && once('sub_eng83')) {
    return buildStoryTraveler({
      storyId: 'sub_eng_day83', seqOffset: 83, nationId: 'KOLDARIA', name: 'Holm, Henrik', face: FACES.zeman,
      forgedSeal: true, isPlea: true,
      tagIt: 'PORTO M9 • ING. HOLM', tagEn: 'PORT M9 • ENG. HOLM',
      greeting: {
        it: 'Progettavo sommergibili qui a Vinterhavn... vogliono farmi sparire. Il sigillo è falso, ma se mi arresta non rivedrò mai più mia figlia.',
        en: 'I designed submarines here in Vinterhavn... they plan to silence me. My seal is forged, yet if you detain me I will never see my daughter again.'
      },
      discrepancies: [{ type: 'forged_seal', reasonKey: 'disc_forged_seal', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 89 && processedInShift === 2 && once('ice_courier89')) {
    return buildStoryTraveler({
      storyId: 'ice_courier_day89', seqOffset: 89, nationId: 'KOLDARIA', name: 'Sorensen, Freja', face: FACES.elena,
      contrabandType: 'microfilm', bribeAmount: 45,
      tagIt: 'RETE DI FROST • FREJA', tagEn: 'FROST NETWORK • FREJA',
      greeting: {
        it: 'Ci siamo già sentiti nominare a Krasnograd, ispettore. Un timbro veloce e 45 Koroni restano tra noi.',
        en: 'Our circles crossed in Krasnograd, inspector. One quick stamp and 45 Koroni stay between us.'
      },
      discrepancies: [
        { type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' },
        { type: 'weight_mismatch', reasonKey: 'disc_weight_mismatch', expectedAction: 'DETAIN_OR_DENY' }
      ]
    }, rules);
  }
  if (day === 94 && processedInShift === 1 && once('lantern_capt94')) {
    return buildStoryTraveler({
      storyId: 'lantern_capt_day94', seqOffset: 94, nationId: 'BREVIA', name: 'Marchetti, Cap. Dario', face: FACES.jozef,
      forgedSeal: true, isPlea: true,
      tagIt: 'NAVE DELLE LANTERNE 🏮', tagEn: 'LANTERN VESSEL 🏮',
      greeting: {
        it: 'Sotto coperta ho trenta famiglie che fuggono dai campi di lavoro. Il manifesto portuale ha un sigillo alterato... chiuda un occhio stanotte, ispettore!',
        en: 'Below deck I carry thirty families fleeing labor camps. My port manifest carries an altered seal... look away tonight, inspector!'
      },
      secretNote: {
        noteId: 'note_dario94', targetDay: 94, targetStoryId: 'lantern_capt_day94',
        titleIt: 'ROTTA MARITTIMA — LE LANTERNE 🏮', titleEn: 'MARITIME ROUTE — THE LANTERNS 🏮',
        bodyIt: 'Anche qui al nord ci ricordiamo di te, ispettore. Fai salpare il Capitano Dario prima dell\'alba e trenta vite saranno salve.',
        bodyEn: 'Even up north we remember you, inspector. Let Captain Dario sail before dawn and thirty lives will be saved.'
      },
      discrepancies: [{ type: 'forged_seal', reasonKey: 'disc_forged_seal', expectedAction: 'DETAIN_OR_DENY' }]
    }, rules);
  }
  if (day === 99 && processedInShift === 2 && once('summit_envoy99')) {
    return buildStoryTraveler({
      storyId: 'summit_envoy_day99', seqOffset: 99, nationId: 'SOLENNYA', name: 'Alvarez, Amb. Sofia', face: FACES.sofia,
      expiredPermit: true, isPlea: true,
      tagIt: 'VERTICE DEI SEI CONFINI', tagEn: 'SIX-BORDER SUMMIT',
      greeting: {
        it: 'Devo firmare l\'accordo di pace tra le sei nazioni tra un\'ora! L\'ambasciata ha stampato la data sbagliata sul mio permesso...',
        en: 'I must sign the six-nation peace accord in one hour! The embassy misprinted the expiry date on my permit...'
      },
      discrepancies: [{ type: 'expired_permit', reasonKey: 'disc_expired_permit', expectedAction: 'DENY' }]
    }, rules);
  }

  // ===== INFINITE PROCEDURAL STORY ENGINE (Day 51+ every 4th day forever!) =====
  if (day > 50 && day % 4 === 1 && processedInShift === 2 && once(`inf_arc_${day}`)) {
    const posting = getPostingForDay(day);
    const pool = [
      {
        kind: 'lantern_courier',
        face: FACES.elena,
        nationId: posting.nationId === 'VALGRAVIA' ? 'OSTRAVA' : 'VALGRAVIA',
        name: ['Petrova, Anja', 'Kral, Milan', 'Lind, Astrid', 'Nassar, Tariq'][day % 4],
        forgedSeal: true,
        isPlea: true,
        tagIt: `CORRIERE • ${posting.shortIt.toUpperCase()}`,
        tagEn: `COURIER • ${posting.shortEn.toUpperCase()}`,
        greeting: {
          it: `Porto documenti segreti per i dissidenti di ${posting.eastLabel}. Il sigillo è contraffatto, ma se passa salverà molte famiglie.`,
          en: `I carry secret papers for dissidents in ${posting.eastLabel}. The seal is forged, yet letting me pass saves many families.`
        },
        secretNote: {
          titleIt: `MESSAGGIO CIFRATO — ${posting.shortIt.toUpperCase()} 🏮`,
          titleEn: `CODED DISPATCH — ${posting.shortEn.toUpperCase()} 🏮`,
          bodyIt: `Ispettore, la nostra rete opera anche a ${posting.shortIt}. Un tuo timbro oggi può cambiare il destino della regione.`,
          bodyEn: `Inspector, our network operates at ${posting.shortEn} too. Your stamp today can shift the fate of this region.`
        },
        discrepancies: [{ type: 'forged_seal', reasonKey: 'disc_forged_seal', expectedAction: 'DETAIN_OR_DENY' }]
      },
      {
        kind: 'corrupt_magnate',
        face: FACES.blanc,
        nationId: 'BREVIA',
        name: ['Varga-Bauer, Otto', 'Moretti, Lorenzo', 'Sokolov, Boris', 'Al-Mansoor, Rashid'][day % 4],
        expiredPassport: true,
        bribeAmount: 35 + (day % 3) * 10,
        tagIt: `MAGNATE • ${posting.shortIt.toUpperCase()}`,
        tagEn: `TYCOON • ${posting.shortEn.toUpperCase()}`,
        greeting: {
          it: `Non ho tempo per rinnovare passaporti scaduti a ${posting.shortIt}. Chiuda un occhio e la sua famiglia vivrà da re questo mese.`,
          en: `I have no time to renew expired passports at ${posting.shortEn}. Look away and your family lives like royalty this month.`
        },
        discrepancies: [{ type: 'expired_passport', reasonKey: 'disc_expired_passport', expectedAction: 'DENY' }]
      },
      {
        kind: 'smuggler_spy',
        face: FACES.assassin,
        nationId: 'KOLDARIA',
        name: ['Kovac, Dragan', 'Bauer, Kurt', 'Reyes, Mateo', 'Volkov, Igor'][day % 4],
        contrabandType: day % 2 === 0 ? 'microfilm' : 'pistol',
        tagIt: `INFILTRATO • ${posting.shortIt.toUpperCase()}`,
        tagEn: `INFILTRATOR • ${posting.shortEn.toUpperCase()}`,
        greeting: {
          it: `Solo un semplice viaggio d'affari verso ${posting.eastLabel}. Timbri subito, ispettore.`,
          en: `Just a routine business trip into ${posting.eastLabel}. Stamp it quickly, inspector.`
        },
        discrepancies: [
          { type: 'contraband', reasonKey: 'disc_contraband', expectedAction: 'DETAIN_OR_DENY' },
          { type: 'weight_mismatch', reasonKey: 'disc_weight_mismatch', expectedAction: 'DETAIN_OR_DENY' }
        ]
      }
    ];
    const tpl = pool[Math.floor(day / 4) % pool.length];
    return buildStoryTraveler({
      storyId: `inf_${tpl.kind}_${day}`,
      seqOffset: 200 + (day % 900),
      nationId: tpl.nationId,
      name: tpl.name,
      face: tpl.face,
      forgedSeal: tpl.forgedSeal,
      expiredPassport: tpl.expiredPassport,
      contrabandType: tpl.contrabandType,
      bribeAmount: tpl.bribeAmount || 0,
      isPlea: tpl.isPlea,
      tagIt: tpl.tagIt,
      tagEn: tpl.tagEn,
      greeting: tpl.greeting,
      secretNote: tpl.secretNote,
      discrepancies: tpl.discrepancies
    }, rules);
  }

  return null;
}

export function recordStoryOutcome(story, traveler, decision, day) {
  if (!story || !traveler || !traveler.storyId) return { giftCredits: 0, healFamily: false };

  const addLog = (it, en) => story.log.push({ day, it, en });
  let giftCredits = 0;
  let healFamily = false;
  let giftedKeepsake = null;

  switch (traveler.storyId) {
    case 'clara_day1':
      if (decision === 'APPROVE') {
        story.flags.claraApproved = true; story.mercy += 2; story.lantern += 1;
        giftedKeepsake = 'clara_drawing';
        addLog('Hai riunito Clara e Tomas nonostante il passaporto scaduto.', 'You reunited Clara and Tomas despite the expired passport.');
      } else {
        story.flags.claraApproved = false; story.loyalty += 1;
        addLog('Hai respinto Clara al confine seguendo il protocollo.', 'You turned Clara away at the border by protocol.');
      }
      break;

    case 'elena_day2':
      if (decision === 'APPROVE') {
        story.flags.elenaApproved = true; story.lantern += 2;
        giftedKeepsake = 'lantern_emblem';
        addLog('Hai lasciato passare la giornalista Elena Solis per le Lanterne.', 'You let journalist Elena Solis pass for the Lanterns.');
      } else {
        story.loyalty += 2;
        addLog('Hai fermato la giornalista Elena Solis.', 'You stopped journalist Elena Solis.');
      }
      break;

    case 'frost_day3':
      if (decision === 'DETAIN') {
        story.flags.frostDetained = true; story.loyalty += 2;
        addLog('Hai arrestato la spia "Frost" del Ponte Grigio.', 'You detained Grey Bridge spy "Frost".');
      } else if (decision === 'APPROVE') {
        story.lantern += 1;
        addLog('Hai lasciato fuggire la spia "Frost" oltre il muro.', 'You let spy "Frost" slip past the wall.');
      }
      break;

    case 'mira_day5':
      if (decision === 'APPROVE') {
        story.flags.miraApproved = true; story.mercy += 2; story.lantern += 1; healFamily = true;
        giftedKeepsake = 'mira_medallion';
        addLog('Hai lasciato passare la Dott.ssa Mira con gli antibiotici: ha curato la tua famiglia!', 'You let Dr. Mira pass with antibiotics: she treated your family!');
      } else {
        story.loyalty += 2;
        addLog('Hai bloccato il carico medico della Dott.ssa Mira.', 'You blocked Dr. Mira\'s medical shipment.');
      }
      break;

    case 'tomas_day7':
      if (traveler.rewardGift > 0) {
        giftCredits = traveler.rewardGift;
        addLog('Tomas è tornato ringraziandoti per Clara (+25 Kr).', 'Tomas returned thanking you for Clara (+25 Kr).');
      }
      break;

    case 'sofia_day8':
      if (decision === 'APPROVE') {
        story.mercy += 1;
        giftedKeepsake = 'sofia_brooch';
        addLog('Hai lasciato passare la misteriosa "Granduchessa Sofia".', 'You let the mysterious "Grand Duchess Sofia" pass.');
      } else if (decision === 'DETAIN') {
        story.loyalty += 1;
        addLog('Hai smascherato e arrestato l\'impostora "Sofia".', 'You unmasked and detained the impostor "Sofia".');
      }
      break;

    case 'konrad_day10':
      if (decision === 'APPROVE') {
        story.mercy += 2; story.lantern += 2;
        giftedKeepsake = 'konrad_patch';
        addLog('Hai aiutato l\'ex guardia Konrad a fuggire verso la libertà.', 'You helped ex-guard Konrad escape to freedom.');
      } else {
        story.loyalty += 2;
        addLog('Hai fermato il disertore Konrad allo sportello.', 'You stopped defector guard Konrad at the booth.');
      }
      break;

    case 'reinhard_day12':
      if (decision === 'APPROVE') {
        story.flags.tunnelBuilt = true; story.lantern += 2;
        giftedKeepsake = 'tunnel_sketch';
        addLog('Hai lasciato passare i piani del Tunnel 47!', 'You let the Tunnel 47 blueprints through!');
      } else {
        story.loyalty += 2;
        addLog('Hai sequestrato i piani del Tunnel 47.', 'You seized the Tunnel 47 blueprints.');
      }
      break;

    case 'blanc_day13':
      if (decision === 'DETAIN') {
        story.loyalty += 2;
        addLog('Hai arrestato l\'Ambasciatore Blanc nonostante l\'immunità!', 'You detained Ambassador Blanc despite diplomatic immunity!');
      }
      break;

    case 'nadia_day14':
      if (decision === 'APPROVE') {
        story.mercy += 1; story.lantern += 1;
        giftedKeepsake = 'nadia_feather';
        addLog('Hai lasciato passare Nonna Nadia con i suoi piccioni viaggiatori.', 'You let Grandma Nadia pass with her homing pigeons.');
      }
      break;

    case 'jozef_day15':
      if (decision === 'APPROVE') {
        story.mercy += 3;
        giftedKeepsake = 'jozef_candle';
        addLog('Hai chiuso un occhio sul carro funebre di Jozef, salvando un bambino.', 'You looked away at Jozef\'s funeral hearse, saving a child.');
      } else {
        story.loyalty += 2;
        addLog('Hai bloccato il carro funebre di Jozef.', 'You stopped Jozef\'s funeral hearse.');
      }
      break;

    case 'zeman_day20':
      if (decision === 'APPROVE') {
        story.lantern += 2; story.mercy += 1;
        addLog('Hai salvato il fisico Dr. Zeman dopo il crollo del Tunnel 47.', 'You saved physicist Dr. Zeman after Tunnel 47 collapsed.');
      } else if (decision === 'DETAIN') {
        story.loyalty += 3;
        addLog('Hai consegnato il Dr. Zeman al Ministero.', 'You handed Dr. Zeman over to the Ministry.');
      }
      break;

    case 'samira_day22':
      if (decision === 'APPROVE') {
        story.flags.samiraApproved = true; story.mercy += 3;
        giftedKeepsake = 'sato_calligraphy';
        addLog('Hai onorato il "Visto per la Vita" del Console Sato, salvando Samira.', 'You honored Consul Sato\'s "Visa for Life", saving Samira.');
      } else {
        story.loyalty += 2;
        addLog('Hai respinto il visto scritto a mano dal Console Sato.', 'You rejected Consul Sato\'s handwritten visa.');
      }
      break;

    case 'mira_day25':
      if (traveler.rewardGift > 0) {
        giftCredits = traveler.rewardGift; healFamily = true;
        addLog('La Dott.ssa Mira è tornata con medicine e 30 Koroni di gratitudine!', 'Dr. Mira returned with medicine and 30 Koroni of gratitude!');
      }
      break;

    case 'pilot_day26':
      if (decision === 'APPROVE') {
        story.lantern += 2; story.mercy += 1;
        addLog('Hai aiutato il pilota disertore Goran a mettersi in salvo.', 'You helped defector pilot Goran reach safety.');
      } else if (decision === 'DETAIN') {
        story.loyalty += 2;
        addLog('Hai arrestato il pilota disertore Goran.', 'You detained defector pilot Goran.');
      }
      break;

    case 'milo_day35':
      if (decision === 'APPROVE') {
        story.mercy += 1;
        giftedKeepsake = 'milo_pennant';
        addLog('Dopo tanti pastelli, Milo è finalmente entrato con un passaporto vero!', 'After all those crayons, Milo finally entered on a real passport!');
      }
      break;

    case 'assassin_day38':
      if (decision === 'DETAIN') {
        giftCredits = 25; story.loyalty += 2; story.mercy += 1;
        addLog('EROE: hai scoperto la bomba allo Scanner X e salvato lo Sportello 4 (+25 Kr)!', 'HERO: you spotted the bomb on X-Ray and saved Booth 4 (+25 Kr)!');
      }
      break;

    case 'daria_day39':
      if (decision === 'APPROVE') {
        story.flags.tapeAired = true; story.lantern += 3;
        giftedKeepsake = 'daria_cassette';
        addLog('Hai lasciato passare Daria: la sua cassetta ha smascherato Vekler via radio!', 'You let Daria pass: her cassette exposed Vekler over pirate radio!');
      } else {
        story.loyalty += 3;
        addLog('Hai fermato la cassetta pirata di Daria.', 'You stopped Daria\'s pirate radio cassette.');
      }
      break;

    case 'vekler_day46':
      if (decision === 'DETAIN') {
        story.flags.veklerArrested = true; story.lantern += 2; story.loyalty += 2;
        addLog('GIUSTIZIA: hai arrestato l\'ex Vice-Ministro Vekler in fuga!', 'JUSTICE: you arrested fleeing Deputy Minister Vekler!');
      } else if (decision === 'APPROVE') {
        addLog('Hai lasciato fuggire il tuo vecchio superiore Vekler oltre il muro.', 'You let your former supervisor Vekler flee past the wall.');
      }
      break;

    case 'viktor_day49':
      if (decision === 'APPROVE') {
        story.flags.viktorApproved = true; story.lantern += 3;
        addLog('Hai aperto la strada a Viktor per la Notte della Sbarra a Krasnograd!', 'You cleared Viktor\'s way for the Night of the Barrier in Krasnograd!');
      } else {
        story.loyalty += 3;
        addLog('Hai respinto l\'ultimo appello di Viktor.', 'You rejected Viktor\'s final appeal.');
      }
      break;

    case 'alpine_doc_day52':
      if (decision === 'APPROVE') { story.mercy += 2; healFamily = true; addLog('Hai lasciato passare i medicinali della Dott.ssa Klara sul Passo Drava.', 'You let Dr. Klara\'s mountain medicine through Drava Pass.'); }
      else { story.loyalty += 2; addLog('Hai sequestrato le fiale della Dott.ssa Klara al Passo Drava.', 'You seized Dr. Klara\'s vials at Drava Pass.'); }
      break;

    case 'pow_envoy_day56':
      if (decision === 'APPROVE') { story.mercy += 3; addLog('Hai salvato lo scambio dei 12 prigionieri al Passo Drava!', 'You saved the 12-prisoner repatriation at Drava Pass!'); }
      else { story.loyalty += 2; addLog('Hai respinto l\'inviato Marek bloccando lo scambio prigionieri.', 'You denied envoy Marek, stalling the POW swap.'); }
      break;

    case 'avalanche_guide_day68':
      if (decision === 'APPROVE') { story.mercy += 3; addLog('Hai fatto passare Lukas con l\'insulina salvavita oltre la valanga.', 'You let Lukas pass with life-saving insulin past the avalanche.'); }
      else { story.loyalty += 1; addLog('Hai applicato le regole respingendo la guida alpina Lukas.', 'You enforced the rules and denied alpine guide Lukas.'); }
      break;

    case 'drava_bomber_day74':
      if (decision === 'DETAIN') { giftCredits = 30; story.loyalty += 3; story.mercy += 1; addLog('EROE A PASSO DRAVA: hai fermato l\'attentatore del trattato (+30 Kr)!', 'HERO AT DRAVA PASS: you stopped the treaty bomber (+30 Kr)!'); }
      break;

    case 'sub_eng_day83':
      if (decision === 'APPROVE') { story.lantern += 2; story.mercy += 2; addLog('Hai aiutato l\'ingegnere navale Henrik Holm a fuggire da Vinterhavn.', 'You helped submarine engineer Henrik Holm flee Vinterhavn.'); }
      else { story.loyalty += 3; addLog('Hai fermato l\'ingegnere disertore Henrik Holm al Porto M9.', 'You stopped defector engineer Henrik Holm at Port M9.'); }
      break;

    case 'ice_courier_day89':
      if (decision === 'DETAIN') { giftCredits = 25; story.loyalty += 3; addLog('Hai smantellato il corriere della rete di Frost al Porto M9 (+25 Kr).', 'You dismantled Frost\'s courier at Port M9 (+25 Kr).'); }
      else if (decision === 'APPROVE') { story.lantern += 1; addLog('Hai lasciato passare Freja con i suoi microfilm sul Mar Grigio.', 'You let Freja slip past with her Grey Sea microfilm.'); }
      break;

    case 'lantern_capt_day94':
      if (decision === 'APPROVE') { story.lantern += 3; story.mercy += 3; addLog('Hai fatto salpare la Nave delle Lanterne con 30 famiglie in salvo!', 'You let the Lantern Vessel sail with 30 families to safety!'); }
      else { story.loyalty += 3; addLog('Hai bloccato la Nave delle Lanterne al Terminal M9.', 'You halted the Lantern Vessel at Terminal M9.'); }
      break;

    case 'summit_envoy_day99':
      if (decision === 'APPROVE') { story.mercy += 2; story.lantern += 2; addLog('Hai permesso all\'Amb. Sofia di raggiungere il Vertice dei Sei Confini.', 'You cleared Amb. Sofia for the Six-Border Summit.'); }
      else { story.loyalty += 2; addLog('Hai respinto l\'Amb. Sofia per il permesso scaduto.', 'You turned away Amb. Sofia over an expired permit.'); }
      break;

    default:
      if (traveler.storyId.startsWith('inf_lantern_courier_')) {
        if (decision === 'APPROVE') { story.lantern += 2; story.mercy += 1; addLog(`Hai aiutato il corriere clandestino ${traveler.name}.`, `You aided underground courier ${traveler.name}.`); }
        else { story.loyalty += 2; addLog(`Hai fermato il corriere ${traveler.name} allo sportello.`, `You stopped courier ${traveler.name} at the booth.`); }
      } else if (traveler.storyId.startsWith('inf_smuggler_spy_')) {
        if (decision === 'DETAIN') { giftCredits = 25; story.loyalty += 2; addLog(`Arrestato infiltrato armato ${traveler.name} (+25 Kr)!`, `Detained armed infiltrator ${traveler.name} (+25 Kr)!`); }
      } else if (traveler.storyId.startsWith('inf_corrupt_magnate_')) {
        if (decision === 'DENY') { story.loyalty += 1; addLog(`Hai rifiutato le pressioni del magnate ${traveler.name}.`, `You refused pressure from tycoon ${traveler.name}.`); }
      }
      break;
  }

  return { giftCredits, healFamily, giftedKeepsake };
}

/**
 * Returns a tailored 3-beat post-stamp conversation [inspectorLine1, characterReply, inspectorClosing]
 * (plus portrait mood & optional booth shake) for EVERY key story character on APPROVE, DENY, or DETAIN!
 */
export function getStoryPostDecisionConv(traveler, decision, story) {
  if (!traveler || !traveler.storyId || traveler.storyId.startsWith('supervisor_')) return null;
  const lang = getLang();
  const pickLang = (itArr, enArr, mood = 'neutral', shake = false) => ({
    lines: lang === 'it' ? itArr : enArr,
    mood,
    shake
  });

  const id = traveler.storyId;
  const d = decision; // 'APPROVE' | 'DENY' | 'DETAIN'

  // Infinite procedural story archetypes (Day 51+)
  if (id.startsWith('inf_lantern_courier_')) {
    if (d === 'APPROVE') return pickLang(
      ['Timbro apposto. Vada subito, prima che cambino le guardie.', 'Le Lanterne ricorderanno questo gesto anche oltre questo confine. Grazie, ispettore.', 'Scompaia in fretta tra la folla.'],
      ['Stamped. Go now before the guards rotate.', 'The Lanterns will remember this even past this border. Thank you, inspector.', 'Disappear into the crowd quickly.'],
      'happy'
    );
    if (d === 'DENY') return pickLang(
      ['Questo sigillo è contraffatto. Non posso lasciarla passare.', 'Speravo che anche qui avesse conservato il coraggio... me ne vado.', 'Qui comando il regolamento, non le speranze. Indietro.'],
      ['This seal is forged. I cannot let you pass.', 'I hoped you still carried courage at this post... I am leaving.', 'The rulebook governs here, not hope. Step back.'],
      'pleading'
    );
    return pickLang(
      ['Documenti falsi e attività clandestina. Guardie, arrestatelo subito!', 'Puoi fermare un corriere, ispettore, ma non fermerai mai il messaggio!', 'Lo spiegherà agli interrogatori. Portatelo via.'],
      ['Forged papers and underground activity. Guards, detain them now!', 'You can stop one courier, inspector, never the message!', 'Explain it to interrogation. Take them away.'],
      'angry', true
    );
  }

  if (id.startsWith('inf_corrupt_magnate_')) {
    if (d === 'APPROVE') return pickLang(
      ['Ecco il suo passaporto timbrato. Può procedere.', 'Ah! Finalmente un funzionario che capisce il valore dei soldi. Ottimo affare.', 'Si allontani subito prima che qualcuno faccia domande.'],
      ['Here is your stamped passport. You may proceed.', 'Ah! Finally an official who understands the value of gold. Pleasure doing business.', 'Move along before anyone asks questions.'],
      'happy'
    );
    if (d === 'DENY') return pickLang(
      ['Il suo passaporto è scaduto e i suoi soldi non cambiano nulla. Respinto.', 'Rifiuta i miei Koroni?! Farò una telefonata al Ministero, vedrà chi comanda!', 'Chiami pure chi vuole. Da qui non passa.'],
      ['Your passport is expired and your money changes nothing. Denied.', 'Turning down my Koroni?! One phone call to the Ministry and you are finished!', 'Call whoever you like. You are not crossing.'],
      'angry', true
    );
    return pickLang(
      ['Tentata corruzione e documenti irregolari. Guardie, trattenetelo!', 'GIÙ LE MANI! Non avete idea di chi state arrestando!', 'In cella siete tutti uguali. Portatelo via.'],
      ['Attempted bribery and invalid papers. Guards, hold them!', 'HANDS OFF! You have no idea who you are detaining!', 'Inside a cell everyone is equal. Take them away.'],
      'angry', true
    );
  }

  if (id.startsWith('inf_smuggler_spy_')) {
    if (d === 'APPROVE') return pickLang(
      ['Tutto registrato. Può attraversare il confine.', 'Saggia scelta guardare altrove, ispettore. Ci rivedremo nell\'ombra.', 'Avanti il prossimo...'],
      ['All logged. You may cross the border.', 'Wise choice looking the other way, inspector. We will meet again in the shadows.', 'Next in line...'],
      'happy'
    );
    if (d === 'DENY') return pickLang(
      ['So cosa nasconde sotto quel cappotto. Torni indietro immediatamente.', 'Hai fiuto, burocrate... ma questa partita non finisce oggi.', 'Sparisca prima che prema il pulsante rosso.'],
      ['I know what you hide under that coat. Turn back immediately.', 'Sharp nose, bureaucrat... yet this game does not end today.', 'Vanish before I hit the red button.'],
      'angry', true
    );
    return pickLang(
      ['Contrabbando confermato allo Scanner X! Guardie, disarmatelo subito!', 'Maledetto scanner! I miei superiori ti faranno pentire di questo arresto!', 'Ottimo lavoro, guardie. Portatelo dritto in cella!'],
      ['Contraband confirmed on X-Ray! Guards, disarm them immediately!', 'Curse that scanner! My superiors will make you regret this arrest!', 'Good work, guards. Straight to the holding cell!'],
      'angry', true
    );
  }

  const TABLE = {
    tomas_day1: {
      APPROVE: pickLang(
        ['I suoi documenti sono in regola, signor Varga. Può passare.', 'Grazie, ispettore! La prego, mia moglie Clara è proprio dietro di me... guardi col cuore!', 'Esaminerò anche i suoi documenti quando arriverà allo sportello.'],
        ['Your papers are in order, Mr. Varga. You may pass.', 'Thank you, inspector! Please, my wife Clara is right behind me... look with your heart!', 'I will inspect her papers when she steps up.'],
        'happy'
      ),
      DENY: pickLang(
        ['Mi spiace signor Varga, oggi non posso autorizzare il suo ingresso.', 'Cosa?! Ma le mie carte erano perfette! E mia moglie?! Cosa le dirò?!', 'La decisione è presa. Faccia spazio al prossimo.'],
        ['I am sorry Mr. Varga, I cannot clear your entry today.', 'What?! My papers were spotless! What about my wife?!', 'Decision is final. Step aside for the next person.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Fermo lì! Guardie, trattenete quest\'uomo!', 'Ma sono innocente! Clara! CLARA, SCAPPA!', 'Portatelo dentro.'],
        ['Hold it! Guards, detain this man!', 'I am innocent! Clara! CLARA, RUN!', 'Take him inside.'],
        'angry', true
      )
    },
    clara_day1: {
      APPROVE: pickLang(
        ['Ecco il suo passaporto, signora Varga. Corra a raggiungere suo marito.', 'Oh Dio... grazie! Grazie con tutto il cuore! Non dimenticheremo mai il suo volto!', 'Vada in fretta, prima che qualcuno controlli il registro...'],
        ['Here is your passport, Mrs. Varga. Run and catch up with your husband.', 'Oh God... thank you! Thank you with all my heart! We will never forget your face!', 'Hurry along before anyone checks the ledger...'],
        'happy'
      ),
      DENY: pickLang(
        ['Il passaporto è scaduto, signora Varga. Non posso farla passare.', 'No, la scongiuro! Tomas è appena passato di là! Non può separarci così!', 'Mi dispiace davvero... ma gli ordini non ammettono eccezioni.'],
        ['Your passport is expired, Mrs. Varga. I cannot let you cross.', 'No, I beg you! Tomas just crossed to the other side! Don\'t tear us apart!', 'I truly am sorry... orders allow no exceptions.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Documento irregolare. Guardie, scortate via la signora.', 'NO! Volevo solo riabbracciare mio marito! Siete dei mostri!', 'Portatela via...'],
        ['Irregular document. Guards, escort this woman away.', 'NO! I only wanted to hold my husband again! You are monsters!', 'Take her away...'],
        'angry', true
      )
    },
    viktor_day2: {
      APPROVE: pickLang(
        ['Le sue carte tornano, signor Orlov. Può andare.', 'Bene. Legga bene quella nota quando sarà solo... Elena arriverà tra poco.', 'Tenga bassa la voce e proceda.'],
        ['Your papers check out, Mr. Orlov. Go ahead.', 'Good. Read that note carefully when you are alone... Elena arrives shortly.', 'Keep your voice down and move along.'],
        'happy'
      ),
      DENY: pickLang(
        ['Oggi non la faccio passare, signor Orlov. Torni indietro.', 'Capisco. Ma quella nota resta sulla sua scrivania... decida chi vuole essere.', 'Non ho bisogno di prediche. Fuori dalla fila.'],
        ['I am turning you back today, Mr. Orlov.', 'Understood. Yet that note stays on your desk... decide who you want to be.', 'I don\'t need lectures. Out of line.'],
        'nervous'
      ),
      DETAIN: pickLang(
        ['Cospirazione contro il Ministero! Guardie, arrestatelo!', 'Arresti pure me, ispettore: ci sono centinaia di Lanterne già accese in città!', 'Chiudete la cella.'],
        ['Conspiracy against the Ministry! Guards, detain him!', 'Arrest me all you want, inspector: hundreds of Lanterns are already lit across the city!', 'Lock the cell.'],
        'angry', true
      )
    },
    elena_day2: {
      APPROVE: pickLang(
        ['Permesso registrato. Può attraversare il confine, signora Solis.', 'Le Lanterne non dimenticano chi accende una luce nel buio, ispettore. Ci rivedremo presto.', 'Sparisca in fretta prima che arrivino i controlli.'],
        ['Permit logged. You may cross the border, Ms. Solis.', 'The Lanterns never forget those who light a flame in the dark, inspector. We will meet again.', 'Disappear quickly before audits arrive.'],
        'happy'
      ),
      DENY: pickLang(
        ['Il numero sul permesso non coincide con il passaporto. Non può entrare.', 'Capisco... la paura vince ancora una volta. Speravo che lei fosse diverso.', 'Sto solo facendo il mio dovere. Avanti il prossimo.'],
        ['The permit number does not match your passport. Entry denied.', 'I see... fear wins once again. I hoped you were different.', 'I am only doing my duty. Next in line.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Permesso contraffatto e appartenenza alle Lanterne. Guardie, arrestatela!', 'Potete chiudere me in cella, ma non spegnerete mai la nostra voce!', 'Portatela dentro.'],
        ['Forged permit and Lantern ties. Guards, detain her!', 'You can lock me in a cell, yet you will never silence our voice!', 'Take her inside.'],
        'angry', true
      )
    },
    frost_day3: {
      APPROVE: pickLang(
        ['Passaporto timbrato. Può procedere.', 'Un ispettore che non legge il bollettino dei ricercati... affascinante. Arrivederci.', 'Vada pure...'],
        ['Passport stamped. You may proceed.', 'An inspector who ignores the wanted bulletin... fascinating. Farewell.', 'Move along...'],
        'happy'
      ),
      DENY: pickLang(
        ['Oggi da qui non entra. Si allontani subito dallo sportello.', 'Troppo cauto per arrestarmi, troppo vigliacco per farmi passare. Ci rivedremo.', 'Non sfidi la sorte. Indietro!'],
        ['You are not entering today. Step away from the booth immediately.', 'Too timid to arrest me, too scared to let me pass. We will meet again.', 'Don\'t push your luck. Step back!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['"Frost"... la riconosco dal bollettino del Ponte Grigio. Guardie, arrestatelo!', 'Maledizione! Hai l\'occhio lungo, ispettore... ma la mia rete è ovunque!', 'È finita per lei, Frost. Portatelo in cella!'],
        ['"Frost"... I recognize you from the Grey Bridge bulletin. Guards, detain him!', 'Damn it! Sharp eyes, inspector... yet my network is everywhere!', 'It\'s over for you, Frost. Lock him up!'],
        'angry', true
      )
    },
    mira_day5: {
      APPROVE: pickLang(
        ['Faccia attenzione a quel cappotto, dottoressa. Può attraversare.', 'Lei ha appena salvato un intero reparto pediatrico! Ho lasciato degli antibiotici anche per la sua famiglia.', 'Grazie, dottoressa. Ora corra in ospedale!'],
        ['Watch that heavy coat, doctor. You may cross.', 'You just saved an entire children\'s ward! I slipped antibiotics on the ledge for your family too.', 'Thank you, doctor. Now hurry to the hospital!'],
        'happy'
      ),
      DENY: pickLang(
        ['Non posso chiudere un occhio sulle fiale non dichiarate. Deve tornare indietro.', 'Ma quei bambini moriranno stanotte mentre i carri armati bloccano le strade!', 'Ho le mani legate, dottoressa. Torni indietro.'],
        ['I cannot look past undeclared vials. You must turn back.', 'Those children will die tonight while tanks block the roads!', 'My hands are tied, doctor. Turn back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Contrabbando rilevato allo Scanner X. Guardie, sequestrate le fiale!', 'State arrestando un medico che porta antibiotici?! Che Dio vi perdoni!', 'Portatela negli uffici del Ministero.'],
        ['Contraband detected on X-Ray. Guards, seize the vials!', 'You are arresting a doctor carrying antibiotics?! God forgive you!', 'Escort her to Ministry detention.'],
        'angry', true
      )
    },
    tomas_day7: {
      APPROVE: story?.flags?.claraApproved
        ? pickLang(
          ['Tutto in ordine, signor Varga. Saluti Clara da parte mia.', 'Lo farò, ispettore! Tenga stretto quei 25 Koroni — ci ha ridato la vita!', 'Buon rientro a casa, Tomas.'],
          ['All in order, Mr. Varga. Give Clara my regards.', 'I will, inspector! Keep those 25 Koroni safe—you gave us our lives back!', 'Safe journey home, Tomas.'],
          'happy'
        )
        : pickLang(
          ['I documenti sono regolari. Può passare.', 'Spero che dorma bene la notte col suo regolamento perfetto, ispettore.', 'Avanti il prossimo...'],
          ['Your documents are valid. You may pass.', 'I hope you sleep soundly with your spotless rulebook, inspector.', 'Next in line...'],
          'angry'
        ),
      DENY: pickLang(
        ['Non posso autorizzare il passaggio oggi, signor Varga.', 'Prima mia moglie, ora me?! Che razza di uomo siete diventato?!', 'Torni indietro.'],
        ['I cannot authorize your crossing today, Mr. Varga.', 'First my wife, now me?! What kind of man have you become?!', 'Turn back.'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['Guardie, trattenete questo cittadino!', 'NON HO FATTO NIENTE! Siete impazzito?!', 'Portatelo via.'],
        ['Guards, detain this citizen!', 'I DID NOTHING WRONG! Have you lost your mind?!', 'Take him away.'],
        'angry', true
      )
    },
    sofia_day8: {
      APPROVE: pickLang(
        ['Passaporto timbrato, "Granduchessa". Può attraversare.', 'Un vero gentiluomo! La corte di Solennya non dimentica mai chi la serve con grazia.', 'Si allontani prima che controlli di nuovo la mappa...'],
        ['Passport stamped, "Grand Duchess". You may cross.', 'A true gentleman! The court of Solennya never forgets gracious service.', 'Move along before I check the map again...'],
        'happy'
      ),
      DENY: pickLang(
        ['"Solvakia" non esiste su nessuna mappa ufficiale. Respinta.', 'Insolente! Un giorno quando tornerò sul trono ricorderò questo affronto!', 'Nel frattempo si faccia stampare un passaporto vero.'],
        ['"Solvakia" exists on no official map. Denied.', 'Insolent clerk! When I reclaim my throne I shall remember this insult!', 'Until then, get a real passport printed.'],
        'angry'
      ),
      DETAIN: pickLang(
        ['Passaporto falso e tentata corruzione. Guardie, arrestatela!', 'OSATE TOCCARE SANGUE REALE?! Scatenerò uno scandalo diplomatico!', 'Portate via "Sua Altezza".'],
        ['Forged passport and attempted bribery. Guards, arrest her!', 'YOU DARE TOUCH ROYAL BLOOD?! I will spark a diplomatic crisis!', 'Escort "Her Highness" away.'],
        'angry', true
      )
    },
    konrad_day10: {
      APPROVE: pickLang(
        ['Vai, Konrad. Non voltarti indietro.', 'Grazie, fratello... prendi questa vecchia toppa della mia divisa. Non ti scorderò mai.', 'Corri prima che arrivi la pattuglia!'],
        ['Go, Konrad. Don\'t look back.', 'Thank you, brother... take my old uniform patch. I will never forget you.', 'Run before the patrol spots you!'],
        'happy'
      ),
      DENY: pickLang(
        ['Senza Carta d\'Identità non posso farti passare, Konrad.', 'Allora per me è finita... mi prenderanno prima di sera. Addio.', 'Mi dispiace, soldato. Non posso rischiare la mia famiglia.'],
        ['Without an Identity Card I cannot clear you, Konrad.', 'Then I am finished... they will catch me before nightfall. Farewell.', 'I am sorry, soldier. I cannot risk my family.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Disertore del Settore 1! Guardie, bloccatelo subito!', 'Traditore! Anche tu obbedisci ciecamente a chi ci manda a sparare sui civili!', 'Portatelo alla corte marziale.'],
        ['Sector 1 defector! Guards, seize him immediately!', 'Traitor! You blindly obey the very men ordering us to shoot civilians!', 'Take him to military detention.'],
        'angry', true
      )
    },
    reinhard_day12: {
      APPROVE: pickLang(
        ['Tutto registrato, ingegner Falk. Buona fortuna sotto il panificio.', 'Cinquanta famiglie ti dovranno la libertà! Tieni uno schizzo del tunnel come promessa.', 'Faccia presto e non si faccia notare.'],
        ['All logged, Engineer Falk. Good luck beneath the bakery.', 'Fifty families will owe you their freedom! Keep a sketch of the tunnel as my promise.', 'Hurry and stay out of sight.'],
        'happy'
      ),
      DENY: pickLang(
        ['Non posso far passare quei microfilm. Torni indietro, ingegnere.', 'Senza i piani il tunnel crollerà... cinquanta persone restano intrappolate!', 'Non è una mia responsabilità. Indietro.'],
        ['I cannot let those microfilms through. Turn back, engineer.', 'Without the plans the tunnel will collapse... fifty people stay trapped!', 'Not my responsibility. Step back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Piani clandestini rilevati allo Scanner X! Guardie, arrestatelo!', 'NO! Se prendete i progetti scoprirete l\'intero Tunnel 47!', 'Ottimo colpo. Portatelo al Ministero!'],
        ['Clandestine blueprints found on X-Ray! Guards, arrest him!', 'NO! If you take the plans you will expose all of Tunnel 47!', 'Major catch. Haul him to the Ministry!'],
        'angry', true
      )
    },
    blanc_day13: {
      APPROVE: pickLang(
        ['Può procedere, Signor Ambasciatore.', 'Finalmente qualcuno che conosce il proprio posto. Ottimo lavoro.', 'Buon proseguimento...'],
        ['You may proceed, Mr. Ambassador.', 'Finally someone who knows their place. Splendid work.', 'Safe travels...'],
        'happy'
      ),
      DENY: pickLang(
        ['Immunità o no, con quei pacchi addosso da qui non passa, Ambasciatore.', 'Scandaloso! Il mio governo chiederà la sua testa entro stasera!', 'Scriva pure la sua protesta formale. Indietro.'],
        ['Immunity or not, you are not crossing with those packets, Ambassador.', 'Outrageous! My government will demand your head by tonight!', 'File your formal protest then. Step back.'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['Nessuna immunità copre il contrabbando! Guardie, arrestatelo!', 'COME OSATE AMMANETTARE UN AMBASCIATORE?! È UN INCIDENTE INTERNAZIONALE!', 'Lo spiegherà al Ministro. Portatelo via!'],
        ['No immunity covers smuggling! Guards, arrest him!', 'HOW DARE YOU CUFF AN AMBASSADOR?! THIS IS AN INTERNATIONAL INCIDENT!', 'Tell it to the Minister. Take him away!'],
        'angry', true
      )
    },
    nadia_day14: {
      APPROVE: pickLang(
        ['Vada pure dai suoi piccioni, Nonna Nadia.', 'Che caro ragazzo! Tieni una piuma portafortuna, i miei nipoti pregheranno per te.', 'Stia attenta al ghiaccio, signora.'],
        ['Go tend your pigeons, Grandma Nadia.', 'What a sweet boy! Keep a lucky feather—my grandchildren will pray for you.', 'Watch the ice outside, ma\'am.'],
        'happy'
      ),
      DENY: pickLang(
        ['Sappiamo entrambi che non è solo mangime, signora Petrov. Torni a casa.', 'Ah, voi giovani burocrati non capite l\'amore di una nonna... pazienza.', 'Torni a casa al caldo, signora.'],
        ['We both know that isn\'t just birdseed, Mrs. Petrov. Go home.', 'Ah, you young bureaucrats never understand a grandmother\'s love... so be it.', 'Head home to the warmth, ma\'am.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Microfilm nascosti! Guardie, accompagnate la signora negli uffici.', 'Arrestate una povera vecchia per qualche piccione?! Vergognatevi!', 'Portatela dentro con calma.'],
        ['Hidden microfilm! Guards, escort this woman to detention.', 'Arresting a poor old lady over a few pigeons?! Shame on you!', 'Escort her inside gently.'],
        'angry', true
      )
    },
    jozef_day15: {
      APPROVE: pickLang(
        ['Ecco il permesso funebre... guidi piano, Jozef, e porti quel bambino da sua madre.', '(Occhi lucidi) Che Dio la benedica per sempre, ispettore. Tenga questa candela... lei ha salvato un\'anima.', 'Vada subito prima che le guardie aprano il carro!'],
        ['Here is the funeral permit... drive slowly, Jozef, and bring that child to his mother.', '(Eyes glistening) God bless you forever, inspector. Keep this candle... you saved a soul.', 'Go quickly before the guards inspect the hearse!'],
        'happy'
      ),
      DENY: pickLang(
        ['Il nome non coincide, Jozef. Non posso lasciare passare il carro.', 'No... il piccolo è lì dentro al freddo da due ore! Sua madre lo sta aspettando!', 'Non posso farlo. Giri il carro e torni indietro.'],
        ['The name doesn\'t match, Jozef. I cannot clear the hearse.', 'No... the little boy has been freezing inside for two hours! His mother is waiting!', 'I cannot do it. Turn the hearse around.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Documenti falsificati. Guardie, perquisite il carro funebre!', 'NO! LASCIATE STARE IL BAMBINO! PRENDETE ME, NON LUI!', 'Portatelo dentro...'],
        ['Falsified papers. Guards, search the funeral hearse!', 'NO! LEAVE THE CHILD ALONE! TAKE ME, NOT HIM!', 'Take him inside...'],
        'angry', true
      )
    },
    viktor_day18: {
      APPROVE: pickLang(
        ['Tutto in ordine, Viktor. Può andare.', 'Ricorda il nome: Dr. Aleksandr Zeman, tra due giorni. Tieni gli occhi aperti.', 'Vada prima che torni la luce piena.'],
        ['All in order, Viktor. Go ahead.', 'Remember the name: Dr. Aleksandr Zeman, in two days. Keep your eyes open.', 'Move before full power returns.'],
        'happy'
      ),
      DENY: pickLang(
        ['Non mi fido dei vostri giochi nel buio, Orlov. Indietro.', 'Il Tunnel 47 si aprirà comunque, ispettore. Scegli bene da che parte stare.', 'Via dal mio sportello.'],
        ['I don\'t trust your games in the dark, Orlov. Step back.', 'Tunnel 47 opens either way, inspector. Choose carefully which side you stand on.', 'Step away from my window.'],
        'nervous'
      ),
      DETAIN: pickLang(
        ['Sabotaggio della rete elettrica! Guardie, arrestatelo!', 'Troppo tardi, ispettore! Il segnale è già partito!', 'Portatelo dentro!'],
        ['Sabotaging the power grid! Guards, arrest him!', 'Too late, inspector! The signal already went out!', 'Lock him up!'],
        'angry', true
      )
    },
    zeman_day20: {
      APPROVE: pickLang(
        ['Passaporto timbrato, dottor Zeman. Corra verso la stazione!', 'Mi ha appena salvato la vita! Il mondo saprà tutto ciò che il regime nascondeva!', 'Sparisca nella neve, presto!'],
        ['Passport stamped, Dr. Zeman. Run for the station!', 'You just saved my life! The world will learn every secret this regime buried!', 'Vanish into the snow, quickly!'],
        'happy'
      ),
      DENY: pickLang(
        ['È sul bollettino dei ricercati, dottore. Non posso farla passare.', 'Se torno indietro le pattuglie mi cattureranno in cinque minuti... addio, ispettore.', 'Non posso rischiare la prigione per lei. Indietro.'],
        ['You are on the wanted bulletin, doctor. I cannot clear you.', 'If I turn back patrols will catch me in five minutes... farewell, inspector.', 'I cannot risk prison for you. Step back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Dr. Aleksandr Zeman, ricercato dal Ministero! Guardie, arrestatelo subito!', 'NO! I miei appunti... se mi consegnate a Vekler nessuno saprà mai la verità!', 'Ordini del Ministero. Portatelo via!'],
        ['Dr. Aleksandr Zeman, Ministry fugitive! Guards, arrest him now!', 'NO! My notes... if you hand me to Vekler the truth dies with me!', 'Ministry orders. Take him away!'],
        'angry', true
      )
    },
    samira_day22: {
      APPROVE: pickLang(
        ['Il visto del Console Sato per me vale più di ogni timbro. Può passare, Samira.', 'Grazie! Il Console aveva ragione su di lei! Tenga questa calligrafia che mi ha donato per chi ci avrebbe aiutati!', 'Buona nuova vita, Samira.'],
        ['Consul Sato\'s visa means more to me than any Ministry seal. Pass, Samira.', 'Thank you! The Consul was right about you! Keep this calligraphy he gave me for whoever showed mercy!', 'Wishing you a safe new life, Samira.'],
        'happy'
      ),
      DENY: pickLang(
        ['Questo sigillo non è riconosciuto dal Ministero. Devo respingerla.', 'Ma il Console Sato ha rischiato la carriera per firmarlo! Dove possiamo andare adesso?!', 'Mi spiace profondamente... ma non posso timbrarlo.'],
        ['This seal is unrecognized by the Ministry. I must deny entry.', 'Consul Sato risked everything to sign it! Where can we go now?!', 'I am deeply sorry... I cannot stamp it.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Sigillo non autorizzato. Guardie, trattenete la viaggiatrice.', 'NO! Siamo solo profughi! Che male abbiamo fatto?!', 'Portatela agli accertamenti.'],
        ['Unauthorized seal. Guards, hold this traveler.', 'NO! We are only refugees! What crime did we commit?!', 'Take her for processing.'],
        'angry', true
      )
    },
    silk_day24: {
      APPROVE: pickLang(
        ['Biancheria registrata. Può andare.', 'Molto perspicace a non fare troppe domande, ispettore. Buona giornata.', 'Avanti il prossimo...'],
        ['Linen shipment logged. Go ahead.', 'Very clever not to ask too many questions, inspector. Good day.', 'Next in line...'],
        'happy'
      ),
      DENY: pickLang(
        ['Il sesso sul passaporto non corrisponde affatto. Torni indietro.', 'Peccato... pensavo che avessimo un accordo. Alla prossima, ispettore.', 'Non ci sarà una prossima volta.'],
        ['The sex on your passport does not match at all. Turn back.', 'A pity... I thought we had an understanding. Until next time, inspector.', 'There won\'t be a next time.'],
        'nervous'
      ),
      DETAIN: pickLang(
        ['Identità falsa! Agente Seta, sei scoperto. Guardie, arrestatelo!', 'D\'accordo, d\'accordo, hai vinto stavolta! Ma Solennya paga sempre i suoi debiti!', 'Portatelo dritto agli interrogatori!'],
        ['Fake identity! Agent Silk, your cover is blown. Guards, arrest him!', 'Fine, fine, you win this round! Solennya always pays its debts!', 'Straight to interrogation!'],
        'angry', true
      )
    },
    mira_day25: {
      APPROVE: story?.flags?.miraApproved
        ? pickLang(
          ['Tutto perfetto, dottoressa Mira. Grazie infinite per le medicine.', 'È il minimo dopo quello che ha fatto per i miei piccoli pazienti. Buon inverno alla sua famiglia!', 'Buon viaggio, dottoressa!'],
          ['Spotless papers, Dr. Mira. Thank you endlessly for the medicine.', 'It\'s the least I could do after what you did for my young patients. Warm winter to your family!', 'Safe travels, doctor!'],
          'happy'
        )
        : pickLang(
          ['I suoi documenti oggi sono in regola. Può passare.', 'Spero che stavolta nessuno muoia fuori da questo vetro mentre lei controlla i timbri.', 'Può procedere, dottoressa.'],
          ['Your papers are valid today. You may pass.', 'I hope nobody dies outside this glass while you inspect stamps today.', 'You may proceed, doctor.'],
          'angry'
        ),
      DENY: pickLang(
        ['Oggi devo negarle l\'ingresso, dottoressa.', 'Ancora?! Non ha davvero un briciolo di coscienza!', 'Faccia spazio al prossimo.'],
        ['I must deny your entry today, doctor.', 'Again?! You truly have no conscience left!', 'Step aside for the next person.'],
        'angry'
      ),
      DETAIN: pickLang(
        ['Guardie, trattenete la dottoressa!', 'Arrestare me quando ho tutto in regola?! Che follia!', 'Portatela via.'],
        ['Guards, hold the doctor!', 'Detaining me when every paper is valid?! Madness!', 'Take her away.'],
        'angry', true
      )
    },
    pilot_day26: {
      APPROVE: pickLang(
        ['Ecco il timbro, Tenente Goran. Che trovi pace oltre il confine.', 'Ha salvato un uomo che ha rifiutato di uccidere innocenti. Grazie, ispettore!', 'Sparisca subito prima che arrivino gli agenti di Mardovia!'],
        ['Stamped, Lieutenant Goran. May you find peace past the border.', 'You saved a man who refused to bomb innocents. Thank you, inspector!', 'Disappear before Mardovian agents arrive!'],
        'happy'
      ),
      DENY: pickLang(
        ['La foto non è sua, Tenente. Non posso autorizzare il passaggio.', 'Mi stanno aspettando alla frontiera... se torno mi fucilano all\'alba!', 'Non posso falsificare il mio turno. Indietro.'],
        ['That photo isn\'t yours, Lieutenant. I cannot approve entry.', 'They are waiting at the border... if I go back I face a firing squad at dawn!', 'I cannot falsify my shift. Step back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Passaporto rubato e diserzione. Guardie, arrestatelo!', 'Consegnate un pilota che ha risparmiato i vostri civili?! Maledetti!', 'Portatelo via.'],
        ['Stolen passport and defection. Guards, detain him!', 'Handing over a pilot who spared your own civilians?! Curses on you!', 'Take him away.'],
        'angry', true
      )
    },
    sato_day28: {
      APPROVE: pickLang(
        ['Ecco il suo passaporto, Console Sato. È stato un onore.', 'L\'onore è mio, ispettore. Tenga viva la fiamma della coscienza in questa cabina.', 'Buon viaggio verso l\'esilio, Console.'],
        ['Here is your passport, Consul Sato. It has been an honor.', 'The honor is mine, inspector. Keep the flame of conscience alive inside this booth.', 'Safe journey into exile, Consul.'],
        'happy'
      ),
      DENY: pickLang(
        ['Mi spiace Console, non posso timbrare oggi.', 'Persino l\'esilio mi viene negato dalla burocrazia... che ironia.', 'Deve tornare indietro.'],
        ['I am sorry Consul, I cannot stamp this today.', 'Even exile is denied by bureaucracy... what bitter irony.', 'You must turn back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Guardie, trattenete il Console Sato!', 'Arrestate un uomo che ha firmato visti per salvare vite? La storia giudicherà entrambi.', 'Portatelo dentro.'],
        ['Guards, detain Consul Sato!', 'Arresting a man who signed visas to save lives? History will judge us both.', 'Take him inside.'],
        'angry'
      )
    },
    frost_day32: {
      APPROVE: pickLang(
        ['Passi pure... ma quella pistola non la voglio mai più vedere qui.', 'Promesso, ispettore. Ora posso sistemare i conti con Vekler una volta per tutte.', 'Sparisca in fretta!'],
        ['Go ahead... never bring that pistol near my booth again.', 'Promised, inspector. Now I can settle scores with Vekler once and for all.', 'Vanish quickly!'],
        'happy'
      ),
      DENY: pickLang(
        ['Con una pistola sulla schiena da qui non passa nessuno.', 'Vekler ti sta usando come uno scudo! Te ne pentirai quando cadrà!', 'Problemi suoi. Indietro!'],
        ['Nobody crosses my gate with a pistol strapped to their back.', 'Vekler is using you as a shield! You will regret this when he falls!', 'Your problem, not mine. Back!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['Arma nascosta allo Scanner X! Guardie, disarmatelo subito!', 'Sbagli bersaglio, ispettore! È Vekler il vero traditore, non io!', 'Lo dirà agli investigatori. Portatelo via!'],
        ['Concealed weapon on X-Ray! Guards, disarm him at once!', 'Wrong target, inspector! Vekler is the real traitor, not me!', 'Tell it to the investigators. Lock him up!'],
        'angry', true
      )
    },
    milo_day35: {
      APPROVE: pickLang(
        ['Incredibile, Milo... stavolta è davvero tutto in regola! Benvenuto a Valgravia!', 'SÌÌÌ!! CE L\'HO FATTA!! Tieni questo gagliardetto del grande Valkistan per la tua parete, amico mio!!', 'Haha, fai il bravo a Krasnograd, Milo!'],
        ['Unbelievable, Milo... every single paper is actually legit! Welcome to Valgravia!', 'YESSS!! I DID IT!! Keep this glorious Valkistan pennant for your wall, my friend!!', 'Haha, stay out of trouble in Krasnograd, Milo!'],
        'happy'
      ),
      DENY: pickLang(
        ['Mi spiace Milo, oggi non posso farti passare.', 'COSA?! Ma stavolta era un passaporto VERO! Ho fatto cinque ore di fila!! Tornerò coi pastelli allora!', 'Scusa Milo, riprova domani...'],
        ['Sorry Milo, I cannot let you in today.', 'WHAT?! It was a REAL passport this time! I waited five hours!! Back to crayons then!', 'Sorry Milo, try again tomorrow...'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Guardie, fermate Milo!', 'EHI!! Ma il passaporto era vero!! Amico, perché mi fai questo?!', 'Portatelo dentro...'],
        ['Guards, detain Milo!', 'HEY!! My passport was real!! Friend, why are you doing this?!', 'Take him inside...'],
        'angry', true
      )
    },
    assassin_day38: {
      APPROVE: pickLang(
        ['Può procedere...', 'Ahah! Che idiota! Tra cinque minuti lo Sportello 4 salta in aria!', 'COSA?! GUARDIE, FERMATELO!!'],
        ['You may proceed...', 'Haha! What an idiot! Five minutes and Booth 4 blows sky-high!', 'WHAT?! GUARDS, STOP HIM!!'],
        'angry', true
      ),
      DENY: pickLang(
        ['So cosa hai legato al petto! Torni subito indietro!', 'Maledetto scanner... ci rivedremo presto, burocrate!', 'Sparisca prima che chiami l\'esercito!'],
        ['I know what is strapped to your chest! Turn back immediately!', 'Curse that scanner... we will meet again soon, bureaucrat!', 'Vanish before I call the army!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['CARICA ESPLOSIVA ALLO SCANNER X!! GUARDIE, BLOCCATELO A TERRA!!', 'NO!! LASCIATEMI!! LO SPORTELLO DEVE SALTARE!!', 'Hai salvato tutti noi! Portatelo al carcere di massima sicurezza!'],
        ['EXPLOSIVE CHARGE ON X-RAY!! GUARDS, TACKLE HIM NOW!!', 'NO!! LET GO!! THIS CHECKPOINT MUST BURN!!', 'You saved us all! Haul him to maximum security!'],
        'angry', true
      )
    },
    daria_day39: {
      APPROVE: pickLang(
        ['Ecco il passaporto, Daria. Faccia ascoltare quella cassetta a tutta Valgravia.', 'Grazie!! Stasera alle nove accenda la radio! Tenga questa copia ricordo: la verità è libera!', 'Corra al trasmettitore, Daria!'],
        ['Here is your passport, Daria. Let all of Valgravia hear that tape.', 'Thank you!! Tune your radio at nine tonight! Keep this spare cassette: truth is free!', 'Run to the transmitter, Daria!'],
        'happy'
      ),
      DENY: pickLang(
        ['Non posso far passare materiale illegale, Daria. Torni indietro.', 'Così Vekler continuerà a mentire a milioni di persone... che delusione!', 'Non posso rischiare la mia pelle. Indietro.'],
        ['I cannot let contraband through, Daria. Turn back.', 'So Vekler keeps lying to millions... what a heartbreak!', 'I cannot risk my neck. Step back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Nastro clandestino sequestrato! Guardie, arrestatela!', 'Sequestrate pure me, ma qualcuno troverà un\'altra copia! Vekler cadrà!', 'Portatela dentro!'],
        ['Clandestine tape seized! Guards, detain her!', 'Arrest me all you want, someone else has a copy! Vekler will fall!', 'Take her inside!'],
        'angry', true
      )
    },
    minister_day42: {
      APPROVE: pickLang(
        ['Ecco il passaporto timbrato, signor Morozov. Buona fuga.', 'Molto bene. Un burocrate intelligente sa quando incassare e tacere.', 'Sparisca prima che la folla la riconosca.'],
        ['Stamped passport, Mr. Morozov. Safe escape.', 'Very good. A smart bureaucrat knows when to cash in and stay quiet.', 'Vanish before the crowd recognizes you.'],
        'happy'
      ),
      DENY: pickLang(
        ['Il suo passaporto è scaduto e il suo oro non mi compra, Morozov. Fuori!', 'Folle!! Quando i manifestanti entreranno in città finirai anche tu nei guai!', 'Almeno ci finirò con la coscienza pulita. Indietro!'],
        ['Your passport is expired and your gold won\'t buy me, Morozov. Out!', 'Fool!! When the crowds storm the city you will sink with us!', 'At least my conscience stays clean. Step back!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['Fuga di capitali e corruzione! Guardie, arrestatelo subito!', 'GIÙ LE MANI! Io ero un Vice-Segretario di Stato! Vi farò fucilare tutti!', 'Il suo regime è finito, Morozov. In cella!'],
        ['Flight of state gold and bribery! Guards, detain him now!', 'HANDS OFF! I was a Deputy State Secretary! I\'ll have you all shot!', 'Your regime is over, Morozov. Into the cell!'],
        'angry', true
      )
    },
    knife_day44: {
      APPROVE: pickLang(
        ['Può procedere...', 'Perfetto... stasera in piazza faremo un bel casino.', 'Aspetti — cosa ha detto?!'],
        ['You may proceed...', 'Perfect... tonight at the rally we\'re going to spill some blood.', 'Wait—what did you just say?!'],
        'angry', true
      ),
      DENY: pickLang(
        ['Hai una lama legata al polpaccio. Torni indietro subito!', 'Occhio acuto, spione... ci vediamo fuori turno!', 'Sparisca dalla mia vista!'],
        ['You have a blade strapped to your calf. Turn back now!', 'Sharp eyes, snitch... see you off shift!', 'Get out of my sight!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['Coltello nascosto allo Scanner X! Guardie, disarmatelo subito!', 'Maledizione! Volevo solo "animare" la protesta!', 'Nessuna violenza in piazza oggi. Portatelo via!'],
        ['Hidden knife on X-Ray! Guards, disarm him at once!', 'Damn it! I only wanted to "liven up" the protest!', 'No bloodshed in the square today. Lock him up!'],
        'angry', true
      )
    },
    vekler_day46: {
      APPROVE: pickLang(
        ['Ecco il timbro, signor Vekler. Sparisca da Valgravia per sempre.', 'Saggia scelta, ispettore. Alla fine hai imparato come sopravvivere davvero.', 'Non si faccia mai più vedere davanti a uno sportello.'],
        ['Stamped, Mr. Vekler. Vanish from Valgravia forever.', 'Wise choice, inspector. In the end you learned how survival really works.', 'Never show your face at a checkpoint again.'],
        'happy'
      ),
      DENY: pickLang(
        ['Città falsa e mandato d\'arresto. Da qui non scappa, Vekler!', 'Così mi lasci in pasto alla folla?! Dopo tutto quello che ho fatto per il Ministero?!', 'Ha raccolto ciò che ha seminato. Indietro!'],
        ['Fake city and arrest warrant. You aren\'t escaping here, Vekler!', 'Leaving me to the angry mob?! After everything I did for the Ministry?!', 'You reaped what you sowed. Step back!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['Mandato d\'arresto per Alto Tradimento, Vice-Ministro Vekler! Guardie, arrestatelo!', 'COME OSI?! Sono stato io a metterti in quella cabina! Ti farò marcire in prigione!', 'Il Ministero ha cambiato ordini, signor Vekler. Portatelo via!'],
        ['Arrest warrant for High Treason, Deputy Minister Vekler! Guards, detain him!', 'HOW DARE YOU?! I put you in this booth! I will make you rot in prison!', 'The Ministry changed orders, Mr. Vekler. Take him away!'],
        'angry', true
      )
    },
    viktor_day49: {
      APPROVE: pickLang(
        ['Timbro apposto, Viktor. Domani ci vediamo alla sbarra.', 'È l\'ora della libertà, amico mio! Le cinquantamila lanterne domani brilleranno anche per te!', 'Buona fortuna, Viktor. Gloria a un popolo libero.'],
        ['Stamped, Viktor. See you at the barrier tomorrow.', 'Freedom\'s hour has come, my friend! Fifty thousand lanterns will shine for you tomorrow!', 'Good luck, Viktor. Glory to a free people.'],
        'happy'
      ),
      DENY: pickLang(
        ['Il sigillo è falso, Viktor. Non posso tradire il mio giuramento proprio ora.', 'Anche davanti alla storia scegli il cemento... addio, ispettore.', 'Faccio il mio dovere fino alla fine. Indietro.'],
        ['The seal is forged, Viktor. I cannot break my oath now.', 'Even facing history you choose concrete... farewell, inspector.', 'I do my duty to the very end. Step back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Sigillo sovversivo! Guardie, arrestate Viktor Orlov!', 'Puoi incatenare me, ispettore, ma domani nessuno fermerà la marea umana!', 'Portatelo in cella!'],
        ['Subversive seal! Guards, arrest Viktor Orlov!', 'Chain me if you will, inspector—tomorrow nobody stops the human tide!', 'Lock him up!'],
        'angry', true
      )
    },
    alpine_doc_day52: {
      APPROVE: pickLang(
        ['Passi subito, dottoressa Klara. Salvi quei villaggi.', 'Grazie, ispettore! Anche qui sulle montagne c\'è ancora umanità. Ho lasciato delle fiale per la sua famiglia!', 'Attenta alla tormenta sul passo!'],
        ['Go straight through, Dr. Klara. Save those villages.', 'Thank you, inspector! Humanity still lives up on these peaks. I left vials for your family too!', 'Watch the blizzard on the pass!'],
        'happy'
      ),
      DENY: pickLang(
        ['Fiale non dichiarate al Valico P2. Devo respingerla, dottoressa.', 'Tre villaggi stanno morendo sotto la neve! Come può fare questo?!', 'Le regole del passo sono chiare. Torni indietro.'],
        ['Undeclared vials at Post P2. I must deny you, doctor.', 'Three villages are dying under the snow! How can you do this?!', 'Pass rules are clear. Turn back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Contrabbando medico! Guardie alpine, sequestrate le fiale!', 'State condannando intere vallate per una firma mancante!', 'Portatela al comando del valico.'],
        ['Medical contraband! Alpine guards, seize the vials!', 'You are condemning whole valleys over one missing signature!', 'Escort her to pass command.'],
        'angry', true
      )
    },
    pow_envoy_day56: {
      APPROVE: pickLang(
        ['Ecco il timbro, Marek. Porti a casa quei dodici soldati.', 'Dodici madri stasera piangeranno di gioia grazie a lei, ispettore!', 'Proceda con la scorta della Croce Grigia.'],
        ['Stamped, Marek. Bring those twelve soldiers home.', 'Twelve mothers will weep with joy tonight thanks to you, inspector!', 'Proceed with the Grey Cross escort.'],
        'happy'
      ),
      DENY: pickLang(
        ['Il permesso è scaduto stanotte. Non posso autorizzare il passaggio.', 'Ma lo scambio salterà e i prigionieri resteranno nei campi tutto l\'inverno!', 'Mi dispiace, serve un rinnovo ufficiale.'],
        ['The permit expired overnight. I cannot clear you.', 'The swap will collapse and those prisoners stay in the camps all winter!', 'I am sorry, an official renewal is required.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Guardie, trattenete quest\'uomo per verifiche!', 'State sabotando uno scambio umanitario?! È una follia!', 'Portatelo dentro.'],
        ['Guards, hold this man for verification!', 'Sabotaging a humanitarian swap?! This is madness!', 'Take him inside.'],
        'angry', true
      )
    },
    avalanche_guide_day68: {
      APPROVE: pickLang(
        ['Corra all\'orfanotrofio con quell\'insulina, Lukas. Passaporto timbrato.', 'Lei è un angelo in divisa, ispettore! I bambini ce la faranno!', 'Vada veloce prima che scenda altra neve!'],
        ['Run to the orphanage with that insulin, Lukas. Passport stamped.', 'You are an angel in uniform, inspector! Those kids will pull through!', 'Hurry before more snow falls!'],
        'happy'
      ),
      DENY: pickLang(
        ['Passaporto scaduto, Lukas. Non posso timbrare.', 'Ho rischiato la valanga per niente... che Dio aiuti quei bambini.', 'Torni a valle, mi spiace.'],
        ['Expired passport, Lukas. I cannot stamp it.', 'I braved an avalanche for nothing... God help those kids.', 'Head back down the pass, sorry.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Guardie, fermate quest\'uomo!', 'Ma porto solo insulina per dei bambini!! Lasciatemi andare!', 'Portatelo dentro.'],
        ['Guards, detain this man!', 'I\'m only carrying insulin for children!! Let me go!', 'Take him inside.'],
        'angry', true
      )
    },
    drava_bomber_day74: {
      APPROVE: pickLang(
        ['Può passare...', 'Ahah! Il trattato del Passo Drava oggi salta in aria!', 'Fermi!! GUARDIE, BLOCCATELO!!'],
        ['You may pass...', 'Haha! The Drava Pass treaty blows sky-high today!', 'Wait!! GUARDS, STOP HIM!!'],
        'angry', true
      ),
      DENY: pickLang(
        ['Esplosivo rilevato! Torni immediatamente indietro!', 'Stavolta ti è andata bene, ispettore... ma la diga cadrà!', 'Fuori dal mio valico!'],
        ['Explosive detected! Turn back immediately!', 'Lucky break this time, inspector... the dam will still fall!', 'Off my pass!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['BOMBA ALLO SCANNER X!! GUARDIE ALPINE, ARRESTATELO SUBITO!!', 'NO!! IL TRATTATO NON DEVE ESSERE FIRMATO!!', 'Hai salvato il Passo Drava! In cella di sicurezza!'],
        ['BOMB ON X-RAY!! ALPINE GUARDS, ARREST HIM NOW!!', 'NO!! THE TREATY MUST NEVER BE SIGNED!!', 'You saved Drava Pass! Straight to high security!'],
        'angry', true
      )
    },
    sub_eng_day83: {
      APPROVE: pickLang(
        ['Imbarco autorizzato, ingegner Holm. Porti al sicuro sua figlia.', 'Grazie, ispettore! Non costruirò mai più armi di guerra. Addio Koldaria!', 'Salga subito sul traghetto!'],
        ['Boarding cleared, Engineer Holm. Keep your daughter safe.', 'Thank you, inspector! I will never build war machines again. Farewell Koldaria!', 'Board the ferry immediately!'],
        'happy'
      ),
      DENY: pickLang(
        ['Sigillo portuale contraffatto. Non può imbarcarsi, signor Holm.', 'Se resto a Vinterhavn mi arrestano stanotte... mia figlia resterà sola!', 'Non posso ignorare un falso. Indietro.'],
        ['Forged harbor seal. You cannot board, Mr. Holm.', 'If I stay in Vinterhavn they take me tonight... my daughter will be left alone!', 'I cannot ignore a forgery. Step back.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Sigillo falso e diserzione navale! Guardie, arrestatelo!', 'NO! Volevo solo salvare la mia famiglia da quei cantieri maledetti!', 'Portatelo al comando della Marina!'],
        ['Forged seal and naval defection! Guards, arrest him!', 'NO! I only wanted to save my family from those cursed shipyards!', 'Take him to Naval Command!'],
        'angry', true
      )
    },
    ice_courier_day89: {
      APPROVE: pickLang(
        ['Tutto registrato, signorina Sorensen. Può imbarcarsi.', 'Sapevo che a Vinterhavn avremmo parlato la stessa lingua, ispettore. Ci rivedremo.', 'Proceda pure al molo.'],
        ['All logged, Ms. Sorensen. You may board.', 'I knew we would speak the same language in Vinterhavn, inspector. Until next time.', 'Proceed to the pier.'],
        'happy'
      ),
      DENY: pickLang(
        ['Microfilm nascosti e tentata tangente. Torni indietro subito.', 'Un vero peccato... Frost pensava fossi più pragmatico.', 'Sparisca dal Terminal M9!'],
        ['Hidden microfilm and bribery. Turn back immediately.', 'A real pity... Frost thought you were more pragmatic.', 'Get out of Terminal M9!'],
        'angry', true
      ),
      DETAIN: pickLang(
        ['Microfilm spionistici allo Scanner X! Guardie, arrestatela!', 'Maledetto ispettore! La rete di Frost ti troverà ovunque ti trasferiscano!', 'Portatela dritta agli interrogatori!'],
        ['Espionage microfilm on X-Ray! Guards, arrest her!', 'Cursed inspector! Frost\'s network will find you wherever they transfer you!', 'Straight to interrogation!'],
        'angry', true
      )
    },
    lantern_capt_day94: {
      APPROVE: pickLang(
        ['Manifesto timbrato, Capitano Dario. Salpi prima che arrivi la motovedetta!', 'Trenta famiglie stasera vedranno il mare libero grazie a lei! Le Lanterne non dimenticano mai!', 'Buon vento, Capitano!'],
        ['Manifest stamped, Captain Dario. Sail before the patrol boat arrives!', 'Thirty families will see open water tonight thanks to you! The Lanterns never forget!', 'Fair winds, Captain!'],
        'happy'
      ),
      DENY: pickLang(
        ['Il sigillo portuale è alterato, Capitano. La nave resta ormeggiata.', 'Trenta anime pronte a salpare e lei chiude il porto... che amarezza!', 'Faccio il mio dovere. Torni alla banchina.'],
        ['The harbor seal is altered, Captain. Your vessel stays docked.', 'Thirty souls ready to sail and you lock the harbor... bitter night!', 'I do my duty. Return to the pier.'],
        'pleading'
      ),
      DETAIN: pickLang(
        ['Manifesto falsificato e traffico clandestino! Guardie, bloccate il Capitano!', 'Fermate pure me, ma la speranza non si affonda nel Mar Grigio!', 'Portatelo in capitaneria!'],
        ['Forged manifest and clandestine passage! Guards, seize the Captain!', 'Stop me if you can—hope never sinks in the Grey Sea!', 'Take him to Harbor Command!'],
        'angry', true
      )
    },
    summit_envoy_day99: {
      APPROVE: pickLang(
        ['Passi subito, Ambasciatrice Sofia. Firmi quell\'accordo di pace!', 'Lei ha guardato oltre una data sbagliata per salvare sei nazioni. Grazie infinite, ispettore!', 'Corra al palazzo del Vertice!'],
        ['Go straight through, Ambassador Sofia. Sign that peace accord!', 'You looked past a clerical date to save six nations. Endless thanks, inspector!', 'Hurry to the Summit Hall!'],
        'happy'
      ),
      DENY: pickLang(
        ['Il permesso è scaduto, Ambasciatrice. Non posso fare eccezioni nemmeno per il Vertice.', 'Rischia di far saltare mesi di negoziati di pace per un errore di battitura?! Assurdo!', 'Le regole valgono per tutti. Mi spiace.'],
        ['Your permit is expired, Ambassador. No exceptions even for the Summit.', 'You would derail months of peace talks over a clerk\'s typo?! Absurd!', 'Rules apply to everyone. I am sorry.'],
        'angry'
      ),
      DETAIN: pickLang(
        ['Guardie, trattenete l\'inviata per accertamenti!', 'Arrestare la delegata del Vertice di Pace?! È uno scandalo continentale!', 'Portatela dentro.'],
        ['Guards, hold the envoy for questioning!', 'Arresting the Peace Summit delegate?! This is a continental scandal!', 'Take her inside.'],
        'angry', true
      )
    }
  };

  return TABLE[id]?.[d] || null;
}

export function buildTransferOrder(newDay, story) {
  const lang = getLang();
  const nextPosting = getPostingForDay(newDay);
  const prevPosting = getPostingForDay(newDay - 1);

  if (newDay === 51) {
    const base = evaluateDay50Ending(story);
    return {
      ...base,
      paperName: nextPosting.paperName,
      postingName: nextPosting.shortName,
      badge: lang === 'it'
        ? `ORDINE DI TRASFERIMENTO • GIORNO ${newDay} • ${nextPosting.shortIt.toUpperCase()}`
        : `TRANSFER ORDER • DAY ${newDay} • ${nextPosting.shortEn.toUpperCase()}`,
      body: lang === 'it'
        ? `${base.body} — NUOVO INCARICO: il Consiglio delle Frontiere ti ha appena assegnato al ${nextPosting.boothTitleIt}, sulle montagne tra Valgravia e Ostrava. La tua famiglia parte con te: una nuova frontiera ti attende!`
        : `${base.body} — NEW ASSIGNMENT: the Border Council has reassigned you to ${nextPosting.boothTitleEn}, high in the mountains between Valgravia and Ostrava. Your family travels with you: a new frontier awaits!`
    };
  }

  const repIt = story.lantern >= story.loyalty && story.lantern >= 6
    ? 'La tua fama di ispettore indipendente ti precede oltre ogni muro.'
    : story.mercy >= 8
      ? 'Molte famiglie parlano ancora della tua umanità allo sportello.'
      : story.loyalty >= 10
        ? 'I vertici si fidano ciecamente del tuo timbro rigoroso.'
        : 'La tua esperienza sul campo è ormai leggendaria tra le dogane.';

  const repEn = story.lantern >= story.loyalty && story.lantern >= 6
    ? 'Your reputation as an independent inspector precedes you beyond every wall.'
    : story.mercy >= 8
      ? 'Many families still speak of your humanity behind the glass.'
      : story.loyalty >= 10
        ? 'Senior command relies completely on your iron discipline.'
        : 'Your field experience is now legendary across every border post.';

  return {
    id: `transfer_${nextPosting.id}_${newDay}`,
    paperName: nextPosting.paperName,
    postingName: nextPosting.shortName,
    badge: lang === 'it'
      ? `DECRETO DI TRASFERIMENTO • GIORNO ${newDay}`
      : `TRANSFER DECREE • DAY ${newDay}`,
    headline: lang === 'it'
      ? `NUOVA DESTINAZIONE: ${nextPosting.boothTitleIt}!`
      : `NEW DESTINATION: ${nextPosting.boothTitleEn}!`,
    body: lang === 'it'
      ? `Concluso il tuo incarico presso ${prevPosting.shortIt}, la Commissione Internazionale delle Frontiere ti trasferisce ufficialmente a ${nextPosting.shortIt}. ${repIt} Nuovi documenti, nuove crisi locali e nuovi volti ti attendono allo sportello!`
      : `Having completed your tour at ${prevPosting.shortEn}, the International Border Commission officially transfers you to ${nextPosting.shortEn}. ${repEn} Fresh papers, regional crises, and new faces await at your booth!`
  };
}

export function evaluateDay50Ending(story) {
  const lang = getLang();

  if (story.lantern >= 10 || (story.flags.viktorApproved && story.lantern >= 6)) {
    return {
      id: 'lantern_fall',
      badge: lang === 'it' ? 'CRONACA DI KRASNOGRAD • LA CADUTA DEL MURO' : 'KRASNOGRAD CHRONICLE • FALL OF THE WALL',
      headline: lang === 'it'
        ? 'LA SBARRA SI ALZA: IL MURO DI KRASNOGRAD CROLLA!'
        : 'THE BARRIER RISES: THE KRASNOGRAD WALL FALLS!',
      body: lang === 'it'
        ? 'Tra tunnel, radio pirata e lanterne nella neve, hai sollevato definitivamente la sbarra dello Sportello 4 davanti a cinquantamila cittadini in festa. Il muro di Valgravia crolla senza spargimento di sangue.'
        : 'Across tunnels, pirate radio, and lanterns in the snow, you raised Barrier #4 before fifty thousand cheering citizens. Valgravia\'s wall falls without bloodshed.'
    };
  }

  if (story.mercy >= 10) {
    return {
      id: 'righteous_inspector',
      badge: lang === 'it' ? 'CRONACA DI KRASNOGRAD • GIUSTO TRA LE NAZIONI' : 'KRASNOGRAD CHRONICLE • RIGHTEOUS AT THE BORDER',
      headline: lang === 'it'
        ? 'CENTINAIA DI VITE SALVATE ALLO SPORTELLO 4'
        : 'HUNDREDS SAVED AT BOOTH 4',
      body: lang === 'it'
        ? 'Non ti sei schierato per il potere, ma per le persone: famiglie divise, bambini nascosti, medici con antibiotici e i profughi del Console Sato. Il tuo nome risplende in tutta Valgravia.'
        : 'You never served power—you served people: divided families, hidden children, doctors with antibiotics, and Consul Sato\'s refugees. Your name shines across Valgravia.'
    };
  }

  if (story.bribesTaken >= 5) {
    return {
      id: 'corrupt_escape',
      badge: lang === 'it' ? 'CRONACA DI KRASNOGRAD • L\'ORO DELLA FRONTIERA' : 'KRASNOGRAD CHRONICLE • BORDER GOLD',
      headline: lang === 'it'
        ? 'L\'ISPETTORE INTOCCABILE DI KRASNOGRAD'
        : 'THE UNTOUCHABLE INSPECTOR OF KRASNOGRAD',
      body: lang === 'it'
        ? 'Nessuno era mai riuscito a incassare tante tangenti da spie, ambasciatori e gerarchi in fuga senza farsi scoprire. Ora ti conviene cambiare aria con un nuovo incarico lontano da Krasnograd.'
        : 'Nobody ever pocketed so many bribes from spies, ambassadors, and fleeing elites without getting caught. Now a fresh posting far from Krasnograd suits you perfectly.'
    };
  }

  if (story.loyalty >= 12) {
    return {
      id: 'iron_marshal',
      badge: lang === 'it' ? 'CRONACA DI KRASNOGRAD • IL MARESCIALLO DI FERRO' : 'KRASNOGRAD CHRONICLE • THE IRON MARSHAL',
      headline: lang === 'it'
        ? 'ORDINE ASSOLUTO: L\'ISPETTORE PROMOSSO AI CONFINI SPECIALI'
        : 'ABSOLUTE ORDER: INSPECTOR PROMOTED TO SPECIAL FRONTIERS',
      body: lang === 'it'
        ? 'Con disciplina inflessibile hai stroncato tunnel, spie, disertori e proteste. I vertici ti affidano ora i valichi più delicati del continente.'
        : 'With relentless discipline you crushed tunnels, spies, defectors, and protests. High command now entrusts you with the continent\'s toughest crossings.'
    };
  }

  return {
    id: 'eternal_inspector',
    badge: lang === 'it' ? 'CRONACA DI KRASNOGRAD • L\'ISPETTORE VETERANO' : 'KRASNOGRAD CHRONICLE • VETERAN INSPECTOR',
    headline: lang === 'it'
      ? 'KRASNOGRAD VOLTA PAGINA — MA LA TUA CARRIERA CONTINUA'
      : 'KRASNOGRAD TURNS A PAGE — YET YOUR CAREER CONTINUES',
    body: lang === 'it'
      ? 'Tra compromessi, crisi internazionali, mongolfiere nel cielo e piccoli gesti di pietà, hai attraversato l\'inverno più turbolento di Valgravia restando integro.'
      : 'Through compromises, international crises, hot air balloons overhead, and quiet mercy, you survived Valgravia\'s most turbulent winter intact.'
  };
}

// ==================== JAN NOVAK CAREER MEDALS CATALOG (12 PERSISTENT MEDALS) ====================
export const MEDALS_CATALOG = [
  {
    id: 'first_shift',
    icon: '🎖',
    nameIt: 'Primo Turno',
    nameEn: 'First Shift',
    descIt: 'Completa il tuo primo turno di servizio allo Sportello #4.',
    descEn: 'Complete your very first shift at Booth #4.'
  },
  {
    id: 'flawless_day',
    icon: '⭐',
    nameIt: 'Turno Impeccabile',
    nameEn: 'Flawless Shift',
    descIt: 'Termina una giornata lavorativa con zero sanzioni disciplinari (almeno 5 esaminati).',
    descEn: 'Finish a shift with zero citations (at least 5 travelers processed).'
  },
  {
    id: 'shield_valgravia',
    icon: '🛡',
    nameIt: 'Scudo di Acciaio',
    nameEn: 'Steel Shield',
    descIt: 'Sopravvivi a un attentato abbassando la serranda blindata in tempo.',
    descEn: 'Survive a border attack by slamming the steel shutter shut in time.'
  },
  {
    id: 'eagle_eye',
    icon: '🦅',
    nameIt: 'Occhio di Falco',
    nameEn: 'Eagle Eye',
    descIt: 'Arresta un ricercato latitante o un contrabbandiere armato.',
    descEn: 'Detain a wanted fugitive or armed smuggler at the booth.'
  },
  {
    id: 'fingerprint_pro',
    icon: '🔍',
    nameIt: 'Dattiloscopista',
    nameEn: 'Fingerprint Expert',
    descIt: 'Smacherare un impostore o latitante usando la Scheda Impronte.',
    descEn: 'Expose an imposter or wanted alias using the Fingerprint Card.'
  },
  {
    id: 'lantern_bearer',
    icon: '🏮',
    nameIt: 'Custode della Lanterna',
    nameEn: 'Lantern Bearer',
    descIt: 'Guadagna almeno 6 punti Fiducia con la rete clandestina delle Lanterne.',
    descEn: 'Earn at least 6 Trust points with the underground Lantern network.'
  },
  {
    id: 'golden_heart',
    icon: '♥',
    nameIt: 'Cuore di Frontiera',
    nameEn: 'Heart of the Border',
    descIt: 'Raggiungi 6 punti Umanità aiutando profughi e famiglie divise.',
    descEn: 'Reach 6 Humanity points helping refugees and divided families.'
  },
  {
    id: 'iron_stamp',
    icon: '⚖',
    nameIt: 'Timbro di Ferro',
    nameEn: 'Iron Stamp',
    descIt: 'Raggiungi 8 punti Lealtà verso il Ministero dell\'Ammissione.',
    descEn: 'Reach 8 Loyalty points with the Ministry of Admission.'
  },
  {
    id: 'warm_home',
    icon: '🏠',
    nameIt: 'Casa Calda per i Novak',
    nameEn: 'Warm Novak Home',
    descIt: 'Trasferisci Aneta, Lukas e Berta in un appartamento di Classe 5.',
    descEn: 'Move Aneta, Lukas, and Berta into a Class 5 luxury apartment.'
  },
  {
    id: 'clean_hands',
    icon: '🕊',
    nameIt: 'Mani Pulite',
    nameEn: 'Clean Hands',
    descIt: 'Raggiungi il Giorno 15 senza aver mai accettato una singola tangente.',
    descEn: 'Reach Day 15 without accepting a single bribe.'
  },
  {
    id: 'alpine_transfer',
    icon: '🏔',
    nameIt: 'Ordine di Trasferimento',
    nameEn: 'Transfer Orders',
    descIt: 'Supera i primi 50 giorni e assumi servizio al Valico Alpino di Ostrava.',
    descEn: 'Complete 50 days and take command at Ostrava\'s Drava Alpine Pass.'
  },
  {
    id: 'centennial_vet',
    icon: '👑',
    nameIt: 'Leggenda del Confine',
    nameEn: 'Border Legend',
    descIt: 'Raggiungi il Giorno 100 o una serie di 30 controlli corretti consecutivi.',
    descEn: 'Reach Day 100 or a streak of 30 consecutive correct inspections.'
  }
];

export function evaluateMedals(state, records, extraEvent = null) {
  const earned = [];
  if (!state) return earned;
  const story = state.story || {};

  if (extraEvent === 'eod_complete' && state.day >= 1) earned.push('first_shift');
  if (extraEvent === 'eod_complete' && state.citationsToday === 0 && (state.dayCorrect || 0) >= 5) {
    earned.push('flawless_day');
  }
  if (extraEvent === 'attack_saved') earned.push('shield_valgravia');
  if (extraEvent === 'detained_threat') earned.push('eagle_eye');
  if (extraEvent === 'fingerprint_caught') earned.push('fingerprint_pro');
  if ((story.lantern || 0) >= 6) earned.push('lantern_bearer');
  if ((story.mercy || 0) >= 6) earned.push('golden_heart');
  if ((story.loyalty || 0) >= 8) earned.push('iron_stamp');
  if ((state.apartmentClass || 8) <= 5) earned.push('warm_home');
  if (state.mode === 'campaign' && state.day >= 15 && (story.bribesTaken || 0) === 0) {
    earned.push('clean_hands');
  }
  if (state.mode === 'campaign' && state.day >= 51) earned.push('alpine_transfer');
  if (
    state.day >= 100 ||
    (state.bestStreak || 0) >= 30 ||
    (records?.endlessBestStreak || 0) >= 30 ||
    (records?.campaignBestDays || 0) >= 100
  ) {
    earned.push('centennial_vet');
  }
  return earned;
}

// ==================== LIVING FAMILY NOVAK EVENING NOTES ====================
export function getFamilyEveningNote(state, daySummary) {
  const lang = getLang();
  const family = state?.family || [];
  const aneta = family[0];
  const lukas = family[1];
  const berta = family[2];
  const day = state?.day || 1;
  const story = state?.story || {};
  const nextDay = day + 1;

  const pickNote = (author, relIt, relEn, textIt, textEn, tone = 'warm') => ({
    author,
    relation: lang === 'it' ? relIt : relEn,
    text: lang === 'it' ? textIt : textEn,
    tone
  });

  // Priority 1: Transfer tomorrow!
  if (isTransferDay(nextDay)) {
    const nextPosting = getPostingForDay(nextDay);
    if (aneta?.alive) {
      return pickNote(
        'Aneta', 'Moglie', 'Wife',
        `Jan, ho già preparato le valigie per ${nextPosting.shortIt}! Lukas è emozionatissimo di vedere un nuovo posto, e mamma dice che finché stiamo insieme è sempre casa.`,
        `Jan, I already packed our suitcases for ${nextPosting.shortEn}! Lukas is thrilled to see a new border town, and Mother says anywhere together is home.`,
        'milestone'
      );
    }
  }

  // Priority 2: Someone sick, hungry, or cold
  const anySick = family.some((m) => m.alive && m.sick);
  const anyHungry = family.some((m) => m.alive && m.hungry);
  const anyCold = family.some((m) => m.alive && m.cold);

  if (anySick && aneta?.alive) {
    return pickNote(
      'Aneta', 'Moglie', 'Wife',
      'Jan, la febbre non scende stasera... se puoi spunta le medicine nel bilancio, altrimenti rischiamo grosso con questo gelo.',
      'Jan, the fever won\'t break tonight... please check off medicine in the ledger if you can, this frost is unforgiving.',
      'urgent'
    );
  }
  if (anyHungry && lukas?.alive) {
    return pickNote(
      'Lukas', 'Figlio', 'Son',
      'Papà, oggi a scuola avevo ancora fame... stasera ce l\'abbiamo un po\' di pane caldo e zuppa?',
      'Dad, my stomach kept growling at school today... do we have warm bread and soup tonight?',
      'urgent'
    );
  }
  if (anyCold && berta?.alive) {
    return pickNote(
      'Berta', 'Madre', 'Mother',
      'Ho messo due coperte sulle ginocchia, figlio mio, ma il vento passa dagli infissi. Un po\' di riscaldamento ci rimetterebbe in sesto.',
      'I wrapped two blankets around my knees, my son, yet the draft cuts right through the window. Some heating would save our bones.',
      'urgent'
    );
  }

  // Priority 3: Big apartment upgrade or bribe tension
  if ((state?.apartmentClass || 8) <= 6 && day % 3 === 0 && aneta?.alive) {
    return pickNote(
      'Aneta', 'Moglie', 'Wife',
      'Non sai quanto è bello finalmente guardare la neve da finestre che non spifferano. Hai lavorato sodo per noi, Jan.',
      'You have no idea how wonderful it feels to watch the snow through draft-free windows. You worked so hard for us, Jan.',
      'warm'
    );
  }
  if ((daySummary?.bribes || 0) > 0 && berta?.alive) {
    return pickNote(
      'Berta', 'Madre', 'Mother',
      'Jan... ho visto quelle banconote piegate sul tavolo. Capisco che lo fai per sfamarci, ma fai molta attenzione agli occhi del Ministero.',
      'Jan... I saw those folded bills on the table. I know you do it to feed us, just please watch out for Ministry eyes.',
      'caution'
    );
  }

  // Priority 4: Rotating warm slice-of-life notes based on shift performance & story alignment
  const pool = [];
  if (lukas?.alive) {
    pool.push(pickNote(
      'Lukas', 'Figlio', 'Son',
      'Papà! Oggi ho disegnato lo Sportello #4 col tuo timbro verde e la sbarra rossa. Da grande voglio essere preciso come te!',
      'Dad! Today I drew Booth #4 with your green stamp and the red barrier. When I grow up I want to be as sharp as you!',
      'warm'
    ));
    pool.push(pickNote(
      'Lukas', 'Figlio', 'Son',
      'La maestra mi ha dato un ottimo in geografia: conoscevo già tutte le città di Ostrava e Koldaria grazie ai tuoi racconti!',
      'My teacher gave me top marks in geography: I already knew every city in Ostrava and Koldaria from your stories!',
      'warm'
    ));
  }
  if (aneta?.alive) {
    if ((state?.citationsToday || 0) === 0) {
      pool.push(pickNote(
        'Aneta', 'Moglie', 'Wife',
        'Nessuna sanzione oggi! Ti ho tenuto in caldo il brodo di cavolo e un bicchierino di tè al miele. Riposati, Jan.',
        'Zero citations today! I kept cabbage broth and honey tea warm for you. Rest your eyes tonight, Jan.',
        'warm'
      ));
    }
    if ((story.mercy || 0) >= 3) {
      pool.push(pickNote(
        'Aneta', 'Moglie', 'Wife',
        'Al mercato una signora mi ha stretto la mano dicendo che allo Sportello #4 c\'è un ispettore col cuore d\'oro. Sono fiera di te.',
        'At the market a woman squeezed my hand and said Booth #4 has an inspector with a heart of gold. I am proud of you.',
        'warm'
      ));
    }
    if ((story.lantern || 0) >= 3) {
      pool.push(pickNote(
        'Aneta', 'Moglie', 'Wife',
        'Stamattina qualcuno ha lasciato una piccola lanterna di carta sul nostro pianerottolo. Spero solo che tu sappia cosa stai facendo...',
        'Someone left a tiny paper lantern on our doorstep this morning. I just pray you know what you are doing...',
        'caution'
      ));
    }
  }
  if (berta?.alive) {
    pool.push(pickNote(
      'Berta', 'Madre', 'Mother',
      'Ti ho rammendato i guanti di lana per domani mattina alle sei. Non toglierli mentre controlli i passaporti nel gelo!',
      'I mended your wool gloves for six o\'clock tomorrow morning. Don\'t take them off while stamping passports in the frost!',
      'warm'
    ));
    if (state?.upgrades?.winterGear) {
      pool.push(pickNote(
        'Berta', 'Madre', 'Mother',
        'Questa stufa a carbone è una benedizione dal cielo! L\'appartamento profuma di pane tostato e finalmente dormiamo al caldo.',
        'That coal stove is a blessing from heaven! The flat smells like toasted bread and we finally sleep warm.',
        'warm'
      ));
    }
  }

  if (pool.length === 0) {
    return pickNote(
      'Jan Novak', 'Diario', 'Journal',
      'Un altro turno agli archivi. Domani alle 06:00 la fila sarà di nuovo lì fuori.',
      'Another shift logged. At 06:00 tomorrow the queue will be waiting outside again.',
      'warm'
    );
  }
  return pool[day % pool.length];
}
