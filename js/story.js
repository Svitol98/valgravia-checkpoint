// 50-Day 5-Act Border Saga + Infinite Post-Story Chronicle (Bilingual IT / EN)
// Inspired by iconic real & fictional border history:
// Berlin Wall, Tunnel 57, Hot Air Balloon Escape, Chiune Sugihara, Checkpoint Charlie,
// Glienicke Bridge, Conrad Schumann, Ellis Island, Diplomatic Pouches, Bornholmer Strasse.

import { getNationById, formatDate, addDays, OFFICIAL_SEALS, FORGED_SEALS } from './lore.js';
import { getLang } from './i18n.js';

export const STORY_TOTAL_DAYS = 50;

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
  if (day <= 50) return { num: 5, title: lang === 'it' ? 'ATTO V • LA CADUTA DEL MURO' : 'ACT V • FALL OF THE WALL' };
  return { num: 6, title: lang === 'it' ? 'EPILOGO INFINITO' : 'ENDLESS CHRONICLE' };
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
    'COPRIFUOCO DI CAPODANNO: ARRIVA IL 1983', 'NEW YEAR\'S EVE CURFEW: 1983 DAWNS',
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

  // ACT V: FALL OF THE WALL (Days 41-50)
  41: ['tank',
    'STATO D\'EMERGENZA: SCIOPERO GENERALE A EST', 'STATE OF EMERGENCY: GENERAL STRIKE IN THE EAST',
    'Inizia l\'Atto V: i dieci giorni finali che decideranno la storia.', 'Act V begins: the final ten days that will decide history.',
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
    'Veglia pacifica da entrambi i lati: mancano 5 giorni.', 'Peaceful vigil on both sides: 5 days remain.',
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
    'Domani si decide il futuro di Valgravia.', 'Tomorrow decides the future of Valgravia.',
    'Le Lanterne sono pronte all\'appello finale, i lealisti preparano l\'ultima linea di difesa. Ogni scelta degli ultimi 49 giorni converge qui.',
    'The Lanterns prepare their final call; loyalists hold the last line. Every choice from the past 49 days converges here.'],
  50: ['crowd',
    'DECRETO CONFUSO IN DIRETTA TV: "IL MURO APRE... SUBITO?!"', 'CONFUSED LIVE TV DECREE: "THE WALL OPENS... EFFECTIVE NOW?!"',
    'GIORNO 50 — FINALE DELLA SAGA! La folla assedia lo Sportello 4!', 'DAY 50 — SAGA FINALE! Crowds besiege Booth 4!',
    'Un portavoce ha letto per errore in TV un decreto non firmato sulla libera circolazione "con effetto immediato". Le linee telefoniche col Ministero sono mute. Reggi questo turno storico: al suono della campana si scriverà il finale di Valgravia!',
    'A spokesman accidentally read an unsigned free-travel decree on live TV—"effective immediately". Ministry phone lines are dead. Hold this historic shift: when the bell rings, Valgravia\'s ending will be written!']
};

