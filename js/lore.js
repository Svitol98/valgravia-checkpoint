// Fictional nations, cities, seals, names, vaccines, and world lore

export const HOME_NATION_ID = 'VALGRAVIA';

export const NATIONS = [
  {
    id: 'VALGRAVIA',
    name: 'Valgravia',
    code: 'VLG',
    color: '#6e2323',
    accent: '#d6ae66',
    emblem: '🦅',
    sealCode: 'M.O.A-VLG',
    cities: ['Krasnograd', 'Orlen', 'Nortov'],
    districts: ['Valen', 'Krasnograd-Est', 'Vektra', 'Solvik', 'Drava'],
    firstNamesM: ['Viktor', 'Dimitri', 'Aleksei', 'Nikolai', 'Sergei', 'Pavel', 'Mikhail', 'Boris', 'Ivan', 'Yuri', 'Oleg', 'Tomasz', 'Luka', 'Radek', 'Anton', 'Kamil'],
    firstNamesF: ['Elena', 'Nadia', 'Svetlana', 'Klara', 'Irina', 'Anya', 'Vera', 'Mila', 'Olga', 'Katya', 'Daria', 'Tatiana', 'Sofia', 'Nina', 'Zoya', 'Lina'],
    lastNames: ['Kovacs', 'Petrov', 'Volkov', 'Morozov', 'Novak', 'Sokolov', 'Varga', 'Brezin', 'Zeman', 'Kral', 'Dvorak', 'Orlov', 'Tarasov', 'Melnik', 'Kovac', 'Horvat']
  },
  {
    id: 'OSTRAVA',
    name: 'Ostrava',
    code: 'OST',
    color: '#254a34',
    accent: '#c5d694',
    emblem: '⚙',
    sealCode: 'REP-OST',
    cities: ['Brno-Nord', 'Velka', 'Stalino'],
    firstNamesM: ['Marek', 'Jan', 'Petr', 'Filip', 'Jakub', 'Ondrej', 'Martin', 'Lukas', 'Roman', 'David', 'Milan', 'Vojtech', 'Rostislav', 'Hynek'],
    firstNamesF: ['Tereza', 'Petra', 'Hana', 'Jana', 'Eva', 'Marketa', 'Lucie', 'Barbora', 'Alena', 'Lenka', 'Ivana', 'Simona', 'Zuzana', 'Monika'],
    lastNames: ['Svoboda', 'Cerny', 'Prochazka', 'Kucera', 'Vesely', 'Nemec', 'Pospisil', 'Marek', 'Hajek', 'Jelinek', 'Ruzicka', 'Benes', 'Fiala', 'Sedlak']
  },
  {
    id: 'KOLDARIA',
    name: 'Koldaria',
    code: 'KLD',
    color: '#223e57',
    accent: '#9cc4e4',
    emblem: '✦',
    sealCode: 'FED-KLD',
    cities: ['Frosburg', 'Skald', 'Vinterhavn'],
    firstNamesM: ['Soren', 'Henrik', 'Anders', 'Mikkel', 'Lars', 'Niels', 'Magnus', 'Kasper', 'Bjorn', 'Erik', 'Torsten', 'Gunnar', 'Leif', 'Harald'],
    firstNamesF: ['Freja', 'Astrid', 'Ingrid', 'Sigrid', 'Maja', 'Linnea', 'Karin', 'Elsa', 'Greta', 'Helga', 'Kirsten', 'Nora', 'Solveig', 'Ida'],
    lastNames: ['Lindqvist', 'Bergstrom', 'Holm', 'Nystrom', 'Solberg', 'Dahl', 'Halvorsen', 'Bakke', 'Krog', 'Vester', 'Rasmussen', 'Sorensen', 'Eriksen', 'Lund']
  },
  {
    id: 'BREVIA',
    name: 'Brevia',
    code: 'BRV',
    color: '#6b5020',
    accent: '#f0d08a',
    emblem: '♜',
    sealCode: 'UNI-BRV',
    cities: ['Montoro', 'Castelba', 'Verrona'],
    firstNamesM: ['Marco', 'Lorenzo', 'Matteo', 'Carlo', 'Pietro', 'Enrico', 'Paolo', 'Dario', 'Bruno', 'Giacomo', 'Silvio', 'Renato', 'Fabio', 'Valerio'],
    firstNamesF: ['Giulia', 'Chiara', 'Lucia', 'Beatrice', 'Marta', 'Silvia', 'Federica', 'Laura', 'Camilla', 'Serena', 'Caterina', 'Bianca', 'Teresa', 'Valeria'],
    lastNames: ['Ferri', 'Moretti', 'Conti', 'Rinaldi', 'Marchetti', 'Bellini', 'Lombardi', 'Galli', 'Caruso', 'Santoro', 'Fontana', 'Riva', 'Cattaneo', 'Mancini']
  },
  {
    id: 'SOLENNYA',
    name: 'Solennya',
    code: 'SLN',
    color: '#4c2754',
    accent: '#d9a9e6',
    emblem: '☀',
    sealCode: 'DOM-SLN',
    cities: ['Auroria', 'Solis', 'Cendres'],
    firstNamesM: ['Henri', 'Julien', 'Mathieu', 'Clairen', 'Bastien', 'Luc', 'Pascal', 'Thierry', 'Romain', 'Gilles', 'Remi', 'Alain', 'Benoit', 'Cedric'],
    firstNamesF: ['Camille', 'Amelie', 'Celine', 'Margaux', 'Claire', 'Delphine', 'Helene', 'Louise', 'Mathilde', 'Nadine', 'Odile', 'Pauline', 'Sabine', 'Valerie'],
    lastNames: ['Laurent', 'Moreau', 'Lefevre', 'Mercier', 'Blanc', 'Garnier', 'Faure', 'Chevalier', 'Benoit', 'Perrin', 'Marchand', 'Vidal', 'Renard', 'Arnaud']
  },
  {
    id: 'MARDOVIA',
    name: 'Mardovia',
    code: 'MRD',
    color: '#423732',
    accent: '#d48d6a',
    emblem: '⚒',
    sealCode: 'SOC-MRD',
    cities: ['Ferrum', 'Krakor', 'Zelazna'],
    firstNamesM: ['Dragan', 'Goran', 'Milan', 'Zoran', 'Dejan', 'Bojan', 'Nebojsa', 'Predrag', 'Branko', 'Milos', 'Slobodan', 'Vlado', 'Mirko', 'Sasa'],
    firstNamesF: ['Vesna', 'Jelena', 'Milica', 'Dragana', 'Mirjana', 'Gordana', 'Ljiljana', 'Slavica', 'Biljana', 'Sanja', 'Ivona', 'Danica', 'Tamara', 'Maja'],
    lastNames: ['Markovic', 'Jovanovic', 'Nikolic', 'Petrovic', 'Ilic', 'Djordjevic', 'Pavlovic', 'Stojanovic', 'Popovic', 'Kostic', 'Todorovic', 'Ristic', 'Savic', 'Tomic']
  },
  {
    id: 'TARKISTAN',
    name: 'Tarkistan',
    code: 'TRK',
    color: '#1e4d4d',
    accent: '#8ed6cf',
    emblem: '🧭',
    sealCode: 'STA-TRK',
    cities: ['Karash', 'Samir', 'Dastor'],
    firstNamesM: ['Tariq', 'Farid', 'Karim', 'Samir', 'Nadir', 'Rashid', 'Hakim', 'Zaid', 'Omar', 'Jamil', 'Malik', 'Badr', 'Idris', 'Rami'],
    firstNamesF: ['Leila', 'Nadia', 'Samira', 'Farida', 'Yasmin', 'Amina', 'Zara', 'Soraya', 'Dalia', 'Mona', 'Rania', 'Salma', 'Huda', 'Nour'],
    lastNames: ['Haddad', 'Mansour', 'Khoury', 'Nasser', 'Saleh', 'Darwish', 'Bakri', 'Farouk', 'Qasim', 'Zaki', 'Aziz', 'Rahim', 'Sabri', 'Taha']
  }
];

