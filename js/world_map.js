// Interactive 1982 Geopolitical Continent Map & Nation Histories (Bilingual IT / EN)

import { NATIONS, FAKE_NATION } from './lore.js';
import { getPostingForDay } from './story.js';
import { getLang, t } from './i18n.js';
import { audio } from './audio.js';

export const WORLD_LORE = {
  VALGRAVIA: {
    capital: 'Krasnograd',
    regimeIt: 'Repubblica Popolare di Frontiera',
    regimeEn: 'Border People\'s Republic',
    checkpointIt: 'Sportello #4 — Krasnograd Est',
    checkpointEn: 'Booth #4 — East Krasnograd',
    labelPos: [365, 198],
    citiesPos: [
      { name: 'Krasnograd', x: 342, y: 186, capital: true },
      { name: 'Orlen', x: 398, y: 164 },
      { name: 'Nortov', x: 416, y: 222 }
    ],
    path: 'M 288 128 L 408 118 L 456 154 L 462 232 L 408 262 L 326 254 L 278 214 Z',
    historyIt: [
      'Nata dalle ceneri del Grande Armistizio del 1954, Valgravia è il crocevia strategico del continente orientale. Le sue acciaierie di Krasnograd e le miniere di carbone del nord hanno alimentato per decenni l\'intera regione, rendendola però bersaglio di pressioni militari da ovest e da nord.',
      'Dopo la Guerra dei Sei Inverni contro Mardovia, il Ministero dell\'Ammissione ha eretto il Muro di Krasnograd Est, dividendo quartieri, ferrovie e famiglie. Lo Sportello #4 è diventato il simbolo stesso della nuova era: una stretta feritoia d\'acciaio dove si decide chi può ricominciare una vita.',
      'Nel rigido inverno del 1982, sotto la stretta sorveglianza del Commissario Vekler e la rete clandestina delle Lanterne, Valgravia cammina su un filo sottile tra ordine di ferro e desiderio di apertura.'
    ],
    historyEn: [
      'Born from the ashes of the 1954 Great Armistice, Valgravia stands at the strategic crossroads of the eastern continent. Krasnograd\'s steelworks and northern coal mines powered the entire region for decades, making it a constant prize for rival neighbors.',
      'Following the Six Winters War against Mardovia, the Ministry of Admission erected the East Krasnograd Wall, bisecting neighborhoods, railways, and families. Booth #4 became the defining symbol of the era: a narrow steel window where futures are stamped or denied.',
      'In the harsh winter of 1982, caught between Commissar Vekler\'s iron security apparatus and the underground Lantern network, Valgravia balances precariously between total control and historic change.'
    ]
  },
  OSTRAVA: {
    capital: 'Brno-Nord',
    regimeIt: 'Repubblica Federale Alpina',
    regimeEn: 'Alpine Federal Republic',
    checkpointIt: 'Valico Alpino P2 — Passo Drava',
    checkpointEn: 'Alpine Post P2 — Drava Pass',
    labelPos: [262, 86],
    citiesPos: [
      { name: 'Brno-Nord', x: 235, y: 74, capital: true },
      { name: 'Velka', x: 306, y: 68 },
      { name: 'Stalino', x: 282, y: 110 }
    ],
    path: 'M 176 58 L 280 34 L 372 52 L 368 122 L 288 128 L 206 132 L 164 102 Z',
    historyIt: [
      'Incastonata tra le cime innevate della Catena di Drava, Ostrava è celebre per le sue officine meccaniche di precisione, i suoi ingegneri ferroviari e le lunghe gallerie scavate nella roccia viva. La sua economia dipende dai treni merci che valicano le montagne verso Valgravia.',
      'Storicamente neutrale ma diffidente verso le ambizioni di Mardovia, Ostrava ha spesso offerto rifugio temporaneo a scienziati, giornalisti e famiglie in fuga attraverso i sentieri alpini coperti dalle tormente.',
      'Nel 1982 i valichi del Passo Drava sono scossi da scioperi minerari e controlli doganali sempre più rigidi: ogni tempesta di neve trasforma il confine montano in una sfida di sopravvivenza.'
    ],
    historyEn: [
      'Nestled among the snowbound peaks of the Drava Range, Ostrava is renowned for precision engineering, railway workshops, and deep mountain tunnels. Its livelihood depends on freight trains crossing the high passes toward Valgravia.',
      'Historically neutral yet wary of Mardovia\'s ambitions, Ostrava has long served as a quiet sanctuary for scientists, journalists, and families slipping across blizzard-swept alpine trails.',
      'By 1982, Drava Pass faces mining strikes and tightening customs patrols, turning every alpine snowstorm into a tense test of endurance.'
    ]
  },
  KOLDARIA: {
    capital: 'Vinterhavn',
    regimeIt: 'Federazione Marittima del Nord',
    regimeEn: 'Northern Maritime Federation',
    checkpointIt: 'Terminal M9 — Porto Vinterhavn',
    checkpointEn: 'Terminal M9 — Port Vinterhavn',
    labelPos: [478, 92],
    citiesPos: [
      { name: 'Vinterhavn', x: 472, y: 114, capital: true },
      { name: 'Frosburg', x: 422, y: 66 },
      { name: 'Skald', x: 526, y: 80 }
    ],
    path: 'M 372 52 L 486 30 L 568 62 L 552 134 L 456 154 L 408 118 L 368 122 Z',
    historyIt: [
      'Affacciata sul Mare Boreale Gelido, la Federazione di Koldaria controlla le rotte navali rompighiaccio e i grandi cantieri portuali di Vinterhavn. I suoi marinai e mercanti solcano acque battute dai venti artici per rifornire tutto l\'est di pesce, legname e macchinari.',
      'Orgogliosa delle proprie tradizioni autonomiste, Koldaria intrattiene con Valgravia rapporti alterni: periodi di intenso scambio commerciale si alternano a bruschi embarghi doganali per dispute sui dazi marittimi.',
      'Nei moli nebbiosi del Terminal M9, tra gru d\'acciaio e sirene da nebbia, si incrociano diplomatici del nord, contrabbandieri di merci pregiate e capitani pronti a salpare clandestinamente prima dell\'alba.'
    ],
    historyEn: [
      'Bordering the frozen Boreal Sea, the Federation of Koldaria commands the icebreaker shipping lanes and massive shipyards of Vinterhavn. Its sailors brave arctic gales to supply the eastern continent with timber, fish, and heavy machinery.',
      ' fiercely proud of its maritime autonomy, Koldaria maintains volatile ties with Valgravia—alternating between booming port trade and abrupt embargoes over customs tariffs.',
      'Along the foggy piers of Terminal M9, beneath towering gantry cranes, northern envoys, smugglers, and sympathetic ship captains cross paths under cover of sea mist.'
    ]
  },
  MARDOVIA: {
    capital: 'Ferrum',
    regimeIt: 'Unione Socialista Industriale',
    regimeEn: 'Industrial Socialist Union',
    checkpointIt: 'Confine Occidentale — Settore Acciaio',
    checkpointEn: 'Western Front — Steel Sector',
    labelPos: [148, 198],
    citiesPos: [
      { name: 'Ferrum', x: 118, y: 176, capital: true },
      { name: 'Krakor', x: 196, y: 168 },
      { name: 'Zelazna', x: 152, y: 236 }
    ],
    path: 'M 64 114 L 164 102 L 206 132 L 288 128 L 278 214 L 222 252 L 106 258 L 54 196 Z',
    historyIt: [
      'Mardovia è il colosso siderurgico dell\'ovest: ciminiere perenni, treni blindati e una dottrina militare ferrea nata dopo la rivoluzione delle fonderie di Ferrum. Per sei anni ha combattuto contro Valgravia una guerra di logoramento conclusa con una tregua fragile.',
      'Nonostante l\'armistizio, il confine resta disseminato di torrette, radar e pattuglie: la propaganda di Stato accusa Valgravia di sabotaggio, mentre sempre più operai e giovani piloti di Mardovia tentano di fuggire verso est.',
      'Nel 1982 molti viaggiatori provenienti da Ferrum e Krakor cercano semplicemente un lavoro onesto oltreconfine, ma tra loro si nascondono spesso agenti infiltrati e disertori ricercati da entrambi i regimi.'
    ],
    historyEn: [
      'Mardovia is the western steel colossus—endless smokestacks, armored trains, and a rigid military doctrine forged in the foundry revolution of Ferrum. For six bitter years it waged a war of attrition against Valgravia before signing a fragile truce.',
      'Despite the armistice, watchtowers and patrols still line the frontier: state radio blames Valgravia for sabotage while growing numbers of weary workers and young pilots attempt to defect eastward.',
      'In 1982, many travelers from Ferrum and Krakor simply seek honest factory wages across the line—yet covert agents and wanted defectors frequently slip among them.'
    ]
  },
  BREVIA: {
    capital: 'Montoro',
    regimeIt: 'Unione Mercantile Fluviale',
    regimeEn: 'Riverine Mercantile Union',
    checkpointIt: 'Stazione B3 — Ponte Ferroviario',
    checkpointEn: 'Station B3 — Rail Bridge',
    labelPos: [224, 296],
    citiesPos: [
      { name: 'Montoro', x: 184, y: 294, capital: true },
      { name: 'Castelba', x: 256, y: 274 },
      { name: 'Verrona', x: 236, y: 332 }
    ],
    path: 'M 106 258 L 222 252 L 278 214 L 326 254 L 314 338 L 204 358 L 122 324 Z',
    historyIt: [
      'Attraversata dal Grande Fiume e famosa per le sue università mediche e i mercati di Montoro, Brevia è il ponte commerciale tra le potenze industriali del nord e le rotte carovaniere del sud. Le sue ferrovie collegano mezzo continente.',
      'Durante le epidemie invernali, i medici breviani — come la celebre Dott.ssa Mira — sono spesso gli unici a spedire antibiotici e vaccini oltre i confini chiusi, a volte sfidando apertamente le dogane.',
      'La Stazione B3 sul Ponte Ferroviario è un crocevia frenetico dove banchieri, commercianti, artisti e corrieri clandestini passano ogni giorno sotto la pioggia battente.'
    ],
    historyEn: [
      'Bisected by the Great River and renowned for Montoro\'s medical universities and bustling trade halls, Brevia bridges the northern industrial powers and southern desert routes by rail.',
      'During harsh winter outbreaks, Brevian doctors—like the famed Dr. Mira—are often the only ones rushing antibiotics and vaccines across sealed borders, occasionally defying customs orders to save lives.',
      'Station B3 on the Rail Bridge is a restless crossroads where bankers, merchants, artists, and clandestine couriers stream past in the steady river rain.'
    ]
  },
  TARKISTAN: {
    capital: 'Karash',
    regimeIt: 'Stato delle Oasi del Sud',
    regimeEn: 'Southern Oasis State',
    checkpointIt: 'Dogana Sud S7 — Forte Sabbia',
    checkpointEn: 'South Customs S7 — Fort Sand',
    labelPos: [368, 322],
    citiesPos: [
      { name: 'Karash', x: 356, y: 304, capital: true },
      { name: 'Samir', x: 414, y: 326 },
      { name: 'Dastor', x: 344, y: 350 }
    ],
    path: 'M 326 254 L 408 262 L 454 306 L 434 366 L 314 364 L 314 338 Z',
    historyIt: [
      'Terra di antiche fortezze d\'ocra, spezie, petrolio e strade carovaniere, Tarkistan occupa le vaste pianure aride del meridione. Da secoli le sue oasi sono crocevia di mercanti, studiosi e pellegrini diretti verso il nord.',
      'Colpito negli anni Ottanta da una grave crisi politica interna e da incursioni militari alle frontiere meridionali, il Paese ha visto migliaia di famiglie mettersi in cammino verso Valgravia e Solennya in cerca di asilo.',
      'Alla Dogana di Forte Sabbia (S7), tra venti caldi e tempeste di polvere dorata, i documenti diplomatici e i visti umanitari firmati da funzionari coraggiosi valgono spesso quanto una vita intera.'
    ],
    historyEn: [
      'A land of ochre fortresses, spice caravans, oil fields, and desert oases, Tarkistan spans the vast arid plains of the south. For centuries its caravan highways linked southern merchants and scholars to the northern capitals.',
      'Shaken in the early 1980s by internal upheaval and border clashes, Tarkistan has seen thousands of civilian families journey north toward Valgravia and Solennya seeking refuge.',
      'At Fort Sand Customs (S7), amidst swirling golden dust storms, diplomatic credentials and handwritten humanitarian visas often mean the difference between safety and ruin.'
    ]
  },
  SOLENNYA: {
    capital: 'Auroria',
    regimeIt: 'Dominio Costiero & Repubblica Diplomatica',
    regimeEn: 'Coastal Dominion & Diplomatic Republic',
    checkpointIt: 'Varco C1 — Corridoio di Pace',
    checkpointEn: 'Gate C1 — Peace Corridor',
    labelPos: [506, 232],
    citiesPos: [
      { name: 'Auroria', x: 516, y: 214, capital: true },
      { name: 'Solis', x: 484, y: 258 },
      { name: 'Cendres', x: 544, y: 266 }
    ],
    path: 'M 456 154 L 552 134 L 586 196 L 566 286 L 454 306 L 408 262 L 462 232 Z',
    historyIt: [
      'Bagnata dal mare temperato d\'oriente e celebre per i viali alberati di Auroria, Solennya è la capitale diplomatica del continente: ospita ambasciate, vertici internazionali e banche dove circolano i segreti di tutte le sei nazioni.',
      'Dietro l\'eleganza dei salotti di Solis e Cendres si cela però uno dei servizi di intelligence più raffinati d\'Europa: agenti come "Seta" e diplomatici in guanti bianchi tessono alleanze invisibili lungo ogni confine.',
      'Nel 1982 Solennya promuove il Corridoio di Pace (Varco C1), sperando di negoziare il grande trattato continentale che possa finalmente abbattere i muri di frontiera.'
    ],
    historyEn: [
      'Washed by the mild eastern sea and famed for Auroria\'s sunlit boulevards, Solennya is the continent\'s diplomatic capital—home to embassies, peace summits, and discreet banks holding secrets from all six nations.',
      'Behind the elegance of Solis and Cendres, however, operates one of the sharpest intelligence services on the continent, with white-gloved envoys and agents like "Silk" quietly shifting alliances across every border.',
      'In 1982 Solennya champions the Peace Corridor (Gate C1), pushing for a historic six-nation accord to finally dismantle the border walls.'
    ]
  },
  VALKISTAN: {
    capital: 'Valkigrad',
    regimeIt: 'Repubblica Immaginaria (Disegnata a Pastello)',
    regimeEn: 'Imaginary Republic (Drawn in Crayon)',
    checkpointIt: 'Nessuno — Esiste solo nel cuore di Milo',
    checkpointEn: 'None — Exists only in Milo\'s heart',
    labelPos: [564, 344],
    citiesPos: [{ name: 'Valkigrad', x: 564, y: 356, capital: true }],
    path: 'M 528 326 Q 564 312 602 330 Q 612 356 588 372 Q 544 378 522 354 Z',
    isFake: true,
    historyIt: [
      'Il "Grande Valkistan" non compare su nessuna mappa ufficiale del Ministero dell\'Ammissione, né in alcun trattato internazionale del 1982.',
      'Secondo il suo unico e instancabile cittadino noto — Milo Balkanov — sarebbe "il Paese più bello del mondo", dotato di passaporti fatti a mano col pastello (codice BEST-0001) e produttore di misteriose spezie non dichiarabili alla dogana.',
      'Qualcuno giura di aver trovato questo scarabocchio aggiunto a matita sul margine dell\'atlante proprio allo Sportello #4.'
    ],
    historyEn: [
      '"Great Valkistan" appears on no official Ministry of Admission map, nor in any international treaty of 1982.',
      'According to its sole known and tireless citizen—Milo Balkanov—it is "the greatest country on Earth," complete with hand-drawn crayon passports (serial BEST-0001) and mysterious spices that never clear customs.',
      'Rumor says Milo himself penciled this tiny island onto the corner of Booth #4\'s official atlas.'
    ]
  }
};