export function getNewspaperForDay(day, rules, story) {
  const lang = getLang();
  const dateStr = formatDate(rules.todayDate);
  const act = getActInfo(day);

  const row = NEWSPAPERS_50[day];
  if (row) {
    const [mood, hIt, hEn, sIt, sEn, bIt, bEn] = row;
    return {
      day,
      dateStr,
      mood,
      actTitle: act.title,
      headline: lang === 'it' ? hIt : hEn,
      subhead: lang === 'it' ? sIt : sEn,
      body: lang === 'it' ? bIt : bEn,
      edition: lang === 'it'
        ? `${act.title} • GIORNO ${day}/${STORY_TOTAL_DAYS}`
        : `${act.title} • DAY ${day}/${STORY_TOTAL_DAYS}`
    };
  }

  // Infinite Day 51+ procedural newspapers tied to actual daily rules!
  const bannedNames = (rules.bannedNations || []).map((id) => getNationById(id).name).join(', ');
  const outbreakNames = (rules.outbreakNations || []).map((id) => getNationById(id).name).join(', ');
  const moods = ['normal', 'dawn', 'crowd', 'tank'];
  const mood = moods[day % moods.length];

  const headlineIt = bannedNames
    ? `TENSIONI CON ${bannedNames.toUpperCase()}: VARCO SORVEGLIATO`
    : `SERVIZIO INFINITO AL VARCO #4 — CRONACA GIORNO ${day}`;
  const headlineEn = bannedNames
    ? `TENSIONS WITH ${bannedNames.toUpperCase()}: GATE ON ALERT`
    : `ENDLESS DUTY AT BOOTH #4 — DAY ${day} CHRONICLE`;

  const bodyIt = [
    bannedNames ? `Nuovo embargo attivo sui cittadini di ${bannedNames}.` : '',
    outbreakNames ? `Allerta sanitaria da ${outbreakNames}: richiesto vaccino ${rules.requiredVaccine}.` : '',
    rules.wanted?.length ? `Segnalati ${rules.wanted.length} latitanti nella zona di frontiera.` : '',
    'Oltre il cinquantesimo giorno, la storia di Valgravia continua all\'infinito.'
  ].filter(Boolean).join(' ');

  const bodyEn = [
    bannedNames ? `New embargo active on citizens of ${bannedNames}.` : '',
    outbreakNames ? `Health alert from ${outbreakNames}: ${rules.requiredVaccine} vaccine required.` : '',
    rules.wanted?.length ? `${rules.wanted.length} fugitives reported near the border zone.` : '',
    'Beyond Day 50, Valgravia\'s border chronicle continues endlessly.'
  ].filter(Boolean).join(' ');

  return {
    day,
    dateStr,
    mood,
    actTitle: act.title,
    headline: lang === 'it' ? headlineIt : headlineEn,
    subhead: lang === 'it' ? `Nuove direttive in vigore dal ${dateStr}.` : `New directives effective ${dateStr}.`,
    body: lang === 'it' ? bodyIt : bodyEn,
    edition: lang === 'it' ? `${act.title} • GIORNO ${day}` : `${act.title} • DAY ${day}`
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
      titleIt: cfg.secretNote.titleIt,
      titleEn: cfg.secretNote.titleEn,
      bodyIt: cfg.secretNote.bodyIt,
      bodyEn: cfg.secretNote.bodyEn
    });
  }

  let wantedRef = null;
  if (cfg.wantedObj) {
    wantedRef = cfg.wantedObj;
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

  if (rules.bannedNations.length > 0) {
    const names = rules.bannedNations.map((id) => getNationById(id).name.toUpperCase()).join(', ');
    parts.push(lang === 'it' ? `EMBARGO su ${names} (respingere tutti)` : `EMBARGO on ${names} (deny all)`);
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
        it: 'Buon 1983, ispettore. La guerra lampo a sud ha riempito le strade di profughi. Nessuna eccezione umanitaria oggi!',
        en: 'Happy 1983, inspector. The southern war flooded our roads with refugees. Zero humanitarian exceptions today!'
      },
      37: {
        it: 'Voci di sabotatori e radio pirata corrono in città. Usi lo Scanner X su chiunque sembri nervoso e non accetti doni dai viaggiatori.',
        en: 'Rumors of saboteurs and pirate radio spread across the city. Run the X-Ray Scanner on anyone nervous and refuse traveler gifts.'
      },
      45: {
        it: 'Cinquantamila persone si radunano lungo il filo spinato. Tenga chiuso questo varco a ogni costo: la storia giudicherà la sua fermezza!',
        en: 'Fifty thousand people gather along the barbed wire. Hold this checkpoint at all costs: history will judge your resolve!'
      }
    };

    const dailyOpenersIt = [
      `Buongiorno ispettore. Inizia il Giorno ${day}: aggiorniamo subito il registro delle direttive.`,
      `Attenzione ispettore: ecco le disposizioni fresche dal Ministero per il Giorno ${day}.`,
      `Gloria a Valgravia, ispettore. Prima di aprire la coda, prenda nota delle regole di oggi.`,
      `Turno ${day} allo Sportello 4. Tenga gli occhi aperti e verifichi il bollettino nel libro.`
    ];
    const dailyOpenersEn = [
      `Good morning inspector. Day ${day} begins—let\'s review today\'s Ministry directives.`,
      `Attention inspector: here are the fresh border orders from the Ministry for Day ${day}.`,
      `Glory to Valgravia, inspector. Before calling the queue, note today\'s active rules.`,
      `Shift ${day} at Booth 4. Keep sharp and verify every detail against your rulebook.`
    ];

    const isWarBrief = !!warReports[day] && day >= 11;
    const openerIt = warReports[day]?.it || dailyOpenersIt[day % dailyOpenersIt.length];
    const openerEn = warReports[day]?.en || dailyOpenersEn[day % dailyOpenersEn.length];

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
    return supervisor;
  }

  if (day > STORY_TOTAL_DAYS) return null;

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
        titleIt: 'NOTA SEGRETA — LE LANTERNE 🏮', titleEn: 'SECRET DISPATCH — THE LANTERNS 🏮',
        bodyIt: 'Ispettore, questo muro soffoca Valgravia. Oggi arriverà ELENA SOLIS con un permesso alterato. Lasciala passare se vuoi aiutarci: la storia dura 50 giorni e ogni scelta conta.',
        bodyEn: 'Inspector, this wall strangles Valgravia. Today ELENA SOLIS arrives on an altered permit. Let her pass to aid us: this struggle spans 50 days and every choice matters.'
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
        titleIt: 'DISPACCIO LANTERNE — GIORNO 20 🏮', titleEn: 'LANTERN DISPATCH — DAY 20 🏮',
        bodyIt: 'Il Giorno 20 il Dr. Aleksandr Zeman passerà allo Sportello 4. È nella lista RICERCATI. Decidi se salvarlo o consegnarlo a Vekler.',
        bodyEn: 'On Day 20 Dr. Aleksandr Zeman reaches Booth 4. He is on the WANTED list. Decide whether to save him or hand him to Vekler.'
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
      storyId: 'milo_day35', seqOffset: 35, nationId: 'VALGRAVIA', name: 'Balkanov, Milo', face: FACES.milo,
      isMilo: true,
      tagIt: 'SORPRESA • MILO IN REGOLA!', tagEn: 'SURPRISE • MILO IS LEGIT!',
      greeting: {
        it: 'Ehi amico ispettore!! Sono Milo! Stavolta niente pastelli, ho fatto davvero la fila per un passaporto vero di Valgravia! Controlla pure, è tutto perfetto!!',
        en: 'Hey inspector friend!! It is Milo! No crayons this time—I actually waited in line for a real Valgravia passport! Check it, totally legit!!'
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
      tagIt: 'VIGILIA FINALE • VIKTOR', tagEn: 'FINAL EVE • VIKTOR',
      greeting: {
        it: 'Domani è il Giorno 50. Il mio sigillo è delle Lanterne, non del Ministero. Lasciami passare e domani abbatteremo il muro insieme!',
        en: 'Tomorrow is Day 50. My seal belongs to the Lanterns, not the Ministry. Let me through and tomorrow we bring the wall down together!'
      },
      secretNote: {
        titleIt: 'ULTIMO APPELLO — GIORNO 50 🏮', titleEn: 'FINAL CALL — DAY 50 🏮',
        bodyIt: 'Hai resistito 49 giorni allo Sportello 4. Domani il turno decisivo scriverà il finale di Valgravia — e poi il confine resterà tuo all\'infinito.',
        bodyEn: 'You endured 49 days at Booth 4. Tomorrow\'s decisive shift writes Valgravia\'s ending—and afterward the border remains yours forever.'
      },
      discrepancies: [{ type: 'forged_seal', reasonKey: 'disc_forged_seal', expectedAction: 'DETAIN_OR_DENY' }]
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
        addLog('Hai aperto la strada a Viktor per la Notte della Sbarra del Giorno 50!', 'You cleared Viktor\'s way for Day 50\'s Night of the Barrier!');
      } else {
        story.loyalty += 3;
        addLog('Hai respinto l\'ultimo appello di Viktor.', 'You rejected Viktor\'s final appeal.');
      }
      break;
  }

  return { giftCredits, healFamily, giftedKeepsake };
}