export const FAKE_NATION = {
  id: 'VALKISTAN',
  name: 'Valkistan',
  code: 'VLK',
  color: '#3f5222',
  accent: '#ffe066',
  emblem: '★',
  sealCode: 'BEST-COUNTRY',
  cities: ['Valkigrad']
};

export const NATION_MAP = Object.fromEntries(NATIONS.map((n) => [n.id, n]));

export const FAKE_CITIES = [
  'Nortograd', 'Brevia-Sud', 'Solvakia', 'Koldburg', 'Ostravin',
  'Mardov', 'Tarkia', 'Zelgrad', 'Auror', 'Dravnia', 'Verona-Est'
];

export const PURPOSES = ['TRANSIT', 'VISIT', 'WORK', 'IMMIGRATE'];

export const DURATIONS_IT = ['3 GIORNI', '14 GIORNI', '1 MESE', '3 MESI', '6 MESI', 'PERMANENTE'];
export const DURATIONS_EN = ['3 DAYS', '14 DAYS', '1 MONTH', '3 MONTHS', '6 MONTHS', 'PERMANENT'];

export const VACCINES = ['POLIO-V', 'TYPHUS-9', 'RED-FLU', 'KOLD-FEVER', 'MARD-POX'];

export const EMPLOYERS = [
  'Valgravia Steelworks',
  'Ministry of Coal',
  'Krasnograd Rail Corp',
  'Orlen Textile Mill',
  'East Border Logistics',
  'State Construction #7',
  'Central Grain Depot',
  'Nortov Shipyard'
];

export const WORK_FIELDS_IT = ['Metallurgia', 'Logistica', 'Edilizia', 'Manifattura', 'Ingegneria', 'Agricoltura'];
export const WORK_FIELDS_EN = ['Metallurgy', 'Logistics', 'Construction', 'Manufacturing', 'Engineering', 'Agriculture'];

export const OFFICIAL_SEALS = [
  { id: 'MOA_STAR', label: 'M.O.A. ★ VALGRAVIA', valid: true },
  { id: 'MOA_EAGLE', label: 'MIN. ADMISSION 🦅', valid: true }
];

export const FORGED_SEALS = [
  { id: 'FAKE_1', label: 'M.O.A. ☆ VALGRVAIA', valid: false },
  { id: 'FAKE_2', label: 'MIN. ADMISSON 🦆', valid: false },
  { id: 'FAKE_3', label: 'M.0.A. ★ VALGRAVIA', valid: false }
];

export function getNationById(id) {
  if (id === FAKE_NATION.id) return FAKE_NATION;
  return NATION_MAP[id] || NATIONS[0];
}

// Game date starts on 23.11.1982 (homage to classic bureaucratic border date)
export function getDateForDay(dayNumber) {
  const base = new Date(Date.UTC(1982, 10, 23)); // Nov 23, 1982
  base.setUTCDate(base.getUTCDate() + (dayNumber - 1));
  return base;
}

export function formatDate(date) {
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = date.getUTCFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

export function addDays(date, delta) {
  const d = new Date(date.getTime());
  d.setUTCDate(d.getUTCDate() + delta);
  return d;
}