export function openContinentMapModal(state) {
  const modal = document.getElementById('map-modal');
  const body = document.getElementById('map-body');
  if (!modal || !body) return;

  const lang = getLang();
  const activePosting = state ? getPostingForDay(state.day || 1) : null;
  const activeNationId = activePosting?.nationId || 'VALGRAVIA';
  const banned = state?.rules?.bannedNations || [];
  const outbreak = state?.rules?.outbreakNations || [];
  const reqVax = state?.rules?.requiredVaccine || null;

  let selectedId = activeNationId;

  const allEntries = [...NATIONS, FAKE_NATION];

  const render = () => {
    const nat = allEntries.find((n) => n.id === selectedId) || NATIONS[0];
    const lore = WORLD_LORE[nat.id] || WORLD_LORE.VALGRAVIA;
    const isCurrentPosting = !!state && nat.id === activeNationId;
    const isBanned = banned.includes(nat.id);
    const isOutbreak = outbreak.includes(nat.id);
    const histParas = lang === 'it' ? lore.historyIt : lore.historyEn;

    let statusPills = '';
    if (nat.id === 'VALKISTAN') {
      statusPills = `<span class="map-pill pill-fake">★ ${t('mapStatusFake')}</span>`;
    } else if (state) {
      if (isCurrentPosting) statusPills += `<span class="map-pill pill-here">📍 ${t('mapStatusHere')}</span>`;
      if (isBanned) statusPills += `<span class="map-pill pill-ban">⛔ ${t('mapStatusBanned')}</span>`;
      if (isOutbreak && reqVax) statusPills += `<span class="map-pill pill-vax">✚ ${t('mapStatusVax', { vax: reqVax })}</span>`;
      if (!isCurrentPosting && !isBanned && !isOutbreak) {
        statusPills += `<span class="map-pill pill-ok">✓ ${t('mapStatusOpen')}</span>`;
      }
    }

    const svgNations = allEntries.map((n) => {
      const l = WORLD_LORE[n.id];
      if (!l) return '';
      const sel = n.id === selectedId;
      const ban = banned.includes(n.id);
      const vax = outbreak.includes(n.id);
      const here = !!state && n.id === activeNationId;
      const [lx, ly] = l.labelPos;

      const citiesSvg = (l.citiesPos || []).map((c) => `
        <circle cx="${c.x}" cy="${c.y}" r="${c.capital ? 3.2 : 2.1}" fill="${c.capital ? '#ffe79e' : '#e6dec6'}" stroke="#1b1814" stroke-width="1"/>
        <text x="${c.x + 5}" y="${c.y + 3}" class="map-city-lbl ${c.capital ? 'cap' : ''}">${c.name}</text>
      `).join('');

      return `
        <g class="map-nation-group ${sel ? 'selected' : ''} ${ban ? 'banned' : ''} ${l.isFake ? 'fake-island' : ''}" data-nat-id="${n.id}" tabindex="0" role="button" aria-label="${n.name}">
          <path d="${l.path}" fill="${n.color}" class="map-nation-poly"/>
          ${citiesSvg}
          <text x="${lx}" y="${ly}" text-anchor="middle" class="map-nation-lbl">${n.name.toUpperCase()}</text>
          ${here ? `<g class="map-here-pin" transform="translate(${lx}, ${ly - 22})"><circle r="7" fill="#d4aa57" stroke="#1b1814" stroke-width="1.5"/><text y="3" text-anchor="middle" font-size="8" font-weight="900" fill="#1b1814">★</text></g>` : ''}
          ${ban ? `<text x="${lx}" y="${ly + 13}" text-anchor="middle" class="map-ban-tag">⛔ EMBARGO</text>` : ''}
          ${!ban && vax ? `<text x="${lx}" y="${ly + 13}" text-anchor="middle" class="map-vax-tag">✚ ${reqVax || 'VAX'}</text>` : ''}
        </g>
      `;
    }).join('');

    body.innerHTML = `
      <div class="wall-header-row">
        <div>
          <h2 class="eod-title" style="margin:0;border:none;padding:0;">🗺 ${t('mapTitle')}</h2>
          <div class="map-subtitle">${t('mapSubtitle')}</div>
        </div>
        <button id="btn-map-close" class="btn-chip" type="button">${t('rbClose')}</button>
      </div>

      <div class="map-layout">
        <div class="map-canvas-pane">
          <svg class="continent-svg" viewBox="0 0 640 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="seaGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(165,195,205,0.11)" stroke-width="0.8"/>
              </pattern>
            </defs>
            <!-- Vintage 1982 maritime chart background -->
            <rect width="640" height="400" fill="#182730"/>
            <rect width="640" height="400" fill="url(#seaGrid)"/>

            <!-- Sea labels -->
            <text x="546" y="34" text-anchor="middle" class="map-sea-lbl">${lang === 'it' ? 'MARE BOREALE' : 'BOREAL SEA'}</text>
            <text x="68" y="366" text-anchor="start" class="map-sea-lbl">${lang === 'it' ? 'GOLFO OCCIDENTALE' : 'WESTERN GULF'}</text>

            <!-- Clickable Nation Polygons -->
            ${svgNations}

            <!-- Decorative mountain peaks along Ostrava/Valgravia alpine border -->
            <g fill="none" stroke="rgba(235,240,225,0.35)" stroke-width="1.2" pointer-events="none">
              <polyline points="292,126 299,117 306,126"/>
              <polyline points="312,125 320,115 328,125"/>
              <polyline points="334,124 341,116 348,124"/>
            </g>

            <!-- Major border railway connecting Mardovia -> Valgravia -> Solennya -->
            <path d="M 118 176 Q 230 184 342 186 Q 430 198 516 214" fill="none" stroke="rgba(245,220,145,0.32)" stroke-width="1.5" stroke-dasharray="4 4" pointer-events="none"/>

            <!-- Compass Rose (top-left) -->
            <g transform="translate(42, 46)" pointer-events="none">
              <circle r="19" fill="rgba(16,24,28,0.65)" stroke="#9e8755" stroke-width="1.2"/>
              <polygon points="0,-15 3.5,0 0,-3 -3.5,0" fill="#e6c46e"/>
              <polygon points="0,15 3.5,0 0,3 -3.5,0" fill="#7c735c"/>
              <polygon points="15,0 0,3.5 3,0 0,-3.5" fill="#9c8f70"/>
              <polygon points="-15,0 0,3.5 -3,0 0,-3.5" fill="#9c8f70"/>
              <text y="-21" text-anchor="middle" font-size="8" font-weight="900" fill="#e6c46e" font-family="monospace">N</text>
            </g>

            <!-- Cartographic scale bar (bottom-left) -->
            <g transform="translate(22, 378)" pointer-events="none">
              <line x1="0" y1="0" x2="90" y2="0" stroke="#c9b482" stroke-width="2"/>
              <line x1="0" y1="-4" x2="0" y2="4" stroke="#c9b482" stroke-width="1.5"/>
              <line x1="45" y1="-3" x2="45" y2="3" stroke="#c9b482" stroke-width="1.2"/>
              <line x1="90" y1="-4" x2="90" y2="4" stroke="#c9b482" stroke-width="1.5"/>
              <text x="0" y="-7" font-size="7.5" fill="#c9b482" font-family="monospace">0</text>
              <text x="41" y="-7" font-size="7.5" fill="#c9b482" font-family="monospace">200</text>
              <text x="80" y="-7" font-size="7.5" fill="#c9b482" font-family="monospace">400 km</text>
            </g>

            <!-- Archival stamp -->
            <text x="320" y="390" text-anchor="middle" font-size="8" fill="rgba(218,200,156,0.55)" font-family="monospace" letter-spacing="1.4" pointer-events="none">
              ${lang === 'it' ? 'ARCHIVIO CARTOGRAFICO M.O.A. • 1982' : 'M.O.A. CARTOGRAPHIC ARCHIVE • 1982'}
            </text>
          </svg>

          <div class="map-quick-bar">
            ${allEntries.map((n) => `
              <button class="map-nat-chip ${n.id === selectedId ? 'active' : ''}" type="button" data-nat-id="${n.id}" style="--chip-col:${n.color};">
                <span>${n.emblem}</span>
                <span>${n.name}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <aside class="map-dossier-pane" style="--nat-col:${nat.color};--nat-acc:${nat.accent};">
          <div class="map-dossier-head">
            <span class="map-dossier-emblem">${nat.emblem}</span>
            <div>
              <div class="map-dossier-name">${nat.name.toUpperCase()} <span class="map-dossier-code">(${nat.code})</span></div>
              <div class="map-dossier-regime">${lang === 'it' ? lore.regimeIt : lore.regimeEn}</div>
            </div>
          </div>

          ${statusPills ? `<div class="map-status-row">${statusPills}</div>` : ''}

          <div class="map-facts-grid">
            <div class="map-fact">
              <span class="map-fact-lbl">${t('mapCapital')}</span>
              <strong>${lore.capital}</strong>
            </div>
            <div class="map-fact">
              <span class="map-fact-lbl">${t('mapCheckpoint')}</span>
              <strong>${lang === 'it' ? lore.checkpointIt : lore.checkpointEn}</strong>
            </div>
            <div class="map-fact full">
              <span class="map-fact-lbl">${t('rbValidCities')}</span>
              <strong>${nat.cities.join(' • ')}</strong>
            </div>
          </div>

          <div class="map-history-title">${t('mapHistoryTitle')}</div>
          <div class="map-history-text">
            ${histParas.map((p) => `<p>${p}</p>`).join('')}
          </div>
        </aside>
      </div>
    `;

    body.querySelector('#btn-map-close').addEventListener('click', () => {
      audio.buttonClick();
      modal.classList.remove('open');
    });

    const selectNation = (id) => {
      if (!id || id === selectedId) return;
      selectedId = id;
      audio.paperRustle();
      render();
    };

    body.querySelectorAll('[data-nat-id]').forEach((el) => {
      el.addEventListener('click', () => selectNation(el.dataset.natId));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectNation(el.dataset.natId);
        }
      });
    });
  };

  modal.onclick = (e) => {
    if (e.target === modal) {
      audio.buttonClick();
      modal.classList.remove('open');
    }
  };

  audio.paperRustle();
  render();
  modal.classList.add('open');
}