export function evaluateDay50Ending(story) {
  const lang = getLang();

  if (story.lantern >= 10 || (story.flags.viktorApproved && story.lantern >= 6)) {
    return {
      id: 'lantern_fall',
      badge: lang === 'it' ? 'FINALE I (GIORNO 50) • LA CADUTA DEL MURO' : 'ENDING I (DAY 50) • FALL OF THE WALL',
      headline: lang === 'it'
        ? 'LA SBARRA SI ALZA PER SEMPRE: IL MURO DI KRASNOGRAD CADE!'
        : 'THE BARRIER RISES FOREVER: THE KRASNOGRAD WALL FALLS!',
      body: lang === 'it'
        ? 'Dopo 50 giorni di coraggio silenzioso tra tunnel, radio pirata e lanterne nella neve, hai sollevato definitivamente la sbarra dello Sportello 4 davanti a cinquantamila cittadini in festa. Il muro di Valgravia crolla senza spargimento di sangue. Ora puoi restare a gestire il confine aperto all\'infinito!'
        : 'After 50 days of quiet courage across tunnels, pirate radio, and lanterns in the snow, you permanently raised Barrier #4 before fifty thousand cheering citizens. Valgravia\'s wall falls without bloodshed. Now you may stay to run the open border endlessly!'
    };
  }

  if (story.mercy >= 10) {
    return {
      id: 'righteous_inspector',
      badge: lang === 'it' ? 'FINALE II (GIORNO 50) • GIUSTO TRA LE NAZIONI' : 'ENDING II (DAY 50) • RIGHTEOUS AT THE BORDER',
      headline: lang === 'it'
        ? 'CENTINAIA DI VITE SALVATE ALLO SPORTELLO 4: L\'ISPETTORE DAL CUORE D\'ORO'
        : 'HUNDREDS SAVED AT BOOTH 4: THE COMPASSIONATE INSPECTOR',
      body: lang === 'it'
        ? 'Non ti sei schierato per il potere, ma per le persone: famiglie divise, bambini nei carri funebri, medici con antibiotici e i profughi del Console Sato. Quando la storia di Valgravia verrà scritta, il tuo nome brillerà accanto a chi ha scelto l\'umanità sopra la paura.'
        : 'You never served power—you served people: divided families, hidden children, doctors with antibiotics, and Consul Sato\'s refugees. When Valgravia\'s history is written, your name will shine beside those who chose humanity over fear.'
    };
  }

  if (story.bribesTaken >= 5) {
    return {
      id: 'corrupt_escape',
      badge: lang === 'it' ? 'FINALE III (GIORNO 50) • L\'ORO DELLA FRONTIERA' : 'ENDING III (DAY 50) • BORDER GOLD',
      headline: lang === 'it'
        ? 'L\'ISPETTORE FANTASMA: SCOMPARSO CON UNA FORTUNA A BREVIA'
        : 'THE PHANTOM INSPECTOR: VANISHED TO BREVIA WITH A FORTUNE',
      body: lang === 'it'
        ? 'In cinquant\'anni di regime nessuno aveva mai incassato tante tangenti da spie, ambasciatori e gerarchi in fuga senza farsi prendere. La tua famiglia brinda al sole di Brevia... ma puoi sempre tornare al turno infinito per continuare a incassare!'
        : 'In fifty years of regime rule nobody ever pocketed so many bribes from spies, ambassadors, and fleeing elites without getting caught. Your family toasts under the Brevian sun... or you can stay on endless shift to keep profiting!'
    };
  }

  if (story.loyalty >= 12) {
    return {
      id: 'iron_marshal',
      badge: lang === 'it' ? 'FINALE IV (GIORNO 50) • IL MARESCIALLO DI FERRO' : 'ENDING IV (DAY 50) • THE IRON MARSHAL',
      headline: lang === 'it'
        ? 'ORDINE ASSOLUTO: L\'ISPETTORE DELLO SPORTELLO 4 NOMINATO CAPO DEI CONFINI'
        : 'ABSOLUTE ORDER: BOOTH 4 INSPECTOR NAMED CHIEF OF BORDER SECURITY',
      body: lang === 'it'
        ? 'Per 50 giorni implacabili hai stroncato tunnel, spie, disertori e proteste. Il muro resta in piedi grazie al tuo timbro d\'acciaio e il Ministero ti consegna le chiavi dell\'intera frontiera. La tua famiglia è al sicuro, nel silenzio gelido della città divisa.'
        : 'For 50 relentless days you crushed tunnels, spies, defectors, and protests. The wall still stands thanks to your iron stamp, and the Ministry hands you the keys to the entire frontier. Your family is safe inside the frozen silence of a divided city.'
    };
  }

  return {
    id: 'eternal_inspector',
    badge: lang === 'it' ? 'FINALE V (GIORNO 50) • L\'ISPETTORE ETERNO' : 'ENDING V (DAY 50) • THE ETERNAL INSPECTOR',
    headline: lang === 'it'
      ? 'CINQUANTA GIORNI DI STORIA — MA LA FILA NON FINISCE MAI'
      : 'FIFTY DAYS OF HISTORY — YET THE QUEUE NEVER ENDS',
    body: lang === 'it'
      ? 'Tra compromessi, crisi internazionali, mongolfiere nel cielo e piccoli gesti di pietà, hai attraversato i 50 giorni più turbolenti di Valgravia restando vivo e integro. I governi cambiano, ma domani mattina ci sarà sempre un altro passaporto sul tuo tavolo.'
      : 'Through compromises, international crises, hot air balloons overhead, and quiet mercy, you survived Valgravia\'s 50 most turbulent days intact. Governments rise and fall, yet tomorrow morning another passport will always wait on your desk.'
  };
}
