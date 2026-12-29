// Bilingual localization system (IT / EN)

const STRINGS = {
  it: {
    // Branding & Title
    gameTitle: 'VALGRAVIA',
    gameSubtitle: 'POSTO DI BLOCCO // CONFINE INFINITO',
    motto: 'GLORIA A VALGRAVIA',
    ministryName: 'MINISTERO DELL\'AMMISSIONE',
    // Menu
    modeCampaignTitle: 'TURNO & SOPRAVVIVENZA (INFINITO)',
    modeCampaignDesc: 'Turni giornalieri a tempo. Paga affitto, cibo e riscaldamento per la tua famiglia. Le regole aumentano ogni giorno all\'infinito.',
    modeEndlessTitle: 'CODA INFINITA (SENZA TIMER)',
    modeEndlessDesc: 'Flusso ininterrotto di viaggiatori senza orologio. Le direttive evolvono ogni 8 persone. Quanti ne riesci a controllare?',
    btnContinue: 'CONTINUA TURNO (GIORNO {day})',
    btnNewCampaign: 'NUOVA PARTITA SOPRAVVIVENZA',
    btnStartEndless: 'AVVIA CODA INFINITA',
    bestCampaign: 'Record Sopravvivenza: Giorno {days} ({processed} esaminati)',
    bestEndless: 'Record Coda Infinita: {score} pts (Serie max: {streak})',
    noRecord: 'Nessun record registrato',
    controlsHintPC: 'PC: Trascina documenti col mouse • [Spazio] Avanti • [I] Ispeziona • [R] Regolamento • [S] Timbri • [A]/[D] Approva/Nega',
    controlsHintTouch: 'iPad / Tablet: Trascina i documenti col dito o stilo • Usa "Ordina" per allinearli • Tocca Ispeziona poi 2 campi per confrontare.',

    // Top HUD
    dayLabel: 'GIORNO',
    tierLabel: 'LIVELLO',
    creditsLabel: 'KORONI',
    processedLabel: 'ESAMINATI',
    streakLabel: 'SERIE',
    citationsLabel: 'SANZIONI',
    langToggle: 'EN',
    crtToggle: 'CRT',
    muteToggle: 'AUDIO',
    pauseBtn: 'PAUSA',
    pauseTitle: 'TURNO IN PAUSA',
    pauseDesc: 'L\'orologio dello sportello è fermo. I viaggiatori attendono fuori nella neve.',
    btnResume: 'RIPRENDI TURNO',
    menuBtn: 'MENU',

    // Booth
    boothTitle: 'SPORTELLO 4 — CONFINE EST',
    queueCount: 'IN CODA: ∞',
    btnNext: 'AVANTI!',
    btnInterrogate: 'INTERROGA',
    btnAskDoc: 'CHIEDI DOC.',
    btnScan: 'SCANNER X',
    btnDetain: 'ARRESTA!',
    btnAcceptBribe: 'ACCETTA TANGENTE (+{amount} Kr)',
    btnRefuseBribe: 'RIFIUTA TANGENTE',
    boothEmpty: 'Premi AVANTI per chiamare il prossimo viaggiatore.',
    scaleHeight: 'ALT',
    scaleWeight: 'PESO',
    scannerClean: 'SCANNER: NESSUN CONTRABBANDO',
    scannerFound: 'ALLARME SCANNER: CONTRABBANDO RILEVATO!',
    scannerScanning: 'SCANSIONE CORPOREA IN CORSO...',
    waitingForNext: 'Sportello aperto — premi AVANTI!',
    shutterOpenLabel: '▲ APRI SERRANDA',
    shutterCloseLabel: '▼ CHIUDI SERRANDA',
    shutterClosedHint: 'Apri prima la serranda dello sportello (clicca o trascina verso l\'alto)!',
    boothClosedText: 'Serranda chiusa — clicca o trascina verso l\'alto per aprire lo sportello.',

    // Desk & Controls
    deskTitle: 'SCRIVANIA D\'ISPEZIONE',
    btnInspect: 'ISPEZIONA',
    btnInspectActive: 'ISPEZIONE ATTIVA',
    btnRulebook: 'REGOLAMENTO',
    btnStamps: 'TIMBRI',
    btnArrange: 'ORDINA',
    btnReturn: 'RESTITUISCI DOCUMENTI',
    stampApprove: 'APPROVATO',
    stampDeny: 'NEGATO',
    stampHint: 'Trascina uno dei due stampini sul PASSAPORTO per timbrare, oppure toccalo e poi clicca sul passaporto.',
    stampDirectApprove: 'TIMBRO RAPIDO ✓',
    stampDirectDeny: 'TIMBRO RAPIDO ✕',
    stampMinistryTop: '★ VALGRAVIA • M.O.A. ★',
    stampBoothFoot: 'SPORTELLO #4',
    idCardRepublic: 'REPUBBLICA DI VALGRAVIA',
    idCardMinistry: 'MOD. CI-82 • UFF. ANAGRAFE',
    idCardPersonal: 'CARTA D\'IDENTITÀ PERSONALE',
    idCardSignature: 'FIRMA DEL TITOLARE',
    idCardTownStamp: 'ANAGRAFE • 1982',
    inspectPrompt1: 'MODALITÀ ISPEZIONE: Seleziona il PRIMO elemento da confrontare (documento, foto, bilancia, data, regolamento).',
    inspectPrompt2: 'Selezionato: {first}. Ora seleziona il SECONDO elemento.',
    inspectMatch: 'CORRISPONDENZA CONFERMATA — Nessuna discrepanza.',
    inspectMismatch: 'DISCREPANZA RILEVATA! ({detail}) — Ora puoi INTERROGARE o NEGARE.',
    inspectUnrelated: 'Questi due elementi non sono confrontabili tra loro.',
    inspectSame: 'Seleziona due elementi diversi.',
    needStampFirst: 'Devi prima timbrare il passaporto (APPROVATO o NEGATO) o ARRESTARE il soggetto!',

    // Documents
    docPassport: 'PASSAPORTO',
    docEntryPermit: 'PERMESSO D\'INGRESSO',
    docIdCard: 'CARTA D\'IDENTITÀ',
    docVaccine: 'CERTIFICATO VACCINALE',
    docWorkPass: 'PERMESSO DI LAVORO',
    docFakePassport: 'PASSAPORTO (FATTO A MANO?)',
    lblName: 'NOME',
    lblDob: 'NASCITA',
    lblSex: 'SESSO',
    lblIssuingCity: 'CITTÀ EMISS.',
    lblExpiry: 'SCADENZA',
    lblPassportNo: 'N. PASSAPORTO',
    lblNation: 'NAZIONE',
    lblPurpose: 'MOTIVO',
    lblDuration: 'DURATA',
    lblEnterBy: 'INGRESSO ENTRO',
    lblSeal: 'SIGILLO UFF.',
    lblDistrict: 'DISTRETTO',
    lblHeight: 'ALTEZZA',
    lblWeight: 'PESO',
    lblVaccines: 'VACCINI',
    lblEmployer: 'DATORE',
    lblField: 'SETTORE',
    lblValidUntil: 'VALIDO FINO',
    sealOfficial: 'SIGILLO AUTENTICO',
    sealForged: 'SIGILLO ANOMALO',
    dateToday: 'DATA ODIERNA',
    boothApplicant: 'VOLTO VIAGGIATORE',
    boothScale: 'BILANCIA SPORTELLO',

    // Purposes
    purpose_TRANSIT: 'TRANSITO',
    purpose_VISIT: 'VISITA',
    purpose_WORK: 'LAVORO',
    purpose_IMMIGRATE: 'IMMIGRAZIONE',
    purpose_DIPLOMATIC: 'DIPLOMAZIA',

    // Rulebook
    rbTitle: 'REGOLAMENTO UFFICIALE — MINISTERO DELL\'AMMISSIONE',
    rbTabDirectives: 'DIRETTIVE OGGI',
    rbTabNations: 'NAZIONI & CITTÀ',
    rbTabWanted: 'RICERCATI',
    rbTabGuide: 'GUIDA RAPIDA',
    rbClose: 'CHIUDI',
    rbValidCities: 'Città di emissione valide',
    rbNoWanted: 'Nessun ricercato segnalato in questo turno.',
    rbWantedInstruction: 'Se il viaggiatore corrisponde a un ricercato, clicca ARRESTA (bonus +{bonus} Kr).',
    rbDirectivePassport: 'Tutti i viaggiatori devono presentare un PASSAPORTO valido (non scaduto, foto/sesso corretti, città valida).',
    rbDirectiveEntryPermit: 'Gli STRANIERI (non cittadini di Valgravia) devono avere un PERMESSO D\'INGRESSO con nome, numero passaporto e sigillo validi.',
    rbDirectiveBanned: 'EMBARGO ATTIVO: Nega l\'ingresso a tutti i cittadini di: {nations}.',
    rbDirectiveWanted: 'ALLERTA SICUREZZA: Controlla la scheda RICERCATI. Arresta i latitanti!',
    rbDirectiveIdCard: 'CARTA D\'IDENTITÀ richiesta per {who}. Controlla peso e altezza sulla bilancia! Se il peso reale supera di molto il documento, usa lo SCANNER X.',
    rbWhoCitizens: 'i cittadini di Valgravia',
    rbWhoEveryone: 'TUTTI i viaggiatori',
    rbDirectiveVaccine: 'EMERGENZA SANITARIA: I viaggiatori da {nations} devono avere un CERTIFICATO VACCINALE con vaccino {vaccine}.',
    rbDirectiveWorkPass: 'Chi entra per motivo LAVORO deve presentare un PERMESSO DI LAVORO valido.',
    rbDirectiveNoWork: 'BLOCCO ASSUNZIONI OGGI: Nega l\'ingresso a chiunque entri per motivo LAVORO.',
    rbDirectiveCitizensOnly: 'EMBARGO TOTALE STRANIERI: Ammessi SOLO cittadini di VALGRAVIA (e diplomatici con credenziali valide). Respingi tutti gli altri stranieri!',
    rbDirectiveBannedPurpose: 'LIMITAZIONE SCOPO: Nega oggi tutti gli ingressi per motivo {purpose}.',
    rbDirectiveMaxStay: 'LIMITE SOGGIORNO: Durata massima consentita sul Permesso d\'Ingresso: {maxStay}. Respingi soggiorni più lunghi!',
    rbDirectiveStrictSeals: 'ALLERTA FALSIFICAZIONI: Verifica che i sigilli su Permessi e Vaccini riportino il sigillo ufficiale del Ministero.',
    rbGuideText: [
      '1. Premi AVANTI per chiamare il viaggiatore allo sportello.',
      '2. Trascina i documenti sulla scrivania per leggerli tutti e confrontarli con la DATA ODIERNA, il VOLTO e la BILANCIA.',
      '3. Usa ISPEZIONA per cliccare su 2 elementi e verificare discrepanze (es. Foto Passaporto + Volto, Scadenza + Data Odierna, Città + Regolamento, Peso + Bilancia).',
      '4. Trovata una discrepanza, puoi INTERROGARE il viaggiatore (potrebbe spiegarsi, offrire una tangente o crollare) oppure usare lo SCANNER X per sospetto contrabbando.',
      '5. Apri i TIMBRI per timbrare APPROVATO o NEGATO (per scadenze, documenti mancanti o embargo). Per FALSIFICAZIONI e frodi d\'identità (foto/sesso errati, città o nazione falsa, sigillo o dati contraffatti, contrabbando) puoi sia NEGARE che ARRESTARE (con bonus!). Per i RICERCATI l\'ARRESTO è obbligatorio.'
    ],

    // Discrepancy reasons (human-readable)
    disc_expired_passport: 'Passaporto scaduto',
    disc_invalid_city: 'Città di emissione non valida per questa nazione',
    disc_fake_nation: 'Nazione inesistente / Passaporto falso',
    disc_photo_mismatch: 'La foto non corrisponde al viaggiatore',
    disc_sex_mismatch: 'Sesso sul passaporto non corrispondente',
    disc_missing_entry_permit: 'Manca il Permesso d\'Ingresso obbligatorio',
    disc_expired_permit: 'Permesso d\'Ingresso scaduto',
    disc_permit_id_mismatch: 'Numero passaporto diverso tra Passaporto e Permesso',
    disc_permit_name_mismatch: 'Nome diverso tra Passaporto e Permesso',
    disc_forged_seal: 'Sigillo ufficiale falsificato',
    disc_banned_nation: 'Cittadino di una nazione sotto embargo',
    disc_wanted_criminal: 'Soggetto RICERCATO dal Ministero!',
    disc_missing_id_card: 'Manca la Carta d\'Identità obbligatoria',
    disc_weight_mismatch: 'Peso reale non coerente con il documento (possibile contrabbando!)',
    disc_height_mismatch: 'Altezza non coerente con il documento',
    disc_contraband: 'Contrabbando confermato allo Scanner X!',
    disc_missing_vaccine: 'Manca il Certificato Vaccinale obbligatorio',
    disc_wrong_vaccine: 'Vaccino obbligatorio assente o errato',
    disc_missing_work_pass: 'Manca il Permesso di Lavoro obbligatorio',
    disc_expired_work_pass: 'Permesso di Lavoro scaduto',
    disc_work_banned_today: 'Ingressi per Lavoro sospesi oggi',
    disc_citizens_only: 'Embargo totale: solo cittadini di Valgravia oggi',
    disc_purpose_banned: 'Motivo di viaggio vietato dalle direttive odierne',
    disc_stay_exceeded: 'Durata soggiorno superiore al limite massimo odierno',
    disc_purpose_mismatch: 'Motivo dichiarato non corrisponde al Permesso',

    // Traveler dialogue
    greetNormal: [
      'Buongiorno ispettore. Ecco i miei documenti.',
      'Salve. Devo attraversare il confine.',
      'Ecco le mie carte. Tutto in regola.',
      'Gloria a Valgravia. Posso passare?',
      'Ho fatto ore di fila... ecco il passaporto.',
      'Vengo per {purpose}. Ecco tutto.'
    ],
    greetPlea: [
      'Vi prego ispettore... mia sorella è malata oltre confine. Lasciatemi passare.',
      'Lo so che c\'è un problema, ma non posso tornare indietro. Vi scongiuro.',
      'Chiuda un occhio solo questa volta, per favore...'
    ],
    greetMilo: [
      'Ehi amico! Sono Milo! Ecco il mio bellissimo passaporto di Valkistan! Molto ufficiale, eh?',
      'Ciao di nuovo ispettore! Ho disegnato io lo stemma stavolta, bello vero? Fammi passare!'
    ],
    // Spontaneous citizen life stories: [citizenLine, inspectorAutoReply, gender ('M'|'F'|'A'), isWarm, minAge, maxAge]
    lifeStories: [
      [
        'Mi hanno appena assunto in fonderia dopo mesi senza lavoro. Spero davvero che sia tutto in regola.',
        'Speriamo bene. Un attimo che controllo i suoi documenti.',
        'M', false, 19, 60
      ],
      [
        'Vado a trovare mia figlia: ha partorito la settimana scorsa e non ho ancora visto la mia nipotina!',
        'Congratulazioni davvero. Vediamo subito se è tutto a posto.',
        'A', true, 42, 99
      ],
      [
        'Ho viaggiato tutta la notte su un treno gelido da {nation}... non mi sento più le mani.',
        'Questo inverno non dà tregua. Cerco di fare in fretta.',
        'A', false, 19, 99
      ],
      [
        'Prima della guerra attraversavo questo ponte in dieci minuti in bici. Ora servono ore di fila...',
        'Lo so, i tempi sono cambiati per tutti. Un secondo e verifico.',
        'A', false, 19, 99
      ],
      [
        'Porto con me solo il mio violino: suono a un piccolo concerto stasera, sempre che la neve non blocchi tutto.',
        'Almeno dentro la sala ci sarà caldo. Controllo subito.',
        'A', true, 19, 99
      ],
      [
        'Mia madre mi ha riempito la borsa di barattoli di marmellata di prugne per mio fratello. Dice che qui non si trova più.',
        'Eh, con il razionamento è diventata oro. Vediamo il passaporto.',
        'A', false, 19, 55
      ],
      [
        'Inizio l\'università lunedì mattina! Ero così in ansia che ho ricontrollato le carte cinque volte stanotte.',
        'Ha fatto bene a ricontrollarle. In bocca al lupo per gli studi.',
        'A', true, 19, 28
      ],
      [
        'Sono cresciuto a due chilometri da questa frontiera, quando qui c\'erano solo campi di grano e nessun muro.',
        'Fa impressione, vero? Mi lasci verificare i dati.',
        'M', false, 24, 99
      ],
      [
        'Insegno alle elementari: metà dei bambini viene a scuola senza guanti quest\'anno. Fa stringere il cuore.',
        'È un inverno durissimo per le famiglie. Controllo subito i suoi fogli.',
        'A', false, 22, 64
      ],
      [
        'Domani si sposa mia sorella! Se non riesco a passare entro sera mia zia non me lo perdonerà per vent\'anni.',
        'Meglio non far arrabbiare sua zia. Vediamo se torna tutto.',
        'A', true, 19, 52
      ],
      [
        'Voglio solo ricominciare da zero in una città tranquilla, lontano dalle sirene di ogni notte.',
        'La capisco perfettamente. Un attimo per i controlli di rito.',
        'A', false, 19, 99
      ],
      [
        'Lavoro come panettiere da trent\'anni: stamattina mi sono alzato alle tre per sfornare il pane prima di mettermi in coda.',
        'Si sente ancora il profumo fin qui. Faccio il più in fretta possibile.',
        'M', true, 45, 99
      ],
      [
        'Ho lasciato il mio vecchio cane da un vicino in {nation}: devo tornare entro domenica o mi distrugge il divano.',
        'Ahah, allora cerchiamo di non farla tardare. Vediamo i documenti.',
        'A', true, 19, 99
      ],
      [
        'Mio padre riparava orologi meccanici a Krasnograd. Vengo a sistemare la sua vecchia bottega dopo tanto tempo.',
        'Un bel mestiere d\'altri tempi. Mi lasci controllare il registro.',
        'A', false, 22, 99
      ],
      [
        'Non vedevo mio fratello da quattro anni: ci siamo scritti solo cartoline censurate finora.',
        'Quattro anni sono tanti. Controllo subito se può passare.',
        'A', false, 19, 99
      ],
      [
        'Sono infermiera in turno notturno: appena finisco questo viaggio mi aspettano dodici ore di reparto.',
        'Grazie per quello che fa. Verifico i timbri in un attimo.',
        'F', false, 21, 62
      ],
      [
        'Ho risparmiato per due anni per questo viaggio di {purpose}. Spero solo che l\'ufficio non abbia sbagliato una virgola.',
        'Controlliamo subito con attenzione, non si preoccupi.',
        'A', false, 19, 99
      ],
      [
        'Guardi che giornata grigia... eppure in fila un signore ha diviso il suo thermos di tè caldo con tutti noi.',
        'Per fortuna c\'è ancora brava gente in giro. Vediamo le sue carte.',
        'A', true, 19, 99
      ],
      [
        'Mia moglie mi ha fatto giurare di non dimenticare le medicine per l\'asma di nostro figlio in farmacia.',
        'Allora non la trattengo più del dovuto. Controllo subito.',
        'M', false, 25, 64
      ],
      [
        'Faccio il macchinista da vent\'anni: questo è l\'unico inverno in cui ci si sono ghiacciati persino gli scambi!',
        'Un freddo che entra nelle ossa. Vediamo il suo passaporto.',
        'M', false, 38, 64
      ],
      [
        'Vengo da {nation} solo per recuperare le vecchie fotografie di mia nonna prima che demoliscano la casa.',
        'I ricordi valgono più di tutto. Un attimo che verifico.',
        'A', false, 19, 99
      ],
      [
        'Mio figlio ha vinto la borsa di studio in ingegneria! Non ho mai visto mio marito così fiero.',
        'Bellissima notizia, complimenti. Controllo i documenti.',
        'F', true, 38, 64
      ],
      [
        'Ho passato tutta la notte a cucire il vestito da sposa di mia nipote. Ho ancora gli spilli nelle tasche!',
        'Spero che non suoni lo scanner per gli spilli! Vediamo le carte.',
        'F', true, 32, 99
      ],
      [
        'Sono tipografo: stampavo i giornali prima della censura. Oggi stampo solo moduli del Ministero...',
        'Eh, qui di moduli ne sappiamo qualcosa. Mi lasci controllare.',
        'M', false, 24, 64
      ],
      [
        'In {nation} nevica ininterrottamente da martedì. I tetti scricchiolano come vecchie navi.',
        'Anche qui non smette un secondo. Vediamo se torna tutto.',
        'A', false, 19, 99
      ],
      [
        'Ho portato una scacchiera di legno fatta a mano per sfidare il mio vecchio amico d\'infanzia dopo dieci anni.',
        'Spero che si ricordi ancora le mosse! Un attimo che controllo.',
        'A', true, 24, 99
      ],
      [
        'Ho appena venduto la mia vecchia bicicletta per pagare il biglietto dell\'autobus fino a qui.',
        'Speriamo che il viaggio ne valga la pena. Controllo subito.',
        'A', false, 19, 99
      ],
      [
        'Lavoro in biblioteca: ieri abbiamo trovato una lettera d\'amore del 1938 nascosta dentro un atlante.',
        'Chissà se si sono mai ritrovati. Vediamo i suoi documenti.',
        'A', true, 21, 64
      ],
      [
        'Mio cugino ha aperto una piccola bottega di calzolaio vicino alla stazione. Vado ad aiutarlo il primo mese.',
        'Con questa neve gli stivali si consumano in fretta: farà affari!',
        'A', false, 19, 60
      ],
      [
        'Mia figlia piccola mi ha chiesto perché ci sia una sbarra così grande in mezzo alla strada. Non sapevo cosa risponderle.',
        'A volte non lo so bene nemmeno io. Verifico i dati.',
        'A', false, 24, 52
      ],
      [
        'Sono elettricista: ho passato la settimana a riparare i lampioni lungo il viale del porto al buio.',
        'Meno male che c\'è chi tiene accese le luci. Controllo subito.',
        'M', false, 22, 64
      ],
      [
        'Ho fatto tre ore di fila con gli scarponi bucati... stasera li metto sul termosifone e non mi muovo più.',
        'Resista ancora un minuto, ci penso io a sbrigarmi.',
        'A', false, 19, 99
      ],
      [
        'Porto un pacco di semi di girasole per l\'orto di mio zio: dice che in primavera fioriranno anche vicino al muro.',
        'Un po\' di giallo non farebbe male da queste parti. Vediamo.',
        'A', false, 19, 99
      ],
      [
        'Sono cuoco su un traghetto fluviale. Quando il fiume gela mi tocca cercare lavori di {purpose} a terra.',
        'Con il ghiaccio di quest\'anno il fiume resta fermo un bel po\'. Controllo.',
        'M', false, 22, 64
      ],
      [
        'Oggi è il mio compleanno! Avrei preferito festeggiarlo al caldo invece che in coda al confine.',
        'Tanti auguri comunque! Vediamo di farla passare presto.',
        'A', true, 19, 99
      ],
      [
        'Mio nonno diceva sempre che i confini sulle mappe cambiano, ma il sapore del pane caldo resta uguale ovunque.',
        'Parole sante. Mi lasci dare un\'occhiata ai timbri.',
        'A', true, 19, 99
      ],
      [
        'Sono veterinario: mi hanno chiamato d\'urgenza per una cavalla che deve partorire in una fattoria qui vicino.',
        'Allora facciamo subito, non facciamo aspettare la cavalla!',
        'M', false, 25, 64
      ],
      [
        'Ho trovato una vecchia fisarmonica in soffitta e sto imparando a suonarla. I miei vicini non sono entusiasti!',
        'Ahah, le mie orecchie capiscono i suoi vicini. Vediamo i fogli.',
        'A', true, 19, 99
      ],
      [
        'Vengo per {purpose}: mio fratello mi ha promesso una stanza calda e una zuppa di patate fumante.',
        'Una zuppa calda con questo gelo sembra un sogno. Controllo subito.',
        'A', true, 19, 99
      ],
      [
        'Da ragazza sognavo di fare l\'astronoma, ma in città le luci dei riflettori di frontiera cancellano tutte le stelle.',
        'È vero, di notte si vedono solo i fari delle torrette. Verifico.',
        'F', false, 26, 99
      ],
      [
        'Ho perso il guanto sinistro salendo sul tram a {nation}. Ovviamente era il guanto buono!',
        'Succede sempre con quello buono. Un secondo e controllo.',
        'A', false, 19, 99
      ],
      [
        'Sono falegname: costruisco culle in legno di pino. Almeno qualche buona notizia continua ad arrivare al mondo.',
        'Questo sì che è un bel lavoro. Vediamo il suo passaporto.',
        'M', true, 22, 64
      ],
      [
        'Mio marito russa così forte che in treno tutto lo scompartimento è rimasto sveglio fino al confine.',
        'Almeno così nessuno si è addormentato perdendo la fermata!',
        'F', true, 24, 99
      ],
      [
        'Porto una lettera scritta a mano da mia zia di novant\'anni: non si fida né del telefono né delle poste.',
        'Con i tempi che corrono, forse ha ragione lei. Controllo.',
        'A', false, 19, 99
      ],
      [
        'Lavoro al mercato del pesce: le giuro che ho lavato le mani tre volte prima di toccare il passaporto!',
        'Apprezzo molto la premura, davvero. Vediamo le sue carte.',
        'A', false, 19, 64
      ],
      [
        'Mio figlio sta imparando a leggere e oggi ha letto ad alta voce tutti i cartelli del confine uno per uno.',
        'Spero almeno che quelli sul regolamento li abbia saltati! Controllo.',
        'A', true, 25, 52
      ],
      [
        'Sono sarta di mestiere: se le si scuce il cappotto d\'ordinanza passi in bottega, glielo sistemo gratis.',
        'Grazie mille, con questo freddo serve intero. Vediamo i documenti.',
        'F', true, 22, 99
      ],
      [
        'Ho passato l\'autunno a restaurare un vecchio pianoforte verticale: suona ancora come se fosse nuovo.',
        'Ci vorrebbe un po\' di musica vera da queste parti. Verifico.',
        'A', true, 22, 99
      ],
      [
        'In fila davanti a me c\'era un signore che raccontava barzellette sul Ministero a bassa voce... ho rischiato di ridere!',
        'Meglio non farsi sentire dalle guardie, sa com\'è. Controllo subito.',
        'A', false, 19, 99
      ],
      [
        'Sono postino in pensione: ormai conosco ogni timbro di {nation} solo dall\'odore dell\'inchiostro.',
        'Allora è quasi un collega! Vediamo se questi timbri tornano.',
        'M', true, 54, 99
      ],
      [
        'Vado a ritirare gli occhiali nuovi di mia madre: senza di quelli confonde il sale con lo zucchero!',
        'Un caffè salato di mattina non è il massimo. Controllo subito.',
        'A', true, 19, 58
      ],
      [
        'Ho promesso ai miei bambini di portare loro una piccola statuetta di legno dal mercato di Krasnograd.',
        'Li farà felici. Un attimo per verificare il passaporto.',
        'A', true, 25, 52
      ],
      [
        'Sa qual è la cosa che mi manca di più? Prendere un caffè in piazza senza dover mostrare documenti a nessuno.',
        'Un giorno tornerà anche quello, speriamo. Controllo le sue carte.',
        'A', false, 19, 99
      ],
      [
        'Mio marito mi ha fatto giurare di non dimenticare le medicine per l\'asma di nostro figlio in farmacia.',
        'Allora non la trattengo più del dovuto. Controllo subito.',
        'F', false, 25, 64
      ],
      [
        'Sono cresciuta a due chilometri da questa frontiera, quando qui c\'erano solo campi di grano e nessun muro.',
        'Fa impressione, vero? Mi lasci verificare i dati.',
        'F', false, 24, 99
      ],
      [
        'Lavoro alla tessitura dall\'alba: ho ancora le dita rigide per il freddo della fabbrica.',
        'Un lavoro duro con questo gelo. Controllo subito i documenti.',
        'F', false, 19, 62
      ],
      [
        'Sono ostetrica all\'ospedale distrettuale: stanotte sono nati due gemelli proprio durante il blackout!',
        'Che bella notizia in mezzo a questo inverno. Verifico subito.',
        'F', true, 24, 64
      ],
      [
        'Sono farmacista: porto la lista dei medicinali che mancano da settimane nel nostro quartiere.',
        'Speriamo che arrivino presto i rifornimenti. Controllo le carte.',
        'F', false, 24, 64
      ],
      [
        'Mia suocera mi ha dato la ricetta segreta dello strudel, ma ha insistito che passassi il confine per la farina buona!',
        'Con la suocera non si discute mai! Vediamo il passaporto.',
        'F', true, 24, 64
      ],
      [
        'Mio marito fa i turni di notte in ferrovia: ci incrociamo quasi solo la domenica mattina davanti al caffè.',
        'I turni di notte sono pesanti per tutti. Controllo subito.',
        'F', false, 24, 64
      ]
    ],
    interrogateDefaultValid: 'Ma è tutto perfettamente regolare, ispettore! Controlli meglio.',
    speakerInspector: 'ISP. NOVAK',
    inspectorFullName: 'Jan Novak',
    inspectorBadge: '🪪 ISP. JAN NOVAK • MATRICOLA #04-82',
    boothDropReturn: '↩ RILASCIA PER RESTITUIRE',
    boothDropNeedStamp: '⚠ TIMBRA PRIMA IL PASSAPORTO!',
    speakerCitizen: 'CITTADINO',
    speakerSupervisor: 'SUPERVISORE',
    boothBriefingHint: 'Apri la serranda per ricevere il Briefing Mattutino del Supervisore (il cronometro partirà al termine).',
    inspGreetSupervisor: 'Buongiorno, supervisore. La ascolto.',
    inspApproveSupervisor: [
      'Agli ordini, supervisore. Ecco il suo lasciapassare timbrato.',
      'Ricevuto, supervisore. Tutto registrato, può procedere.',
      'Chiarissimo, supervisore. Buon rientro al Ministero.'
    ],
    supervisorApprovedReplies: [
      'Gloria a Valgravia. Non mi deluda oggi, ispettore.',
      'Bene. Ricordi che il Ministero osserva ogni singolo timbro che appone.',
      'Gloria a Valgravia. Gli errori a questo confine si pagano molto cari... non lo dimentichi.',
      'Ottimo. La mia scrivania è piena di gente pronta a prendere il suo posto. Faccia il suo dovere.',
      'Gloria a Valgravia. Nessuna esitazione oggi, o dovremo rivedere la sua posizione.',
      'Bene così. Tenga gli occhi aperti: la teniamo d\'occhio anche quando non ci vede.'
    ],
    supervisorDeniedReply: 'Come osa respingere il suo supervisore?! Questa insubordinazione finirà dritta nel suo fascicolo!',
    supervisorDetainedReply: 'LE GUARDIE RISPONDONO A ME, ISPETTORE! Pensi davvero di passarla liscia dopo questo?!',
    toastShiftStarted: '⏱ BRIEFING CONCLUSO — TURNO AVVIATO!',
    // Guided Day 1 Tutorial Banner
    tutBadge: 'ADDESTRAMENTO',
    tutSkip: 'SALTA',
    tutStep1: 'PASSO 1/5 — Clicca o trascina in su la SERRANDA (o premi O) per far entrare il Supervisore.',
    tutStep2: 'PASSO 2/5 — Leggi le istruzioni del Supervisore e apri il LIBRO DEL REGOLAMENTO (R) per vedere le regole.',
    tutStep3: 'PASSO 3/5 — Apri TIMBRI (S) e clicca APPROVATO sul passaporto del Supervisore (oppure premi A).',
    tutStep4: 'PASSO 4/5 — Premi RESTITUISCI DOCUMENTI (o Spazio) per consegnare il passaporto e iniziare il turno!',
    tutStep5: 'PASSO 5/5 — Ottimo! Premi AVANTI! per chiamare il primo cittadino. Usa ISPEZIONA (I) per confrontare due dati sospetti!',

    // Cinematic Historical Prologue (shown at start of a New Campaign)
    prologueDossier: 'ARCHIVIO RISERVATO • MINISTERO DELL\'AMMISSIONE',
    prologueSkip: 'SALTA PROLOGO',
    prologuePrev: '◂ INDIETRO',
    prologueNext: 'CONTINUA ▸',
    prologueStart: 'INIZIA IL SERVIZIO — GIORNO 1 ▸',
    prologueSlides: [
      {
        icon: '⚔',
        date: 'OTTOBRE 1982 — LA GUERRA DELLE SEI SETTIMANE',
        title: 'LA NOTTE IN CUI KRASNOGRAD FU SPEZZATA IN DUE',
        body: 'Per sei settimane l\'artiglieria di Ostrava e Valgravia ha martellato le sponde del fiume Drava. Quando l\'armistizio è stato firmato all\'alba del 14 novembre, nessuna delle due nazioni si fidava più dell\'altra. In una sola notte di neve, ruspe e genieri hanno alzato un muro di cemento armato, torrette e filo spinato proprio nel cuore della capitale, dividendo quartieri, fabbriche e famiglie.',
        quote: '«Chi ieri attraversava il ponte in bicicletta per andare al lavoro, stamattina ha trovato una sbarra bianca e rossa e fucili spianati.»'
      },
      {
        icon: '🚧',
        date: '19 NOVEMBRE 1982 — IL DECRETO DEI CONFINI CHIUSI',
        title: 'PERCHÉ ESISTE LO SPORTELLO #4',
        body: 'Con l\'inverno alle porte, le tensioni restano altissime: spie di Koldaria cercano segreti industriali, contrabbandieri di Tarkistan spostano armi sotto i cappotti, epidemie premono da sud e una rete clandestina chiamata "Le Lanterne" aiuta dissidenti e rifugiati a fuggire. Il governo ha chiuso ogni strada, lasciando aperto un unico varco controllato per l\'intero settore orientale: il Posto di Blocco — Sportello #4.',
        quote: '«Un confine senza occhi è una ferita aperta. Da questo sportello passeranno diplomatici, lavoratori, profughi... e nemici dello Stato.»'
      },
      {
        icon: '✉',
        date: '22 NOVEMBRE 1982 — LOTTERIA DEL LAVORO DI STATO',
        title: 'LA TUA LETTERA DI NOMINA — JAN NOVAK',
        body: 'Questa mattina una busta sigillata con l\'aquila di Valgravia è scivolata sotto la tua porta, indirizzata a te: Jan Novak. Il tuo nome è stato estratto alla Lotteria del Lavoro: da domani sei ufficialmente l\'Ispettore di Frontiera dello Sportello #4. Alla tua famiglia — tua moglie Aneta, vostro figlio Lukas e tua madre Berta — è stato assegnato un umile seminterrato di Classe 8 vicino al muro. Lo Stato non concede prestiti: affitto, cibo e carbone dipendono soltanto dai Koroni che guadagnerai ogni giorno.',
        quote: '«Rifiutare l\'incarico equivale a tradimento. Fallire significa vedere la propria famiglia spegnersi nel gelo dell\'inverno.»'
      },
      {
        icon: '📋',
        date: 'IL TUO COMPITO ALLO SPORTELLO #4',
        title: 'DOCUMENTI, TIMBRI E VERITÀ NASCOSTE',
        body: 'Ogni mattina, appena sollevi la serranda d\'acciaio, il tuo Supervisore passerà a comunicarti le nuove disposizioni del Ministero: permessi, embarghi, vaccini, ricercati e controlli fisici. Dovrai esaminare ogni passaporto, confrontare le città nel Libro del Regolamento, pesare i sospetti sulla bilancia, usare lo Scanner X e decidere chi merita il timbro APPROVATO, chi va RESPINTO e chi va ARRESTATO.',
        quote: '«Ogni volta che chiudi un occhio per pietà, rischi una sanzione sul tuo stipendio. Ogni volta che segui ciecamente la legge, potresti spezzare una vita innocente.»'
      },
      {
        icon: '🦅',
        date: '23 NOVEMBRE 1982 — ORE 06:00 • PRIMO TURNO',
        title: 'COSA SI ASPETTA VALGRAVIA DA TE',
        body: 'Il Ministero pretende rigore assoluto, disciplina e zero esitazioni. Ma dietro quel vetro non sfileranno solo numeri di passaporto: incontrerai mogli separate dai mariti, medici con fiale nascoste, giornalisti, guardie disertori, ricattatori e attentatori. Sta solo a te decidere che tipo di ispettore diventerai su questa frontiera — e in ogni regione in cui il servizio ti porterà. Il tuo turno inizia adesso.',
        quote: '«Ordine. Vigilanza. Lealtà. GLORIA A VALGRAVIA.»'
      }
    ],
    inspCallNext: 'Avanti il prossimo! Documenti, prego.',
    inspApproveList: [
      'Tutto in ordine. Ecco il suo passaporto, può andare.',
      'Perfetto, i documenti tornano. Buon viaggio.',
      'Tutto a posto. Può attraversare il confine.'
    ],
    // Conversational back-and-forth exchanges per reason: [inspectorLine1, citizenReply, inspectorClosing]
    denyConv_expired_passport: [
      'Mi spiace, ma non può passare: il suo passaporto è scaduto.',
      'Scaduto?! Ma solo da poco! Non può chiudere un occhio stavolta?',
      'Gli ordini sono chiari. Dovrà rinnovarlo e tornare.'
    ],
    denyConv_invalid_city: [
      'Non posso farla passare. La città scritta qui non esiste in quel Paese.',
      'Come sarebbe?! Me l\'ha stampato l\'ufficio del mio distretto!',
      'Sulle mappe ufficiali non risulta. Deve tornare indietro.'
    ],
    denyConv_fake_nation: [
      'Milo... "Valkistan" non esiste, e questo passaporto l\'hai disegnato a mano.',
      'Dai amico, stavolta era venuto benissimo! Ok ok, torno domani con uno migliore!',
      'Ci conto, Milo. Ma stavolta che sia vero.'
    ],
    denyConv_photo_mismatch: [
      'Senta, la persona in questa foto non è lei. Non può entrare.',
      'Ero molto divers{o} anni fa... è solo la luce sbagliata!',
      'Non ci credo proprio. Faccia spazio al prossimo.'
    ],
    denyConv_sex_mismatch: [
      'C\'è qualcosa che non torna: il sesso sul documento non corrisponde.',
      'Avranno fatto un errore all\'anagrafe! Non è colpa mia!',
      'Senza dati corretti da qui non si passa. Si faccia rifare i documenti.'
    ],
    denyConv_banned_nation: [
      'Mi dispiace, oggi il confine è chiuso per chi arriva dal suo Paese.',
      'Ma io sono solo una persona normale! Cosa c\'entro con la politica?!',
      'Non li scrivo io i decreti. Oggi deve tornare indietro.'
    ],
    denyConv_missing_entry_permit: [
      'Senza il Permesso d\'Ingresso oggi non posso proprio farla entrare.',
      'Ma nessuno mi aveva detto che serviva fino a ieri!',
      'Le regole cambiano ogni mattina. Vada al consolato e riprovi.'
    ],
    denyConv_expired_permit: [
      'Il suo Permesso d\'Ingresso è scaduto, non è più valido.',
      'Ho fatto due giorni di coda, per colpa vostra è scaduto!',
      'Mi spiace davvero, ma così non posso timbrarlo.'
    ],
    denyConv_permit_id_mismatch: [
      'Il numero sul permesso non coincide con quello del passaporto.',
      'Sarà solo una svista di chi ha battuto a macchina! Lasci correre, la prego.',
      'Se lascio correre, la multa la paga la mia famiglia. Non posso.'
    ],
    denyConv_permit_name_mismatch: [
      'Qui ci sono due nomi diversi tra passaporto e permesso. Così non passa.',
      'È solo un vecchio cognome... non faccia tutte queste storie!',
      'I nomi devono combaciare alla lettera. Deve tornare indietro.'
    ],
    denyConv_forged_seal: [
      'Guardi bene questo sigillo ministeriale... è chiaramente falso.',
      'Cosa?! L\'ho pagato caro quel permesso, mi avevano giurato che era vero!',
      'Allora l\'hanno truffat{o}—o sta provando a truffare me. Indietro.'
    ],
    denyConv_missing_id_card: [
      'Oggi serve obbligatoriamente la Carta d\'Identità. Senza non passa.',
      'L\'ho lasciata sul tavolo di casa! Non può fidarsi del passaporto?',
      'Non posso fare eccezioni. Torni quando ce l\'ha con sé.'
    ],
    denyConv_weight_mismatch: [
      'Il peso sulla bilancia non torna per niente con la sua Carta d\'Identità.',
      'Ho solo messo un cappotto pesante per la neve!',
      'Troppa differenza. Oggi non posso farla passare.'
    ],
    denyConv_height_mismatch: [
      'La sua altezza reale non coincide con quella sulla Carta d\'Identità.',
      'Avranno preso male le misure anni fa!',
      'Finché non sistema i documenti, da qui non si entra.'
    ],
    denyConv_missing_vaccine: [
      'Senza Certificato Vaccinale oggi dal suo Paese non può entrare nessuno.',
      'Ma sto benissimo! Guardi, non ho nemmeno la febbre!',
      'È emergenza sanitaria. Senza certificato devo respingerla.'
    ],
    denyConv_wrong_vaccine: [
      'Qui manca il vaccino obbligatorio richiesto oggi dal Ministero.',
      'Ho già fatto due vaccini il mese scorso, non bastano?!',
      'No, serve proprio quello del decreto di oggi. Mi spiace.'
    ],
    denyConv_missing_work_pass: [
      'Viene per lavorare ma non ha il Permesso di Lavoro. Non può entrare.',
      'Il mio capo mi aveva assicurato che bastava il passaporto!',
      'Allora torni dal suo capo e si faccia firmare il permesso.'
    ],
    denyConv_expired_work_pass: [
      'Il suo Permesso di Lavoro è scaduto. Non posso autorizzarla.',
      'Ma domani devo presentarmi in fabbrica, mi licenzieranno!',
      'Non dipende da me. Senza rinnovo non si passa.'
    ],
    denyConv_work_banned_today: [
      'Oggi il Ministero ha sospeso tutti gli ingressi per lavoro.',
      'Come sospesi?! Ho un contratto firmato e una famiglia da sfamare!',
      'Lo so che è assurdo, ma oggi non posso timbrare nessun visto di lavoro.'
    ],
    denyConv_contraband: [
      'So bene che sta nascondendo qualcosa sotto i vestiti. Torni subito indietro.',
      'Non ho niente! ...Va bene, me ne vado, non chiami le guardie!',
      'Sparisca dalla mia vista prima che cambi idea.'
    ],
    denyConv_generic: [
      'Mi dispiace, oggi non posso farla passare.',
      'Ma perché?! Avevo tutto in regola, che burocrazia assurda!',
      'La decisione è presa. Avanti il prossimo.'
    ],
    detainConv_wanted_criminal: [
      'Aspetti un attimo... io la riconosco dal bollettino dei ricercati. Guardie!',
      'Maledizione! Lasciatemi andare, non ho fatto niente!',
      'È finita. Portatel{o} dentro!'
    ],
    detainConv_contraband: [
      'Lo scanner non mente: sta nascondendo merce illegale addosso. Guardie!',
      'Non è roba mia! Qualcuno me l\'avrà infilata nel cappotto!',
      'Lo spiegherà nell\'ufficio interrogatori. Portatel{o} via.'
    ],
    detainConv_forgery: [
      'Questo documento è chiaramente falsificato. Guardie, arrestatel{o} subito!',
      'No, aspetti! Posso spiegare, lasciatemi andare!',
      'Con la falsificazione non si scherza. Dentro!'
    ],
    detainConv_generic: [
      'Ferm{o} lì! Guardie, trattenete questa persona per accertamenti!',
      'Ma che state facendo?! È un errore, sono innocente!',
      'Lo verificheranno di là. Portatel{o} via.'
    ],
    inspAskDoc_missing_entry_permit: 'Manca il Permesso d\'Ingresso obbligatorio. Ce l\'ha con sé?',
    inspAskDoc_missing_id_card: 'Mi serve la sua Carta d\'Identità. Può mostrarmela?',
    inspAskDoc_missing_vaccine: 'Manca il Certificato Vaccinale obbligatorio. Ce l\'ha?',
    inspAskDoc_missing_work_pass: 'Entra per motivo lavoro: dov\'è il suo Permesso di Lavoro?',
    inspAskDocGeneric: 'Manca qualche documento tra quelli che mi ha consegnato?',
    inspConfront_expired_passport: 'Questo passaporto risulta scaduto. Perché cerca di passare?',
    inspConfront_invalid_city: 'Questa città di emissione non esiste per la sua nazione. È un falso?',
    inspConfront_fake_nation: 'Questa nazione non esiste sulle mappe del Ministero!',
    inspConfront_photo_mismatch: 'La foto sul passaporto non corrisponde al suo volto.',
    inspConfront_sex_mismatch: 'Il sesso indicato sul documento non corrisponde.',
    inspConfront_banned_nation: 'La sua nazione è sotto embargo oggi. Non può entrare.',
    inspConfront_wanted_criminal: 'Lei corrisponde a una segnalazione del Ministero! Ferm{o} lì!',
    inspConfront_forged_seal: 'Questo sigillo ministeriale è chiaramente contraffatto.',
    inspConfront_permit_id_mismatch: 'Il numero di passaporto sul permesso non corrisponde.',
    inspConfront_permit_name_mismatch: 'Il nome sul permesso è diverso da quello sul passaporto.',
    inspConfront_contraband: 'Lo scanner rileva materiale nascosto sotto i vestiti. Cos\'ha addosso?',
    inspConfront_weight_mismatch: 'Il suo peso sulla bilancia non corrisponde alla Carta d\'Identità.',
    inspConfront_height_mismatch: 'La sua altezza non coincide con la Carta d\'Identità.',
    inspConfront_wrong_vaccine: 'Manca il vaccino obbligatorio richiesto oggi dal Ministero.',
    inspConfront_expired_permit: 'Questo Permesso d\'Ingresso è scaduto.',
    inspConfront_expired_work_pass: 'Questo Permesso di Lavoro è scaduto.',
    inspConfront_work_banned_today: 'Gli ingressi per motivo lavoro sono sospesi oggi.',
    inspConfrontGeneric: 'C\'è un\'irregolarità nei suoi documenti. Si spieghi.',
    inspPressHarder: [
      'Non mi convince affatto. Mi dica subito la verità!',
      'Non perda tempo con le scuse: cosa nasconde davvero?',
      'Le do un\'ultima possibilità per spiegarsi prima che timbri.',
      'Smetta di girarci intorno. Questa spiegazione non sta in piedi.'
    ],
    citizenPressReplies: [
      'Le ho già detto tutto quello che so, ispettore!',
      'Non ho nient\'altro da aggiungere... faccia quello che deve fare.',
      'Non è colpa mia se gli uffici fanno pasticci! Mi lasci almeno andare!',
      'Senta, sono già abbastanza nervos{o}... controlli pure di nuovo!'
    ],
    inspCheckValid: 'Sta dicendo la verità? Controllo meglio i suoi documenti.',
    replySpecific_expired_passport: 'È scaduto da poco! Gli uffici erano chiusi, non ho potuto rinnovarlo...',
    replySpecific_invalid_city: 'Come non esiste?! Ehm... forse l\'impiegato ha scritto male la città!',
    replySpecific_photo_mismatch: 'Ero molto più giovane in quella foto! ...D\'accordo, forse non sono io.',
    replySpecific_sex_mismatch: 'È sicuramente un errore di stampa dell\'anagrafe, glielo giuro!',
    replySpecific_forged_seal: 'Ho pagato 40 Koroni quel permesso, mi avevano assicurato che il sigillo era vero!',
    replySpecific_banned_nation: 'Che colpa ho io della politica del mio governo?! Lasciatemi passare!',
    replySpecific_permit_id_mismatch: 'Un numero sbagliato?! Avranno battuto male a macchina al consolato!',
    replySpecific_permit_name_mismatch: 'È il mio cognome da... ehm... un vecchio documento. Non faccia storie!',
    replySpecific_wrong_vaccine: 'Sono sanissim{o}, ispettore! Non ho bisogno di quel vaccino!',
    replySpecific_work_banned_today: 'Ma ho un contratto firmato! Come faccio a mantenere la mia famiglia?',
    interrogateExcuses: [
      'Oh... deve essere un errore dell\'ufficio anagrafe!',
      'Ehm... non me n\'ero proprio accort{o}, lo giuro!',
      'Ho cambiato taglio di capelli di recente... forse è per quello?',
      'Aspetti! Posso spiegare... sono solo molto nervos{o}.',
      'D\'accordo, d\'accordo, i documenti non sono in regola... ma mi ascolti!'
    ],
    interrogateBribe: 'Psst... ispettore. Nessuno lo saprà mai. Ecco {amount} Koroni se timbra APPROVATO.',
    interrogateContraband: 'Non ho niente addosso! Sono solo... vestiti pesanti! Non usi lo scanner!',
    interrogateWanted: 'Mi hai riconosciuto?! Maledizione!',
    interrogateMilo: 'Dai, Valkistan è un paese bellissimo! Ok ok, torno domani con un passaporto migliore!',
    reactionApproved: ['Grazie, ispettore!', 'Gloria a Valgravia!', 'Finalmente! Grazie mille.', 'Ottimo lavoro.'],
    reactionDenied: ['Cosa?! Che burocrazia assurda!', 'Ma io avevo bisogno di passare...', 'Tornerò domani!', 'Siete senza cuore...'],
    reactionDetained: ['NO! Lasciatemi andare!', 'È un errore! Non sono io!', 'Maledetto burocrate!'],
    bribeAccepted: 'Saggia scelta, ispettore. Ora timbri APPROVATO.',
    bribeRefused: 'Peccato per lei. Un po\' di soldi extra le avrebbero fatto comodo.',

    // Citations & Outcomes
    citationHeader: 'MINISTERO DELL\'AMMISSIONE — PROTOCOLLO SANZIONE',
    citationWarning: 'AVVERTIMENTO UFFICIALE (NESSUNA MULTA)',
    citationPenalty: 'PENALE DETRATTA: -{fine} KORONI',
    citationWrongApprove: 'Approvato viaggiatore non idoneo: {reason}',
    citationWrongDeny: 'Negato ingresso a viaggiatore perfettamente in regola.',
    citationWrongDetain: 'Arresto ingiustificato: si arrestano solo ricercati, contrabbandieri o documenti falsificati (non semplici scadenze, documenti mancanti o embargo).',
    citationMissedWanted: 'Mancato arresto di un RICERCATO! ({reason})',
    citationMissedContraband: 'Approvato contrabbandiere con merce illegale!',
    outcomeCorrect: 'CORRETTO (+{reward} Kr)',
    outcomeDetainBonus: 'ARRESTO CONFERMATO! (+{reward} Kr)',
    outcomeEndlessUpgrade: 'NUOVA DIRETTIVA DAL MINISTERO! Livello {tier} — Controlla il Regolamento!',

    // End of Day Ledger
    eodTitle: 'FINE TURNO — GIORNO {day}',
    eodSavings: 'Risparmi precedenti',
    eodSalary: 'Stipendio ({count} corretti × {rate} Kr)',
    eodBonuses: 'Premi arresto / Extra',
    eodBribes: 'Entrate "non ufficiali"',
    eodFines: 'Sanzioni Ministero',
    eodSubtotal: 'Totale disponibile',
    eodExpenses: 'SPESE FAMILIARI OBBLIGATORIE / OPZIONALI',
    expRent: 'Affitto Appartamento',
    expFood: 'Cibo per la Famiglia',
    expHeat: 'Riscaldamento',
    expMedicine: 'Medicine (cura famiglia)',
    eodBalance: 'Saldo finale',
    familyTitle: 'STATO DELLA FAMIGLIA',
    famOk: 'BENE',
    famHungry: 'AFFAMATA',
    famCold: 'INFREDDOLITA',
    famSick: 'MALATA',
    famDead: 'PERDUTA',
    famMember1: 'Aneta (Moglie)',
    famMember2: 'Lukas (Figlio)',
    famMember3: 'Berta (Madre)',
    upgradesTitle: 'POTENZIAMENTI SPORTELLO',
    upgQuickTab: 'Indice Rapido Regolamento (mostra badge errori)',
    upgAutoScale: 'Bilancia Digitale (evidenzia peso anomalo)',
    upgFastScan: 'Scanner X Rapido (scansione veloce)',
    upgUvLamp: 'Lampada UV Anti-Falsari (evidenzia sigilli falsi)',
    upgWantedAlert: 'Archivio Ricercati Auto (spia allerta latitanti)',
    upgStampOil: 'Olio Timbri Rapidi (+1 Kr per ogni controllo corretto)',
    upgCoffeeThermos: 'Thermos Caffè Caldo (+20s durata turno)',
    upgSpeakerAmp: 'Altoparlante Potenziato (+5 Kr bonus per arresto)',
    upgArmoredGlass: 'Vetro Blindato Extra (-50% danni/multe da attacchi)',
    homeShopTitle: 'BENI PER LA CASA & FAMIGLIA',
    upgHomeRadio: '📻 Radio a Valvole per Casa (visibile in salotto)',
    upgLukasToy: '🚂 Trenino di Legno per Lukas (gioia & protezione)',
    upgAnnaCoat: '🧥 Cappotto di Lana per Anna (protegge dal freddo)',
    upgHomeTv: '📺 Televisore Bianco & Nero 1982 (visibile in salotto)',
    upgFamilyFeast: '🥧 Cena di Festa & Dolci (sfama tutti stasera!)',
    upgFeastDone: 'PREPARATA ★',
    upgMotorShutter: 'Serranda Elettrica Rapida (apertura istantanea)',
    upgWinterGear: 'Stufa a Carbone & Cappotti (riscaldamento gratis)',
    upgOwned: 'ACQUISTATO',
    aptTitle: 'APPARTAMENTO FAMILIARE',
    aptClassLabel: 'Classe {cls} — {name}',
    aptUpgradeBtn: 'PASSA A CLASSE {cls} ({cost} Kr)',
    aptMaxClass: 'CLASSE MASSIMA RAGGIUNTA ★',
    aptRentNote: 'Affitto giornaliero: {rent} Kr',
    expWarTax: 'Tassa di Guerra del Ministero',
    wallBtn: 'PARETE',
    wallTitle: 'PARETE DELLA CABINA — QUADRI E RICORDI',
    wallDesc: 'Appendi o rimuovi i quadri acquistati e i doni ricevuti dai cittadini che hai aiutato. Puoi anche trascinarli direttamente sulla parete dietro ai cittadini per spostarli dove preferisci! Attenzione: i supervisori del Ministero osservano ciò che appendi.',
    wallEmpty: 'Nessun quadro o ricordo ancora raccolto. Aiuta i cittadini in difficoltà o acquista decorazioni a fine turno!',
    wallHung: 'APPESO',
    wallStored: 'IN CASSETTO',
    wallBtnHang: 'APPENDI',
    wallBtnRemove: 'TOGLI',
    wallShopTitle: 'DECORAZIONI CABINA',
    wallGiftToast: 'DONO RICEVUTO: {item} (visibile in PARETE!)',
    wallSusWarning: '⚠ Sospetto per il Ministero',
    wantedLedAlert: '⚠ ALLERTA ARCHIVIO: RICERCATO!',
    btnNextDay: 'INIZIA GIORNO {day}',
    btnGameOverMenu: 'TORNA AL MENU',
    gameOverTitle: 'SERVIZIO TERMINATO',
    gameOverBankrupt: 'Sei andato in bancarotta e il Ministero ti ha arrestato per debiti.',
    gameOverFamily: 'Tutta la tua famiglia non è sopravvissuta all\'inverno di Valgravia.',
    gameOverCitations: 'Troppe sanzioni disciplinari! Il Ministero ti ha rimosso dall\'incarico.',
    endlessGameOver: 'Hai commesso {max} errori. Il turno infinito si conclude qui!',
    summaryStats: 'Giorni superati: {days} • Viaggiatori esaminati: {processed} • Precisione: {acc}%',
    btnRestart: 'RIGIOCA',

    // Overview & Story
    overviewTitle: 'SORVEGLIANZA AEREA — CORTILE CONFINE #4',
    rbTabStory: 'DOSSIER',
    storyLoyalty: 'Lealtà Ministero',
    storyLantern: 'Fiducia Lanterne',
    storyMercy: 'Umanità',
    storyEmptyLog: 'Nessun evento narrativo registrato finora. Le tue scelte allo sportello verranno annotate qui.',
    newsPaperTitle: 'LA VOCE DI VALGRAVIA',
    btnOpenBooth: 'APRI LO SPORTELLO',
    btnOpenBoothDay: 'APRI LO SPORTELLO — GIORNO {day} ▸',
    newsDayAdvance: 'NUOVO GIORNO DI SERVIZIO • ORE 06:00',
    newsPrice: 'PREZZO: 2 Kr',
    newsBriefsTitle: 'DISPACCI DAL CONFINE',
    newsWeatherNormal: '❄ -6°C • NEVE LEGGERA',
    newsWeatherDawn: '🌫 -11°C • NEBBIA D\'ALBA',
    newsWeatherTank: '⚠ -8°C • ALLERTA MILITARE',
    newsWeatherCrowd: '🏮 -4°C • FOLLA AL VARCO',
    newsCaptionNormal: 'Fig. 1 — La fila del mattino davanti al posto di blocco.',
    newsCaptionDawn: 'Fig. 1 — Le torrette di guardia nella nebbia dell\'alba.',
    newsCaptionTank: 'Fig. 1 — Mezzi blindati schierati lungo la linea di confine.',
    newsCaptionCrowd: 'Fig. 1 — Cittadini e lanterne radunati davanti alla sbarra.',
    newsBriefEmbargo: 'Embargo attivo: {nations}',
    newsBriefVaccine: 'Emergenza sanitaria: vaccino {vaccine}',
    newsBriefWanted: 'Bollettino sicurezza: {count} ricercati segnalati',
    newsBriefNoWork: 'Visti di lavoro sospesi per decreto odierno',
    newsBriefCitizensOnly: 'EMBARGO TOTALE: frontiera aperta solo ai cittadini di Valgravia',
    newsBriefBannedPurpose: 'Ingressi per {purpose} sospesi oggi per decreto',
    newsBriefMaxStay: 'Soggiorno massimo ridotto oggi a {maxStay}',
    newsBriefCalm: 'Traffico regolare previsto nelle prime ore del turno',
    newsBriefSavings: 'Fondo familiare: {credits} Kr',
    endingContinueEndless: 'ASSUMI SERVIZIO — {posting} (GIORNO {day})',
    dossierPostingLabel: 'SEDE ATTUALE',
    endingBackMenu: 'TORNA AL MENU',
    storyFamilyHealed: 'La Dott.ssa Mira ha lasciato antibiotici per la tua famiglia!',
    storyGiftReceived: 'Tomas ti ha consegnato una busta segreta (+{amount} Kr)!',
    docSecretNote: 'NOTA SEGRETA',

    // Body Scanner Printout & Ask Missing Document
    docBodyScan: 'SCANSIONE CORPOREA',
    scanAnatSex: 'ANATOMIA RILEVATA',
    scanItemsLbl: 'OGGETTI TRASPORTATI',
    scanClear: 'NESSUN CONTRABBANDO',
    contra_pistol: 'PISTOLA NASCOSTA (SCHIENA)',
    contra_drugs: 'PACCHI CONTRABBANDO (CORPO)',
    contra_knife: 'COLTELLO AL POLPACCIO',
    contra_explosive: 'CARICA ESPLOSIVA (TORACE)',
    contra_vials: 'FIALE MEDICHE NASCOSTE',
    contra_microfilm: 'CAPSULA MICROFILM (SPALLA)',
    benign_watch: 'Orologio metallico (innocuo)',
    benign_buckle: 'Fibbia cintura (innocua)',
    benign_keys: 'Mazzo di chiavi (innocuo)',
    askDocHanded: 'Oh! Mi scusi ispettore, l\'avevo in tasca! Ecco subito il mio {doc}.',
    askDocNone_missing_entry_permit: 'Permesso d\'Ingresso? Nessuno mi ha detto che serviva... posso passare lo stesso?',
    askDocNone_missing_id_card: 'La Carta d\'Identità? L\'ho dimenticata a casa, le giuro che sono di qui!',
    askDocNone_missing_vaccine: 'Certificato Vaccinale? Non sono malat{o}! Non ho fatto nessun vaccino.',
    askDocNone_missing_work_pass: 'Permesso di Lavoro? Il mio datore ha detto che bastava il passaporto!',
    askDocAllPresent: 'Le ho già consegnato tutti i documenti richiesti, ispettore!',
    askDocNoMorePapers: 'Non ho altri documenti con me, ispettore. Le ho dato tutto quello che avevo.',
    interrogateLockedHint: 'Trova prima un\'incongruenza con ISPEZIONA (o Scanner/Impronte) per interrogare.',
    toastDocHanded: 'CONSEGNATO: {doc}',

    // Security Shutter Lockdown & Citizen Threats
    toastShutterLockdown: '🛡 SERRANDA CHIUSA — SICUREZZA ATTIVA',
    threatDenied: [
      'Mi ricorderò bene la tua faccia, burocrate. Ci rivedremo fuori dallo sportello!',
      'Non sai con chi hai a che fare... te la farò pagare cara!',
      'Stai giocando col fuoco, ispettore. Prima o poi uscirai da quella cabina!',
      'Io e i miei amici sappiamo dove abiti. Rimpiangerai questo timbro!'
    ],
    threatDetained: [
      'MALEDETTO! Chiudi pure quella serranda, non ti salverà per sempre!',
      'Le tue guardie non potranno proteggerti tutta la vita, traditore!',
      'Giuro che ti verrò a cercare appena esco! Hai firmato la tua condanna!',
      'Pensi che quell\'acciaio ti protegga?! La pagherai, ispettore!'
    ],
    threatInterrogate: [
      'Fai troppe domande, ispettore... per la salute della tua famiglia, timbra e basta!',
      'Non osare premere quel pulsante rosso se tieni alla pelle.',
      'Stai attento a come mi parli: un vetro sottile non ferma una pallottola.'
    ],

    // Random Shift Emergency Events
    evtBadge: '⚠ EMERGENZA CONFINE',
    evtAttackTitle: 'ATTACCO ALLO SPORTELLO 4!',
    evtAttackDesc: 'Un attentatore ha lanciato un ordigno verso il vetro! ABBASSA SUBITO LA SERRANDA per salvarti!',
    evtAttackBtnClose: '🛡 ABBASSA SERRANDA ORA!',
    evtAttackSaved: 'IMPATTO SULL\'ACCIAIO! La serranda ti ha salvato (+20 Kr premio prontezza)!',
    evtAttackHit: 'VETRO IN FRANTUMI! Non hai chiuso in tempo: spese mediche e riparazione (-25 Kr)!',

    evtJumperTitle: 'FUGGITIVO SCAVALCA LA RECINZIONE!',
    evtJumperDesc: 'Un uomo armato sta saltando oltre la barriera del cortile approfittando della fila!',
    evtJumperBtnAlarm: '🚨 SUONA ALLARME (+15 Kr)',
    evtJumperBtnIgnore: '🙈 FAI FINTA DI NIENTE',
    evtJumperCaught: 'Le guardie hanno bloccato il fuggitivo! Premio vigilanza (+15 Kr).',
    evtJumperEscapedOk: 'Il fuggitivo è sparito nella neve. Nessuno si è accorto che hai distolto lo sguardo.',
    evtJumperEscapedFine: 'Il supervisore ti ha visto ignorare la fuga! Sanzione disciplinare (-10 Kr).',

    evtRiotTitle: 'TUMULTO E PROTESTA IN FILA!',
    evtRiotDesc: 'La folla inferocita per le attese sta spingendo contro le transenne davanti allo Sportello 4!',
    evtRiotBtnCalm: '📢 CALMA LA FOLLA (-8s)',
    evtRiotBtnGuards: '🛡 CHIAMA RINFORZI (+10 Kr)',
    evtRiotCalmed: 'Sei riuscito a calmare gli animi all\'altoparlante (+1 Umanità, -8 secondi).',
    evtRiotDispersed: 'Le guardie hanno disperso la protesta con la forza (+10 Kr ordine pubblico).',
    evtRiotTimeout: 'La protesta ha bloccato il varco per preziosi secondi (-12s)!',

    evtBlackoutTitle: 'BLACKOUT ELETTRICO IN CABINA!',
    evtBlackoutDesc: 'Uno sbalzo di tensione ha spento le luci dello sportello e mandato in tilt il quadro!',
    evtBlackoutBtnFix: '🔧 RIPRISTINA SUBITO (-5 Kr)',
    evtBlackoutBtnDark: '🕯 LAVORA AL BUIO (GRATIS)',
    evtBlackoutFixed: 'Fusibile sostituito al volo: luci e strumenti tornati a piena potenza (-5 Kr).',
    evtBlackoutDark: 'Lavori al buio per 18 secondi risparmiando Koroni...',

    evtExtortTitle: 'BIGLIETTO DI MINACCIA ANONIMO!',
    evtExtortDesc: 'Una mano incappucciata ha lasciato un biglietto: "Sappiamo dove vive la tua famiglia. Paga 20 Kr o stanotte passeremo a trovarti!"',
    evtExtortBtnReport: '🚨 SEGNALA ALLA SICUREZZA',
    evtExtortBtnPay: '💰 PAGA IL RICATTO (-20 Kr)',
    evtExtortBtnIgnore: '😤 STRAPPA IL BIGLIETTO',
    evtExtortReportGood: 'La Sicurezza ha arrestato il ricattatore vicino a casa tua (+15 Kr premio)!',
    // v56 Features: Fingerprints, Diplomatic Pass, Pinned Wanted, Family Notes, Medals & Save Transfer
    btnFingerprint: 'IMPRONTE',
    btnWantedPin: 'RICERCATI',
    btnMedals: '🏅 MEDAGLIE',
    btnSaveTransfer: '💾 SALVATAGGIO',
    docFingerprint: 'SCHEDA DATTILOSCOPICA',
    fpLivePrint: 'IMPRONTA DAL VIVO',
    fpArchivePrint: 'ARCHIVIO MINISTERO',
    fpMatch: '✓ IMPRONTE COINCIDENTI',
    fpMismatch: '⚠ ANOMALIA IDENTITÀ!',
    fpArchiveOk: 'Identità confermata negli archivi.',
    fpArchiveAlert: 'NON corrisponde all\'identità dichiarata!',
    disc_fp_mismatch: 'Impronte digitali difformi dall\'archivio (impostore!)',
    fpScanningToast: 'Impronte acquisite — controlla la scheda sulla scrivania.',
    docDiplomatic: 'CREDENZIALE DIPLOMATICA',
    diploExemptNote: 'ESENTE DA PERMESSO D\'INGRESSO (SE SIGILLO VALIDO)',
    rbDirectiveDiplomatic: 'DIPLOMATICI: Chi presenta una Credenziale Diplomatica con sigillo valido è esente dal Permesso d\'Ingresso (non dall\'embargo!).',
    wantedPinHint: 'Clicca un ricercato in modalità ISPEZIONA per confrontarlo subito col volto:',
    familyNoteHeader: 'LETTERA DA CASA NOVAK',
    medalsTitle: 'MEDAGLIE DI CARRIERA — JAN NOVAK',
    medalsSubtitle: 'Onorificenze permanenti sbloccate allo sportello ({count}/{total})',
    medalsLocked: 'NON ANCORA SBLOCCATA',
    medalsUnlockedDay: 'Sbloccata al Giorno {day}',
    medalToastPrefix: '🏅 MEDAGLIA SBLOCCATA:',
    saveTitle: 'TRASFERIMENTO SALVATAGGIO',
    saveDesc: 'Trasferisci la tua partita di Jan Novak, record e medaglie tra MacBook, PC, iPad e Tablet Android in un clic.',
    saveExportTitle: 'ESPORTA DA QUESTO DISPOSITIVO',
    saveImportTitle: 'IMPORTA SU QUESTO DISPOSITIVO',
    saveCopyBtn: '📋 COPIA CODICE',
    saveDownloadBtn: '⬇ SCARICA FILE .JSON',
    saveImportBtn: '📥 CARICA CODICE',
    saveImportFileBtn: '📂 APRI FILE .JSON',
    savePlaceholder: 'Incolla qui il codice VLG1:... copiato dall\'altro dispositivo',
    saveCopied: '✓ Codice salvataggio copiato negli appunti!',
    saveDownloaded: '✓ File salvataggio scaricato!',
    saveImportedOk: '✓ Salvataggio importato con successo! Partita e medaglie aggiornate.',
    saveImportedErr: '⚠ Codice o file non valido. Controlla di aver copiato l\'intero testo VLG1:...',
    silentArrive: [
      '(Porge i documenti sotto il vetro senza dire una parola.)',
      '(Consegna il passaporto in silenzio, evitando lo sguardo.)',
      '(Lascia i documenti sul banco senza parlare.)',
      '(Appoggia i fogli allo sportello e attende in silenzio.)'
    ],
    silentApprove: [
      '(Riprende il passaporto con un cenno del capo e prosegue.)',
      '(Ritira i documenti in silenzio e supera la sbarra.)',
      '(Annuisce appena senza parlare e attraversa il varco.)'
    ],
    silentDeny: [
      '(Riprende i documenti a testa bassa senza replicare e torna indietro.)',
      '(Stringe il passaporto in silenzio e si allontana dallo sportello.)'
    ],
    greetMilo_0: 'Ehi amico! Ecco il mio splendido passaporto del grande Valkistan, disegnato a mano stamattina!',
    greetMilo_1: 'Sono tornato, amico! Stavolta ho preso un passaporto VERO! ...Come sarebbe a dire che serve anche il Permesso d\'Ingresso?!',
    greetMilo_2: 'Stavolta ho TUTTI i fogli, amico! Solo che la mia foto era mossa, così ho incollato quella di mio cugino... siamo identici, no?',
    greetMilo_3: 'Amico mio! Ogni singolo timbro è perfetto stavolta! Ehm... non badare alla bilancia, ho mangiato troppi ravioli stamattina!',
    greetMilo_4: 'CE L\'HO FATTA, AMICO!! Passaporto vero, permesso vero, niente pacchi nascosti! Controlla pure: stavolta sono un cittadino modello!',
    interrogateMilo_0: 'Come non esiste il Valkistan?! È il paese più bello del mondo! Ok, torno la settimana prossima con un passaporto vero!',
    interrogateMilo_1: 'Oh no, dimenticato il permesso a casa! Ma dai amico, fammi passare sulla fiducia!',
    interrogateMilo_2: 'Beh sì, mio cugino ha i capelli diversi e gli occhiali... ma in famiglia ci confondono sempre! No?',
    interrogateMilo_3: 'E va bene, sono solo... ehm... spezie rare del Valkistan legate alla pancia! Se chiudi un occhio ti do 15 Koroni!',
    interrogateMilo_4: 'Giuro sul grande Valkistan, amico! Stavolta è tutto autentico al cento per cento!',
    btnNotesPin: 'APPUNTI',
    notesPinSavedToast: '📌 Biglietto conservato in APPUNTI fino all\'evento!',
    notesDueToday: '🔴 OGGI! (G. {day})',
    notesDueTomorrow: '⏳ DOMANI (G. {day})',
    notesDueInDays: '⏳ TRA {rem} GIORNI (G. {day})',
    notesDismissTitle: 'Archivia biglietto',
    greetCitizenHome: [
      'Buongiorno ispettore. Rientro a casa, ecco i miei documenti.',
      'Finalmente di ritorno a Valgravia! Ecco passaporto e carta d\'identità.',
      'Salve. Sono cittadin{o} di Valgravia, rientro dal viaggio.',
      'Ecco tutto, ispettore. Non vedo l\'ora di tornare a casa.'
    ],
    btnMap: '🗺 MAPPA',
    mapTitle: 'ATLANTE DEL CONTINENTE — 1982',
    mapSubtitle: 'Clicca su una nazione sulla mappa per leggerne la storia, le città e lo stato diplomatico.',
    mapCapital: 'CAPITALE',
    mapCheckpoint: 'VALICO DI CONFINE',
    mapHistoryTitle: 'STORIA & GEOPOLITICA',
    mapStatusHere: 'SEDE ATTUALE',
    mapStatusBanned: 'EMBARGO ATTIVO',
    mapStatusVax: 'VACCINO {vax}',
    mapStatusOpen: 'CONFINE APERTO',
    mapStatusFake: 'NON RICONOSCIUTA',

    // v67 Dramatic Random Border Events (Terrorist Attack, Fallen Security, Citizen Revolt)
    evtShutdownBanner: '⚠ SPORTELLO CHIUSO PER EMERGENZA — FINE TURNO IMMEDIATA',
    evtTerrorTitle: 'ATTENTATO TERRORISTICO AL VARCO!',
    evtTerrorDesc: 'Un attentatore con esplosivo sta correndo verso lo Sportello #4! Abbassa la serranda o manda le guardie!',
    evtTerrorBtnShutter: '🛡 ABBASSA SERRANDA (+25 Kr • CHIUDE GIORNATA)',
    evtTerrorBtnGuards: '🚨 MANDA LE GUARDIE (+15 Kr)',
    evtTerrorSavedShutdown: 'ESPLOSIONE SULLA SERRANDA! Ti sei salvato (+25 Kr), ma il Ministero chiude lo Sportello per il resto della giornata!',
    evtTerrorGuardDiedShutdown: 'ESPLOSIONE AL VARCO! Una guardia di sicurezza è caduta fermando l\'attentatore (+15 Kr). Sportello chiuso per lutto!',
    evtTerrorHitShutdown: 'ATTENTATO RIUSCITO! Vetro distrutto e guardia ferita (-25 Kr). Sportello chiuso d\'emergenza per oggi!',

    evtAmbushTitle: 'AGGUATO ARMATO ALLA SICUREZZA!',
    evtAmbushDesc: 'Colpi di pistola dalla fila! Una guardia al cancello è caduta a terra gravemente ferita!',
    evtAmbushBtnMedic: '🩹 CHIAMA SOCCORSI (-10s, +15 Kr)',
    evtAmbushBtnLock: '🛡 SIGILLA SPORTELLO (CHIUDE GIORNATA)',
    evtAmbushSaved: 'L\'ambulanza ha raggiunto il varco in tempo! La guardia è salva (+15 Kr, +2 Umanità).',
    evtAmbushDiedShutdown: 'La guardia di sicurezza non ce l\'ha fatta... Il Ministero chiude immediatamente lo Sportello per sicurezza.',
    evtAmbushTimeout: 'Troppo tardi: la guardia è morta in servizio. Indagine disciplinare (-15 Kr).',

    evtRevoltTitle: 'RIBELLIONE E ASSALTO DEI CITTADINI!',
    evtRevoltDesc: 'La folla esasperata ha sfondato le transenne e sta assediando lo Sportello #4!',
    evtRevoltBtnTalk: '📢 TRATTA ALL\'ALTOPARLANTE (-10s, +2 Umanità)',
    evtRevoltBtnForce: '🚨 CARICA SICUREZZA (+15 Kr, +2 Lealtà)',
    evtRevoltBtnClose: '🚪 CHIUDI SPORTELLO PER OGGI',
    evtRevoltTalked: 'Hai calmato i manifestanti senza spargimento di sangue (+2 Umanità, -10s).',
    evtRevoltForced: 'Le guardie hanno respinto la rivolta con la forza (+15 Kr, +2 Lealtà).',
    evtRevoltClosed: 'Hai abbassato la serranda evitando lo scontro. Turno chiuso in anticipo senza sanzioni!',
    evtExtortReportBad: 'Le pattuglie sono arrivate tardi: serratura di casa forzata, riparazione (-15 Kr).',
    evtExtortPaid: 'Hai pagato 20 Kr: i ricattatori spariscono e la tua famiglia dorme tranquilla.',
    evtExtortBluff: 'Era solo un bluff! Nessuno si è fatto vivo.',
    evtExtortRetaliate: 'Non era un bluff! Hanno sfondato la finestra di casa tua (-25 Kr riparazione)!'
  },

  en: {
    // Branding & Title
    gameTitle: 'VALGRAVIA',
    gameSubtitle: 'CHECKPOINT // INFINITE BORDER',
    motto: 'GLORY TO VALGRAVIA',
    ministryName: 'MINISTRY OF ADMISSION',
    // Menu
    modeCampaignTitle: 'SHIFT & SURVIVAL (INFINITE)',
    modeCampaignDesc: 'Timed daily shifts. Pay rent, food, and heat to keep your family alive. Ministry rules escalate forever.',
    modeEndlessTitle: 'ENDLESS QUEUE (NO TIMER)',
    modeEndlessDesc: 'Uninterrupted infinite stream of travelers with no clock. Rules evolve every 8 entrants. How far can you go?',
    btnContinue: 'CONTINUE SHIFT (DAY {day})',
    btnNewCampaign: 'NEW SURVIVAL CAMPAIGN',
    btnStartEndless: 'START ENDLESS QUEUE',
    bestCampaign: 'Survival Best: Day {days} ({processed} processed)',
    bestEndless: 'Endless Best: {score} pts (Max Streak: {streak})',
    noRecord: 'No record yet',
    controlsHintPC: 'PC: Drag papers with mouse • [Space] Next • [I] Inspect • [R] Rulebook • [S] Stamps • [A]/[D] Approve/Deny',
    controlsHintTouch: 'iPad / Tablet: Drag documents with finger or stylus • Tap "Arrange" to tidy desk • Tap Inspect then 2 fields to compare.',

    // Top HUD
    dayLabel: 'DAY',
    tierLabel: 'TIER',
    creditsLabel: 'KORONI',
    processedLabel: 'PROCESSED',
    streakLabel: 'STREAK',
    citationsLabel: 'CITATIONS',
    langToggle: 'IT',
    crtToggle: 'CRT',
    muteToggle: 'AUDIO',
    pauseBtn: 'PAUSE',
    pauseTitle: 'SHIFT PAUSED',
    pauseDesc: 'The checkpoint clock is halted. Travelers are waiting outside in the snow.',
    btnResume: 'RESUME SHIFT',
    menuBtn: 'MENU',

    // Booth
    boothTitle: 'BOOTH 4 — EAST BORDER',
    queueCount: 'IN QUEUE: ∞',
    btnNext: 'NEXT!',
    btnInterrogate: 'INTERROGATE',
    btnAskDoc: 'ASK PAPER',
    btnScan: 'X-RAY SCAN',
    btnDetain: 'DETAIN!',
    btnAcceptBribe: 'ACCEPT BRIBE (+{amount} Kr)',
    btnRefuseBribe: 'REFUSE BRIBE',
    boothEmpty: 'Press NEXT to call the next traveler to the booth.',
    scaleHeight: 'HGT',
    scaleWeight: 'WGT',
    scannerClean: 'SCANNER: NO CONTRABAND DETECTED',
    scannerFound: 'SCANNER ALERT: CONTRABAND DETECTED!',
    scannerScanning: 'BODY SCAN IN PROGRESS...',
    waitingForNext: 'Booth open — press NEXT!',
    shutterOpenLabel: '▲ OPEN SHUTTER',
    shutterCloseLabel: '▼ CLOSE SHUTTER',
    shutterClosedHint: 'Open the booth shutter first (click or drag upward)!',
    boothClosedText: 'Shutter closed — click or drag upward to open the booth.',

    // Desk & Controls
    deskTitle: 'INSPECTION DESK',
    btnInspect: 'INSPECT',
    btnInspectActive: 'INSPECTING',
    btnRulebook: 'RULEBOOK',
    btnStamps: 'STAMPS',
    btnArrange: 'ARRANGE',
    btnReturn: 'RETURN PAPERS',
    stampApprove: 'APPROVED',
    stampDeny: 'DENIED',
    stampHint: 'Drag either rubber stamp onto the PASSPORT to stamp it, or tap a stamp and click the passport.',
    stampDirectApprove: 'QUICK STAMP ✓',
    stampDirectDeny: 'QUICK STAMP ✕',
    stampMinistryTop: '★ VALGRAVIA • M.O.A. ★',
    stampBoothFoot: 'BOOTH #4',
    idCardRepublic: 'REPUBLIC OF VALGRAVIA',
    idCardMinistry: 'FORM CI-82 • CIVIL REGISTRY',
    idCardPersonal: 'PERSONAL IDENTITY BOOKLET',
    idCardSignature: 'HOLDER SIGNATURE',
    idCardTownStamp: 'REGISTRY • 1982',
    inspectPrompt1: 'INSPECT MODE: Select the FIRST item to compare (document field, photo, scale, date, rulebook).',
    inspectPrompt2: 'Selected: {first}. Now select the SECOND item.',
    inspectMatch: 'DATA MATCHES — No discrepancy found.',
    inspectMismatch: 'DISCREPANCY DETECTED! ({detail}) — You may INTERROGATE or DENY.',
    inspectUnrelated: 'Those two items cannot be compared directly.',
    inspectSame: 'Select two different items.',
    needStampFirst: 'You must stamp the passport (APPROVED or DENIED) or DETAIN the entrant first!',

    // Documents
    docPassport: 'PASSPORT',
    docEntryPermit: 'ENTRY PERMIT',
    docIdCard: 'IDENTITY CARD',
    docVaccine: 'VACCINATION CERT.',
    docWorkPass: 'WORK PASS',
    docFakePassport: 'PASSPORT (HAND-DRAWN?)',
    lblName: 'NAME',
    lblDob: 'DOB',
    lblSex: 'SEX',
    lblIssuingCity: 'ISSUING CITY',
    lblExpiry: 'EXPIRES',
    lblPassportNo: 'PASSPORT NO.',
    lblNation: 'NATION',
    lblPurpose: 'PURPOSE',
    lblDuration: 'DURATION',
    lblEnterBy: 'ENTER BY',
    lblSeal: 'OFFICIAL SEAL',
    lblDistrict: 'DISTRICT',
    lblHeight: 'HEIGHT',
    lblWeight: 'WEIGHT',
    lblVaccines: 'VACCINES',
    lblEmployer: 'EMPLOYER',
    lblField: 'FIELD',
    lblValidUntil: 'VALID UNTIL',
    sealOfficial: 'AUTHENTIC SEAL',
    sealForged: 'SUSPICIOUS SEAL',
    dateToday: 'TODAY\'S DATE',
    boothApplicant: 'TRAVELER FACE',
    boothScale: 'BOOTH SCALE',

    // Purposes
    purpose_TRANSIT: 'TRANSIT',
    purpose_VISIT: 'VISIT',
    purpose_WORK: 'WORK',
    purpose_IMMIGRATE: 'IMMIGRATE',
    purpose_DIPLOMATIC: 'DIPLOMATIC',

    // Rulebook
    rbTitle: 'OFFICIAL RULEBOOK — MINISTRY OF ADMISSION',
    rbTabDirectives: 'TODAY\'S RULES',
    rbTabNations: 'NATIONS & CITIES',
    rbTabWanted: 'WANTED',
    rbTabGuide: 'QUICK GUIDE',
    rbClose: 'CLOSE',
    rbValidCities: 'Valid issuing cities',
    rbNoWanted: 'No wanted fugitives posted for this shift.',
    rbWantedInstruction: 'If the traveler matches a wanted fugitive, press DETAIN (+{bonus} Kr bonus).',
    rbDirectivePassport: 'All entrants must have a valid PASSPORT (not expired, photo/sex match, valid issuing city).',
    rbDirectiveEntryPermit: 'FOREIGNERS (non-Valgravia citizens) require an ENTRY PERMIT with matching name, passport number, and valid seal.',
    rbDirectiveBanned: 'EMBARGO ACTIVE: Deny entry to all citizens of: {nations}.',
    rbDirectiveWanted: 'SECURITY ALERT: Check the WANTED bulletin. Detain fugitives!',
    rbDirectiveIdCard: 'IDENTITY CARD required for {who}. Compare weight & height with the Booth Scale! Large excess weight suggests contraband — run X-RAY SCAN.',
    rbWhoCitizens: 'Valgravia citizens',
    rbWhoEveryone: 'ALL entrants',
    rbDirectiveVaccine: 'HEALTH ALERT: Travelers from {nations} must carry a VACCINATION CERT. listing {vaccine}.',
    rbDirectiveWorkPass: 'Travelers entering for WORK must present a valid WORK PASS.',
    rbDirectiveNoWork: 'HIRING FREEZE TODAY: Deny entry to anyone entering for WORK.',
    rbDirectiveCitizensOnly: 'TOTAL FOREIGN EMBARGO: Only VALGRAVIA citizens (and valid diplomats) permitted today. Deny all other foreigners!',
    rbDirectiveBannedPurpose: 'PURPOSE RESTRICTION: Deny all entries today for purpose: {purpose}.',
    rbDirectiveMaxStay: 'STAY LIMITATION: Maximum allowed duration on Entry Permits today: {maxStay}. Deny longer stays!',
    rbDirectiveStrictSeals: 'FORGERY ALERT: Inspect official seals on Permits & Certificates for authentic Ministry stamps.',
    rbGuideText: [
      '1. Press NEXT to call the next traveler to the booth.',
      '2. Drag documents across the desk and check them against TODAY\'S DATE, TRAVELER FACE, and BOOTH SCALE.',
      '3. Toggle INSPECT to tap any 2 items and highlight discrepancies (e.g. Photo + Face, Expiry + Date, City + Rulebook, Weight + Scale).',
      '4. Once you spot a discrepancy, you can INTERROGATE (they may explain, offer a bribe, or confess) or run the X-RAY SCAN for contraband.',
      '5. Open STAMPS to stamp APPROVED or DENIED (for expired/missing papers or embargoes). For FORGERIES & identity fraud (wrong photo/sex, fake city/nation, forged seal, altered IDs/weight, contraband) you may either DENY or DETAIN (with bonus!). For WANTED fugitives, DETAIN is mandatory.'
    ],

    // Discrepancy reasons
    disc_expired_passport: 'Passport is expired',
    disc_invalid_city: 'Invalid issuing city for this nation',
    disc_fake_nation: 'Non-existent nation / Fake passport',
    disc_photo_mismatch: 'Passport photo does not match traveler',
    disc_sex_mismatch: 'Passport sex does not match traveler',
    disc_missing_entry_permit: 'Missing required Entry Permit',
    disc_expired_permit: 'Entry Permit is expired',
    disc_permit_id_mismatch: 'Passport number mismatch on Entry Permit',
    disc_permit_name_mismatch: 'Name mismatch on Entry Permit',
    disc_forged_seal: 'Forged official seal',
    disc_banned_nation: 'Citizen of an embargoed nation',
    disc_wanted_criminal: 'WANTED fugitive!',
    disc_missing_id_card: 'Missing required Identity Card',
    disc_weight_mismatch: 'Actual weight differs from ID (possible contraband!)',
    disc_height_mismatch: 'Actual height differs from ID',
    disc_contraband: 'Contraband confirmed by X-Ray Scanner!',
    disc_missing_vaccine: 'Missing required Vaccination Certificate',
    disc_wrong_vaccine: 'Required vaccine missing or invalid',
    disc_missing_work_pass: 'Missing required Work Pass',
    disc_expired_work_pass: 'Work Pass is expired',
    disc_work_banned_today: 'Work entries are suspended today',
    disc_citizens_only: 'Total embargo: Valgravia citizens only today',
    disc_purpose_banned: 'Travel purpose prohibited by today\'s directives',
    disc_stay_exceeded: 'Stay duration exceeds today\'s maximum limit',
    disc_purpose_mismatch: 'Stated purpose does not match Entry Permit',

    // Traveler dialogue
    greetNormal: [
      'Good morning inspector. Here are my papers.',
      'Hello. I need to cross the border.',
      'Here are my documents. Everything is in order.',
      'Glory to Valgravia. May I pass?',
      'I waited hours in line... here is my passport.',
      'I am coming for {purpose}. Here you go.'
    ],
    greetPlea: [
      'Please inspector... my sister is sick across the border. Let me through.',
      'I know there is an issue, but I cannot go back. I beg you.',
      'Look the other way just this once, please...'
    ],
    greetMilo: [
      'Hey friend! It is Milo! Here is my very real passport from Valkistan! Very official, yes?',
      'Hello again inspector! I drew the emblem myself this time, nice right? Let me in!'
    ],
    // Spontaneous citizen life stories: [citizenLine, inspectorAutoReply, gender ('M'|'F'|'A'), isWarm, minAge, maxAge]
    lifeStories: [
      [
        'I finally landed a job at the foundry after months out of work. I really hope my papers are all right.',
        'Let\'s hope so. Give me a moment to check your documents.',
        'M', false, 19, 60
      ],
      [
        'I\'m visiting my daughter—she had a baby last week and I haven\'t even met my granddaughter yet!',
        'Congratulations! Let\'s see if everything is in order.',
        'A', true, 42, 99
      ],
      [
        'I rode an unheated train all night from {nation}... I can barely feel my fingers anymore.',
        'This winter shows no mercy. I\'ll be as quick as I can.',
        'A', false, 19, 99
      ],
      [
        'Before the war I used to bike across this bridge in ten minutes. Now it takes hours in the snow...',
        'Times have changed for all of us. Hold on while I verify.',
        'A', false, 19, 99
      ],
      [
        'I only brought my violin—playing a small concert tonight if the blizzard doesn\'t cancel it.',
        'At least the concert hall will be warm. Checking your papers now.',
        'A', true, 19, 99
      ],
      [
        'My mother packed two jars of plum jam for my brother. She swears you can\'t find any over here.',
        'With rationing, jam is practically gold. Let\'s see your passport.',
        'A', false, 19, 55
      ],
      [
        'University starts Monday morning! I was so nervous I checked my passport five times last night.',
        'Smart habit. Good luck with your studies.',
        'A', true, 19, 28
      ],
      [
        'I grew up two miles from this border when it was just wheat fields and no wall at all.',
        'Hard to picture now, isn\'t it? Let me check your details.',
        'M', false, 24, 99
      ],
      [
        'I teach primary school—half my students showed up without gloves this winter. Breaks your heart.',
        'It\'s a brutal winter for families. Checking your papers right away.',
        'A', false, 22, 64
      ],
      [
        'My sister gets married tomorrow! If I miss the train tonight my aunt will never forgive me.',
        'Better not upset your aunt. Let\'s verify everything quickly.',
        'A', true, 19, 52
      ],
      [
        'I just want a fresh start in a quiet town, far away from air-raid sirens every night.',
        'I can understand that. Just a moment for standard checks.',
        'A', false, 19, 99
      ],
      [
        'I\'ve been a baker for thirty years—woke up at three to pull the loaves before getting in line.',
        'I can almost smell fresh bread from here. Won\'t keep you long.',
        'M', true, 45, 99
      ],
      [
        'Left my old dog with a neighbor in {nation}: if I\'m not back by Sunday he\'ll chew up the sofa.',
        'Haha, let\'s not keep him waiting then. Handing me everything?',
        'A', true, 19, 99
      ],
      [
        'My father repaired mechanical watches in Krasnograd. Coming back to reopen his old workshop.',
        'A fine old craft. Let me check the registry for a second.',
        'A', false, 22, 99
      ],
      [
        'Haven\'t seen my brother in four years—nothing but censored postcards between us until today.',
        'Four years is a long time. Let\'s see if we can get you through.',
        'A', false, 19, 99
      ],
      [
        'I\'m a night-shift nurse. As soon as I clear this crossing I\'ve got a twelve-hour ward ahead.',
        'Thank you for the work you do. Checking your stamps right now.',
        'F', false, 21, 62
      ],
      [
        'Saved up for two years for this {purpose} trip. Just praying the clerk didn\'t make a typo.',
        'We\'ll check carefully, don\'t worry.',
        'A', false, 19, 99
      ],
      [
        'Freezing morning... though a stranger in line shared his thermos of hot tea with everyone around us.',
        'Glad there are still kind folks out there. Let\'s review your papers.',
        'A', true, 19, 99
      ],
      [
        'My wife made me swear not to forget our son\'s asthma medicine at the pharmacy across the border.',
        'Then I won\'t hold you up longer than necessary. Checking now.',
        'M', false, 25, 64
      ],
      [
        'Twenty years as a train driver, and this is the first winter even the rail switches froze solid!',
        'This cold cuts right to the bone. Let\'s see your passport.',
        'M', false, 38, 64
      ],
      [
        'I came from {nation} just to rescue my grandmother\'s old photo albums before they tear the house down.',
        'Memories are worth more than anything. Give me a second to verify.',
        'A', false, 19, 99
      ],
      [
        'My son just won an engineering scholarship! Never seen my husband look so proud in my life.',
        'Wonderful news, congratulations. Checking your documents now.',
        'F', true, 38, 64
      ],
      [
        'Stayed up all night stitching my niece\'s wedding dress. I still have sewing pins in my pockets!',
        'Hope those pins don\'t set off the scanner! Let\'s see your papers.',
        'F', true, 32, 99
      ],
      [
        'I\'m a typesetter—used to print real newspapers before censorship. Now it\'s just Ministry forms...',
        'We certainly see plenty of Ministry forms here. Let me check.',
        'M', false, 24, 64
      ],
      [
        'It hasn\'t stopped snowing in {nation} since Tuesday. The roofs creak like old wooden ships.',
        'Same story here all week. Let\'s make sure everything matches.',
        'A', false, 19, 99
      ],
      [
        'Brought a hand-carved chess set to challenge my childhood friend after ten years apart.',
        'Hope he still remembers his openings! Checking your papers.',
        'A', true, 24, 99
      ],
      [
        'Just sold my old bicycle to afford the bus ticket all the way to this crossing.',
        'Let\'s hope the trip is worth every Korona. Checking right away.',
        'A', false, 19, 99
      ],
      [
        'I work at the library—yesterday we found a 1938 love letter tucked inside an old world atlas.',
        'Makes you wonder if they ever reunited. Let\'s review your papers.',
        'A', true, 21, 64
      ],
      [
        'My cousin opened a tiny cobbler shop near the station. Heading over to help him the first month.',
        'In snow like this, everyone needs new boots—you\'ll stay busy!',
        'A', false, 19, 60
      ],
      [
        'My little daughter asked why there\'s a huge striped barrier across the road. I didn\'t know what to say.',
        'Honestly, some days I don\'t know either. Checking your details.',
        'A', false, 24, 52
      ],
      [
        'I\'m an electrician—spent all week repairing harbor streetlights in pitch darkness.',
        'Glad someone keeps the lights burning. Let\'s check your documents.',
        'M', false, 22, 64
      ],
      [
        'Stood three hours in line with cracked boots... tonight I\'m putting them on the radiator and not moving.',
        'Hang in there one more minute, I\'ll be quick.',
        'A', false, 19, 99
      ],
      [
        'Carrying sunflower seeds for my uncle\'s garden—he swears they\'ll bloom even next to the border wall.',
        'A bit of yellow wouldn\'t hurt around here. Let\'s take a look.',
        'A', false, 19, 99
      ],
      [
        'I cook on a river ferry. Once the river freezes over, I have to look for {purpose} work ashore.',
        'With this frost the river won\'t thaw anytime soon. Checking now.',
        'M', false, 22, 64
      ],
      [
        'Today is my birthday! Would\'ve preferred a warm tavern over a freezing border line.',
        'Happy birthday anyway! Let\'s see if we can get you through fast.',
        'A', true, 19, 99
      ],
      [
        'My grandfather always said map borders shift, but fresh warm bread tastes the same everywhere.',
        'Wise words. Let me check your stamps.',
        'A', true, 19, 99
      ],
      [
        'I\'m a vet—got an urgent call for a mare about to foal at a farm just past the checkpoint.',
        'Let\'s not keep the mare waiting then! Checking right away.',
        'M', false, 25, 64
      ],
      [
        'Found an old accordion in the attic and started practicing. My neighbors are less thrilled than I am!',
        'Haha, my ears sympathize with your neighbors. Papers, please.',
        'A', true, 19, 99
      ],
      [
        'Traveling for {purpose}—my brother promised me a warm room and steaming potato soup.',
        'Hot soup in this weather sounds like heaven. Checking right now.',
        'A', true, 19, 99
      ],
      [
        'As a girl I dreamed of becoming an astronomer, but border searchlights wash out every star in the sky.',
        'True—at night all you see are watchtower beams. Let me verify.',
        'F', false, 26, 99
      ],
      [
        'Dropped my left glove boarding the tram in {nation}. Naturally it had to be my good pair!',
        'It\'s always the good pair. One moment while I check.',
        'A', false, 19, 99
      ],
      [
        'I\'m a carpenter—I build pine baby cribs. Nice to know good news still arrives in this world.',
        'That\'s a fine trade indeed. Let\'s see your passport.',
        'M', true, 22, 64
      ],
      [
        'My husband snores so loudly the entire train compartment stayed awake all the way to the border.',
        'At least nobody overslept and missed the stop!',
        'F', true, 24, 99
      ],
      [
        'Carrying a handwritten letter from my ninety-year-old aunt—she trusts neither telephones nor the post.',
        'With the way things are, she might be the smartest of us. Checking.',
        'A', false, 19, 99
      ],
      [
        'I work at the fish market—I swear I washed my hands three times before touching my passport!',
        'Much appreciated, truly. Let\'s take a look at your documents.',
        'A', false, 19, 64
      ],
      [
        'My boy is learning to read and sounded out every single checkpoint warning sign in the queue.',
        'Hope he skipped the fine print in my rulebook! Checking now.',
        'A', true, 25, 52
      ],
      [
        'I\'m a seamstress by trade—if your uniform coat ever rips, drop by my shop and I\'ll mend it free.',
        'Thank you, I definitely need it in one piece this winter. Checking.',
        'F', true, 22, 99
      ],
      [
        'Spent the whole autumn restoring an old upright piano—rings out like brand new again.',
        'Could use some real music around here. Let me verify your papers.',
        'A', true, 22, 99
      ],
      [
        'A fellow ahead of me in line was whispering Ministry jokes... I nearly burst out laughing!',
        'Better keep it down near the guards, you know how it is. Checking.',
        'A', false, 19, 99
      ],
      [
        'Retired postman here—I can recognize every {nation} ink stamp by smell alone.',
        'Practically a colleague then! Let\'s see if these stamps check out.',
        'M', true, 54, 99
      ],
      [
        'Picking up my mother\'s new eyeglasses—without them she keeps mistaking salt for sugar!',
        'Salty morning coffee is rough. Let\'s check your documents quickly.',
        'A', true, 19, 58
      ],
      [
        'Promised my kids a carved wooden figurine from the Krasnograd market if I make it back in time.',
        'That\'ll make their day. Give me a moment with your passport.',
        'A', true, 25, 52
      ],
      [
        'Know what I miss most? Drinking coffee in a town square without showing papers to anybody.',
        'Hopefully those days return someday. Let\'s check your documents.',
        'A', false, 19, 99
      ],
      [
        'My husband made me swear not to forget our son\'s asthma medicine at the pharmacy across the border.',
        'Then I won\'t hold you up longer than necessary. Checking now.',
        'F', false, 25, 64
      ],
      [
        'I grew up two miles from this border when it was just wheat fields and no wall at all.',
        'Hard to picture now, isn\'t it? Let me check your details.',
        'F', false, 24, 99
      ],
      [
        'I\'ve worked at the weaving mill since dawn—my fingers are still stiff from the cold factory floor.',
        'Tough work in this frost. Checking your papers right away.',
        'F', false, 19, 62
      ],
      [
        'I\'m a midwife at the district hospital—twins were born last night right in the middle of the blackout!',
        'Good news in a harsh winter. Let me check your stamps.',
        'F', true, 24, 64
      ],
      [
        'I\'m a pharmacist—carrying the list of medicines our neighborhood has been out of for weeks.',
        'Hopefully the next supply train gets through. Checking now.',
        'F', false, 24, 64
      ],
      [
        'My mother-in-law gave me her secret strudel recipe, then insisted I cross the border for the good flour!',
        'Never argue with a mother-in-law! Let\'s see your passport.',
        'F', true, 24, 64
      ],
      [
        'My husband works the night shifts on the railway—we barely see each other except Sunday mornings.',
        'Night shifts take a toll on everyone. Checking your papers now.',
        'F', false, 24, 64
      ]
    ],
    interrogateDefaultValid: 'Everything is completely in order, inspector! Look closer.',
    speakerInspector: 'INSP. NOVAK',
    inspectorFullName: 'Jan Novak',
    inspectorBadge: '🪪 INSP. JAN NOVAK • BADGE #04-82',
    boothDropReturn: '↩ DROP TO RETURN PAPERS',
    boothDropNeedStamp: '⚠ STAMP PASSPORT FIRST!',
    speakerCitizen: 'TRAVELER',
    speakerSupervisor: 'SUPERVISOR',
    boothBriefingHint: 'Open the shutter to receive the Supervisor\'s Morning Briefing (shift clock starts afterward).',
    inspGreetSupervisor: 'Good morning, supervisor. Go ahead.',
    inspApproveSupervisor: [
      'Understood, supervisor. Here is your stamped service pass.',
      'Copy that, supervisor. Everything is logged, you may proceed.',
      'Crystal clear, supervisor. Safe return to the Ministry.'
    ],
    supervisorApprovedReplies: [
      'Glory to Valgravia. Do not disappoint me today, inspector.',
      'Good. Remember: the Ministry watches every single stamp you make.',
      'Glory to Valgravia. Mistakes at this border carry a heavy price... never forget it.',
      'Very well. My desk is stacked with applicants eager to take your job. Do your duty.',
      'Glory to Valgravia. Zero hesitation today, or we will reconsider your posting.',
      'Good. Stay sharp—we are watching even when you think we are not.'
    ],
    supervisorDeniedReply: 'How dare you deny your own supervisor?! This insubordination goes straight into your dossier!',
    supervisorDetainedReply: 'THE GUARDS ANSWER TO ME, INSPECTOR! Do you seriously think you will walk away from this?!',
    toastShiftStarted: '⏱ BRIEFING COMPLETE — SHIFT STARTED!',
    // Guided Day 1 Tutorial Banner
    tutBadge: 'TRAINING',
    tutSkip: 'SKIP',
    tutStep1: 'STEP 1/5 — Click or drag the SHUTTER up (or press O) to let the Supervisor in.',
    tutStep2: 'STEP 2/5 — Read the Supervisor\'s briefing, then open the RULEBOOK (R) to view today\'s rules.',
    tutStep3: 'STEP 3/5 — Open STAMPS (S) and stamp APPROVED on the Supervisor\'s passport (or press A).',
    tutStep4: 'STEP 4/5 — Click RETURN DOCUMENTS (or Space) to hand back the pass and start your shift!',
    tutStep5: 'STEP 5/5 — Great job! Click NEXT! to call the first citizen. Tip: use INSPECT (I) to compare any two suspicious fields!',

    // Cinematic Historical Prologue (shown at start of a New Campaign)
    prologueDossier: 'CLASSIFIED BRIEFING • MINISTRY OF ADMISSION',
    prologueSkip: 'SKIP PROLOGUE',
    prologuePrev: '◂ BACK',
    prologueNext: 'CONTINUE ▸',
    prologueStart: 'BEGIN DUTY — DAY 1 ▸',
    prologueSlides: [
      {
        icon: '⚔',
        date: 'OCTOBER 1982 — THE SIX-WEEK WAR',
        title: 'THE NIGHT KRASNOGRAD WAS TORN IN TWO',
        body: 'For six brutal weeks, artillery from Ostrava and Valgravia shelled the frozen banks of the Drava River. When the armistice was signed at dawn on November 14, neither nation trusted peace to hold. In a single snow-swept night, bulldozers and army engineers raised a concrete wall, guard towers, and barbed wire straight through the capital—slicing neighborhoods, factories, and families clean in half.',
        quote: '«Those who biked across the bridge to work yesterday woke this morning to a red-and-white barrier and rifles aimed at their chests.»'
      },
      {
        icon: '🚧',
        date: 'NOVEMBER 19, 1982 — THE CLOSED BORDER DECREE',
        title: 'WHY BOOTH #4 EXISTS',
        body: 'As winter tightens its grip, threats close in from every side: Koldarian spies hunt state secrets, Tarkistani smugglers strap weapons under wool coats, outbreaks spread from the south, and an underground network called "The Lanterns" ferries dissidents past the wire. The regime sealed every road, leaving a single fortified crossing open for the entire eastern sector: Border Checkpoint — Booth #4.',
        quote: '«An unguarded border is an open wound. Through this window will pass diplomats, laborers, refugees... and enemies of the State.»'
      },
      {
        icon: '✉',
        date: 'NOVEMBER 22, 1982 — STATE LABOR LOTTERY',
        title: 'YOUR APPOINTMENT LETTER — JAN NOVAK',
        body: 'This morning an envelope stamped with the Valgravian eagle slid beneath your door, addressed to you: Jan Novak. Your name was drawn in the State Labor Lottery: starting tomorrow, you are the Border Inspector of Booth #4. Your family—your wife Aneta, your young son Lukas, and your elderly mother Berta—has been moved into a cramped Class-8 basement near the wall. The State offers no charity: rent, food, and coal depend solely on the Koroni you earn each shift.',
        quote: '«Refusal is treason. Failure means watching your family freeze through the Valgravian winter.»'
      },
      {
        icon: '📋',
        date: 'YOUR DUTY AT BOOTH #4',
        title: 'PAPERS, STAMPS & HIDDEN TRUTHS',
        body: 'Every morning, the moment you raise the steel shutter, your Supervisor will step up to brief you on new Ministry directives: permits, embargoes, vaccines, wanted bulletins, and physical checks. Inspect every passport, cross-check cities in your Rulebook, weigh suspects on the scale, run the X-Ray Scanner, and decide who earns APPROVED, who gets DENIED, and who gets DETAINED.',
        quote: '«Every act of mercy risks a fine against your family\'s bread. Every blind stamp of obedience may shatter an innocent life.»'
      },
      {
        icon: '🦅',
        date: 'NOVEMBER 23, 1982 — 06:00 • FIRST SHIFT',
        title: 'WHAT VALGRAVIA EXPECTS OF YOU',
        body: 'The Ministry demands absolute rigor, discipline, and zero hesitation. Yet behind that glass stand real human lives: separated wives, doctors smuggling medicine, journalists, defecting guards, extortionists, and bombers. Only you will decide what kind of inspector you become at this border—and across every frontier your career may take you. Your shift begins now.',
        quote: '«Order. Vigilance. Loyalty. GLORY TO VALGRAVIA.»'
      }
    ],
    inspCallNext: 'Next in line! Papers, please.',
    inspApproveList: [
      'Everything looks good. Here is your passport, go ahead.',
      'All in order. Safe travels.',
      'You are cleared to cross. Welcome to Valgravia.'
    ],
    denyConv_expired_passport: [
      'I am sorry, you cannot cross—your passport is expired.',
      'Expired?! Only recently! Can\'t you look the other way just once?',
      'Orders are orders. Renew it and come back.'
    ],
    denyConv_invalid_city: [
      'I can\'t let you through. That issuing city doesn\'t exist in your country.',
      'What do you mean?! My local registry office issued it!',
      'It is not on any official map. You have to turn back.'
    ],
    denyConv_fake_nation: [
      'Milo... "Valkistan" isn\'t real, and you drew this passport by hand.',
      'Come on friend, it looked so official this time! Okay, I come back tomorrow!',
      'See you tomorrow, Milo. Bring a real one next time.'
    ],
    denyConv_photo_mismatch: [
      'Look, the person in this photo isn\'t you. I can\'t let you in.',
      'I looked very different years ago... it\'s just bad lighting!',
      'I don\'t buy it. Step aside, please.'
    ],
    denyConv_sex_mismatch: [
      'Something is off here—the sex listed on your papers doesn\'t match.',
      'The registry office must have misprinted it! It\'s not my fault!',
      'I cannot approve mismatched papers. Get it corrected first.'
    ],
    denyConv_banned_nation: [
      'I\'m sorry, the border is closed today for citizens from your country.',
      'I\'m just an ordinary person! What do I have to do with politics?!',
      'I don\'t write the decrees. You must turn back today.'
    ],
    denyConv_missing_entry_permit: [
      'Without an Entry Permit I simply cannot let you cross today.',
      'Nobody told me I needed one until I got here!',
      'Rules change every morning. Visit the consulate and try again.'
    ],
    denyConv_expired_permit: [
      'Your Entry Permit has expired—it is no longer valid.',
      'I waited two days in your line, that\'s why it expired!',
      'I truly am sorry, but I cannot stamp an expired permit.'
    ],
    denyConv_permit_id_mismatch: [
      'The passport number on your permit doesn\'t match your passport.',
      'Just a clerk\'s typo! Can\'t you let a single digit slide?',
      'If I let it slide, my family pays the fine. I can\'t.'
    ],
    denyConv_permit_name_mismatch: [
      'You have two different names on your passport and permit. I can\'t clear you.',
      'That\'s just an old family name—don\'t make a scene!',
      'Names must match letter for letter. You have to go back.'
    ],
    denyConv_forged_seal: [
      'Take a close look at this Ministry seal—it is clearly forged.',
      'What?! I paid good Koroni for that permit, they swore it was real!',
      'Then you were conned—or you\'re trying to con me. Step back.'
    ],
    denyConv_missing_id_card: [
      'An Identity Card is mandatory today. Without it, you can\'t pass.',
      'I left it on my kitchen table! Isn\'t my passport enough?',
      'No exceptions today. Come back when you have it.'
    ],
    denyConv_weight_mismatch: [
      'Your weight on the scale is way off from your Identity Card.',
      'I\'m just wearing a heavy winter coat for the snow!',
      'Too big a difference. I can\'t clear you today.'
    ],
    denyConv_height_mismatch: [
      'Your actual height doesn\'t match what is printed on your ID Card.',
      'They must have measured me wrong years ago!',
      'Get your ID updated before trying to cross again.'
    ],
    denyConv_missing_vaccine: [
      'Nobody from your region can cross today without a Vaccination Certificate.',
      'Look at me, I\'m completely healthy! Not even a cough!',
      'Health alert rules are strict. Without it I have to turn you away.'
    ],
    denyConv_wrong_vaccine: [
      'You are missing the specific vaccine mandated by the Ministry today.',
      'I already got two shots last month, isn\'t that enough?!',
      'Not under today\'s decree. I\'m sorry.'
    ],
    denyConv_missing_work_pass: [
      'You\'re coming here to work, yet you have no Work Pass. I can\'t let you in.',
      'My boss promised me a passport was all I needed!',
      'Go back to your boss and have them sign the pass.'
    ],
    denyConv_expired_work_pass: [
      'Your Work Pass has expired. I cannot approve your entry.',
      'I have to report to the factory tomorrow—they\'ll fire me!',
      'It\'s out of my hands. No renewal, no crossing.'
    ],
    denyConv_work_banned_today: [
      'The Ministry froze all work entries for today.',
      'Frozen?! I have a signed contract and a family to feed!',
      'I know how harsh it is, but I can\'t stamp any work visas today.'
    ],
    denyConv_contraband: [
      'I know you\'re hiding something under those clothes. Turn around right now.',
      'I have nothing! ...Alright, I\'m leaving, don\'t call the guards!',
      'Get out of my sight before I change my mind.'
    ],
    denyConv_generic: [
      'I\'m sorry, I cannot let you cross today.',
      'Why?! My papers were completely fine—ridiculous bureaucracy!',
      'Decision is final. Next in line.'
    ],
    detainConv_wanted_criminal: [
      'Hold on... I recognize you from the wanted bulletin. Guards!',
      'Damn it! Get your hands off me, I didn\'t do anything!',
      'It\'s over. Take them away!'
    ],
    detainConv_contraband: [
      'The scanner doesn\'t lie—you\'re smuggling illegal goods. Guards!',
      'That isn\'t mine! Somebody must have slipped it into my coat!',
      'Tell it to the interrogation room. Lock them up.'
    ],
    detainConv_forgery: [
      'These documents are blatantly forged. Guards, detain them now!',
      'Wait, please! I can explain—let me go!',
      'Forgery isn\'t a warning offense. Take them in!'
    ],
    detainConv_generic: [
      'Stay right there! Guards, hold this person for questioning!',
      'What are you doing?! This is a mistake, I\'m innocent!',
      'They\'ll sort it out inside. Take them away.'
    ],
    inspAskDoc_missing_entry_permit: 'You are missing a required Entry Permit. Do you have it?',
    inspAskDoc_missing_id_card: 'I need your Identity Card. Can you show it to me?',
    inspAskDoc_missing_vaccine: 'You are missing the required Vaccination Certificate. Do you have it?',
    inspAskDoc_missing_work_pass: 'You are entering for work: where is your Work Pass?',
    inspAskDocGeneric: 'Are you missing any required documents in your pockets?',
    inspConfront_expired_passport: 'This passport is expired. Why are you trying to cross?',
    inspConfront_invalid_city: 'This issuing city is invalid for your nation. Is this forged?',
    inspConfront_fake_nation: 'This country does not exist on any Ministry map!',
    inspConfront_photo_mismatch: 'The passport photo does not match your face.',
    inspConfront_sex_mismatch: 'The sex listed on your document does not match.',
    inspConfront_banned_nation: 'Your nation is under embargo today. Entry is prohibited.',
    inspConfront_wanted_criminal: 'You match a Ministry wanted fugitive! Stay right there!',
    inspConfront_forged_seal: 'This Ministry seal is clearly forged.',
    inspConfront_permit_id_mismatch: 'The passport number on your Entry Permit does not match.',
    inspConfront_permit_name_mismatch: 'The name on your permit differs from your passport.',
    inspConfront_contraband: 'The scanner shows concealed items under your clothes. Explain!',
    inspConfront_weight_mismatch: 'Your weight on the scale does not match your Identity Card.',
    inspConfront_height_mismatch: 'Your height does not match your Identity Card.',
    inspConfront_wrong_vaccine: 'You are missing today\'s mandatory vaccine.',
    inspConfront_expired_permit: 'This Entry Permit is expired.',
    inspConfront_expired_work_pass: 'This Work Pass is expired.',
    inspConfront_work_banned_today: 'Work entries are suspended today by Ministry decree.',
    inspConfrontGeneric: 'There is a discrepancy in your papers. Explain yourself.',
    inspPressHarder: [
      'I don\'t buy that for a second. Tell me the truth right now!',
      'Drop the excuses—what are you really hiding?',
      'Last chance to explain yourself before I stamp your papers.',
      'Stop stalling. That story doesn\'t hold up.'
    ],
    citizenPressReplies: [
      'I already told you everything I know, inspector!',
      'I have nothing else to add... do whatever you have to do.',
      'It\'s not my fault the clerks messed up! At least let me go!',
      'Look, I\'m nervous enough already... check again if you want!'
    ],
    inspCheckValid: 'Are you telling the truth? Let me verify your documents.',
    replySpecific_expired_passport: 'It only expired recently! The offices were closed, I couldn\'t renew it...',
    replySpecific_invalid_city: 'What do you mean invalid?! Uh... maybe the clerk misspelled it!',
    replySpecific_photo_mismatch: 'I looked very different back then! ...Fine, maybe it isn\'t mine.',
    replySpecific_sex_mismatch: 'Must be a registry typo, I swear!',
    replySpecific_forged_seal: 'I paid 40 Koroni for that permit—they promised the seal was authentic!',
    replySpecific_banned_nation: 'Why blame me for my government\'s politics?! Let me through!',
    replySpecific_permit_id_mismatch: 'A wrong digit?! The consulate must have mistyped it!',
    replySpecific_permit_name_mismatch: 'That\'s an old family name... please don\'t make a fuss!',
    replySpecific_wrong_vaccine: 'I am completely healthy, inspector! I don\'t need that vaccine!',
    replySpecific_work_banned_today: 'I have a signed contract! How will I feed my family?',
    interrogateExcuses: [
      'Oh... must be a clerk\'s typo at the registry!',
      'Uh... I genuinely did not notice that, I swear!',
      'I got a new haircut recently... maybe that is why?',
      'Wait! I can explain... I am just very nervous.',
      'Alright, alright, the papers aren\'t right... but hear me out!'
    ],
    interrogateBribe: 'Psst... inspector. Nobody will ever know. Here is {amount} Koroni if you stamp APPROVED.',
    interrogateContraband: 'I have nothing on me! Just... heavy winter clothes! Don\'t scan me!',
    interrogateWanted: 'You recognized me?! Damn it!',
    interrogateMilo: 'Come on, Valkistan is a great country! Okay okay, I come back tomorrow with better passport!',
    reactionApproved: ['Thank you, inspector!', 'Glory to Valgravia!', 'Finally! Much appreciated.', 'Good work.'],
    reactionDenied: ['What?! Ridiculous bureaucracy!', 'But I needed to get through...', 'I will be back tomorrow!', 'Heartless...'],
    reactionDetained: ['NO! Let me go!', 'This is a mistake! That\'s not me!', 'Cursed bureaucrat!'],
    bribeAccepted: 'Wise choice, inspector. Now stamp APPROVED.',
    bribeRefused: 'Your loss. Extra Koroni would have helped your family.',

    // Citations & Outcomes
    citationHeader: 'MINISTRY OF ADMISSION — PROTOCOL CITATION',
    citationWarning: 'OFFICIAL WARNING (NO PENALTY)',
    citationPenalty: 'PENALTY DEDUCTED: -{fine} KORONI',
    citationWrongApprove: 'Approved invalid entrant: {reason}',
    citationWrongDeny: 'Denied entry to a fully valid traveler.',
    citationWrongDetain: 'Unlawful detention: only detain wanted fugitives, smugglers, or forged/fraudulent papers (not simple expirations, missing papers, or embargoes).',
    citationMissedWanted: 'Failed to detain a WANTED fugitive! ({reason})',
    citationMissedContraband: 'Allowed a smuggler carrying contraband!',
    outcomeCorrect: 'CORRECT (+{reward} Kr)',
    outcomeDetainBonus: 'DETENTION CONFIRMED! (+{reward} Kr)',
    outcomeEndlessUpgrade: 'NEW MINISTRY DIRECTIVE! Tier {tier} — Check the Rulebook!',

    // End of Day Ledger
    eodTitle: 'END OF SHIFT — DAY {day}',
    eodSavings: 'Previous savings',
    eodSalary: 'Salary ({count} correct × {rate} Kr)',
    eodBonuses: 'Detention bonuses / Extra',
    eodBribes: '"Unofficial" income',
    eodFines: 'Ministry penalties',
    eodSubtotal: 'Total available',
    eodExpenses: 'FAMILY EXPENSES (REQUIRED / OPTIONAL)',
    expRent: 'Apartment Rent',
    expFood: 'Family Food',
    expHeat: 'Heating',
    expMedicine: 'Medicine (heals sick family)',
    eodBalance: 'Ending balance',
    familyTitle: 'FAMILY STATUS',
    famOk: 'WELL',
    famHungry: 'HUNGRY',
    famCold: 'COLD',
    famSick: 'SICK',
    famDead: 'LOST',
    famMember1: 'Aneta (Wife)',
    famMember2: 'Lukas (Son)',
    famMember3: 'Berta (Mother)',
    upgradesTitle: 'BOOTH UPGRADES',
    upgQuickTab: 'Quick-Tab Rulebook (highlights active rules)',
    upgAutoScale: 'Digital Scale (flags weight anomalies)',
    upgFastScan: 'Rapid X-Ray Scanner (fast body scan)',
    upgUvLamp: 'UV Forgery Lamp (reveals fake seals)',
    upgWantedAlert: 'Auto Wanted Registry (alerts on fugitives)',
    upgStampOil: 'Precision Stamp Oil (+1 Kr per correct inspection)',
    upgCoffeeThermos: 'Hot Coffee Thermos (+20s shift duration)',
    upgSpeakerAmp: 'Amplified Megaphone (+5 Kr extra detain bonus)',
    upgArmoredGlass: 'Reinforced Armored Glass (-50% attack damage/fines)',
    homeShopTitle: 'HOME COMFORTS & FAMILY GIFTS',
    upgHomeRadio: '📻 Tube Radio for Home (appears in living room)',
    upgLukasToy: '🚂 Wooden Train for Lukas (joy & health boost)',
    upgAnnaCoat: '🧥 Wool Winter Coat for Anna (shields from cold)',
    upgHomeTv: '📺 1982 Black & White TV (appears in living room)',
    upgFamilyFeast: '🥧 Family Feast & Pie (feeds everyone tonight!)',
    upgFeastDone: 'SERVED ★',
    upgMotorShutter: 'Electric Rapid Shutter (instant open/close)',
    upgWinterGear: 'Coal Stove & Winter Coats (free heating forever)',
    upgOwned: 'OWNED',
    aptTitle: 'FAMILY APARTMENT',
    aptClassLabel: 'Class {cls} — {name}',
    aptUpgradeBtn: 'UPGRADE TO CLASS {cls} ({cost} Kr)',
    aptMaxClass: 'HIGHEST CLASS REACHED ★',
    aptRentNote: 'Daily rent: {rent} Kr',
    expWarTax: 'Ministry War Tax',
    wallBtn: 'WALL',
    wallTitle: 'BOOTH WALL — PAINTINGS & KEEPSAKES',
    wallDesc: 'Hang or stow paintings you bought and tokens gifted by travelers you helped. You can also drag them directly on the booth wall behind travelers to place them wherever you like! Beware: Ministry inspectors notice what hangs on your wall.',
    wallEmpty: 'No paintings or keepsakes yet. Help desperate travelers or buy booth art at end of shift!',
    wallHung: 'HUNG',
    wallStored: 'STOWED',
    wallBtnHang: 'HANG',
    wallBtnRemove: 'STOW',
    wallShopTitle: 'BOOTH ART & PLAQUES',
    wallGiftToast: 'KEEPSAKE GIFTED: {item} (check WALL!)',
    wallSusWarning: '⚠ Suspicious to Ministry',
    wantedLedAlert: '⚠ REGISTRY ALERT: WANTED!',
    btnNextDay: 'START DAY {day}',
    btnGameOverMenu: 'BACK TO MENU',
    gameOverTitle: 'SERVICE TERMINATED',
    gameOverBankrupt: 'You fell into debt and the Ministry arrested you for insolvency.',
    gameOverFamily: 'Your entire family perished in the Valgravian winter.',
    gameOverCitations: 'Too many disciplinary citations! The Ministry relieved you of duty.',
    endlessGameOver: 'You reached {max} citations. Your endless shift has ended!',
    summaryStats: 'Days survived: {days} • Travelers processed: {processed} • Accuracy: {acc}%',
    btnRestart: 'PLAY AGAIN',

    // Overview & Story
    overviewTitle: 'OVERHEAD CAM — BORDER COURTYARD #4',
    rbTabStory: 'DOSSIER',
    storyLoyalty: 'Ministry Loyalty',
    storyLantern: 'Lantern Trust',
    storyMercy: 'Humanity',
    storyEmptyLog: 'No narrative milestones recorded yet. Your moral choices at the booth will be logged here.',
    newsPaperTitle: 'THE VALGRAVIA HERALD',
    btnOpenBooth: 'OPEN BOOTH',
    btnOpenBoothDay: 'OPEN BOOTH — DAY {day} ▸',
    newsDayAdvance: 'NEW DUTY SHIFT • 06:00 HOURS',
    newsPrice: 'PRICE: 2 Kr',
    newsBriefsTitle: 'BORDER DISPATCHES',
    newsWeatherNormal: '❄ -6°C • LIGHT SNOW',
    newsWeatherDawn: '🌫 -11°C • DAWN FOG',
    newsWeatherTank: '⚠ -8°C • MILITARY ALERT',
    newsWeatherCrowd: '🏮 -4°C • CROWDS AT GATE',
    newsCaptionNormal: 'Fig. 1 — Morning queue gathering outside the checkpoint.',
    newsCaptionDawn: 'Fig. 1 — Watchtowers silhouetted in the freezing dawn fog.',
    newsCaptionTank: 'Fig. 1 — Armored units stationed along the border perimeter.',
    newsCaptionCrowd: 'Fig. 1 — Citizens and lanterns gathering before the barrier.',
    newsBriefEmbargo: 'Active embargo: {nations}',
    newsBriefVaccine: 'Health alert: {vaccine} vaccine required',
    newsBriefWanted: 'Security bulletin: {count} wanted fugitives',
    newsBriefNoWork: 'Work entries suspended by today\'s decree',
    newsBriefCitizensOnly: 'TOTAL EMBARGO: border open to Valgravia citizens only',
    newsBriefBannedPurpose: '{purpose} entries suspended today by decree',
    newsBriefMaxStay: 'Maximum stay capped today at {maxStay}',
    newsBriefCalm: 'Routine border traffic expected for opening hours',
    newsBriefSavings: 'Family savings: {credits} Kr',
    endingContinueEndless: 'ASSUME DUTY — {posting} (DAY {day})',
    dossierPostingLabel: 'CURRENT POSTING',
    endingBackMenu: 'BACK TO MENU',
    storyFamilyHealed: 'Dr. Mira slipped antibiotics for your family!',
    storyGiftReceived: 'Tomas handed you a grateful envelope (+{amount} Kr)!',
    docSecretNote: 'SECRET NOTE',

    // Body Scanner Printout & Ask Missing Document
    docBodyScan: 'BODY SCAN PRINTOUT',
    scanAnatSex: 'ANATOMICAL SEX',
    scanItemsLbl: 'CARRIED ITEMS',
    scanClear: 'NO CONTRABAND',
    contra_pistol: 'CONCEALED PISTOL (BACK)',
    contra_drugs: 'CONTRABAND PACKETS (BODY)',
    contra_knife: 'BLADE STRAPPED TO CALF',
    contra_explosive: 'EXPLOSIVE CHARGE (CHEST)',
    contra_vials: 'UNDECLARED MEDICAL VIALS',
    contra_microfilm: 'SPY MICROFILM (SHOULDER)',
    benign_watch: 'Metal wristwatch (harmless)',
    benign_buckle: 'Metal belt buckle (harmless)',
    benign_keys: 'Set of keys (harmless)',
    askDocHanded: 'Oh! Sorry inspector, I had it in my coat pocket! Here is my {doc}.',
    askDocNone_missing_entry_permit: 'Entry Permit? Nobody told me I needed one... can\'t I pass anyway?',
    askDocNone_missing_id_card: 'Identity Card? I left it at home, I swear I live here!',
    askDocNone_missing_vaccine: 'Vaccination Certificate? I\'m not sick! I don\'t have one.',
    askDocNone_missing_work_pass: 'Work Pass? My employer told me a passport was enough!',
    askDocAllPresent: 'I already gave you every required document, inspector!',
    askDocNoMorePapers: 'I don\'t have any other papers on me, inspector. I handed you everything I have.',
    interrogateLockedHint: 'Spot a discrepancy with INSPECT (or Scanner/Fingerprints) first to interrogate.',
    toastDocHanded: 'HANDED OVER: {doc}',

    // Security Shutter Lockdown & Citizen Threats
    toastShutterLockdown: '🛡 SHUTTER LOCKED — SAFETY ENGAGED',
    threatDenied: [
      'I will remember your face, bureaucrat. We will meet outside that booth!',
      'You have no idea who you\'re messing with... you\'ll regret this!',
      'You\'re playing with fire, inspector. You have to leave that booth eventually!',
      'My friends know where your family lives. You\'ll pay for that stamp!'
    ],
    threatDetained: [
      'CURSE YOU! Drop that steel shutter all you want—it won\'t save you forever!',
      'Your guards can\'t watch your back forever, traitor!',
      'I swear I\'ll come looking for you! You just signed your own warrant!',
      'Think that shutter keeps you safe?! You\'ll pay for this, inspector!'
    ],
    threatInterrogate: [
      'Too many questions, inspector... for your family\'s sake, just stamp it!',
      'Don\'t you dare touch that red button if you value your skin.',
      'Watch your tone: thin glass doesn\'t stop a bullet.'
    ],

    // Random Shift Emergency Events
    evtBadge: '⚠ BORDER EMERGENCY',
    evtAttackTitle: 'ATTACK ON BOOTH 4!',
    evtAttackDesc: 'An attacker threw an explosive at your window! DROP THE SHUTTER IMMEDIATELY for cover!',
    evtAttackBtnClose: '🛡 DROP SHUTTER NOW!',
    evtAttackSaved: 'DIRECT HIT ON STEEL! The shutter saved your life (+20 Kr alertness bonus)!',
    evtAttackHit: 'SHATTERED GLASS! You didn\'t close in time: medical & repair costs (-25 Kr)!',

    evtJumperTitle: 'FUGITIVE SCALING THE FENCE!',
    evtJumperDesc: 'An armed runner is vaulting over the courtyard fence while the queue distracts guards!',
    evtJumperBtnAlarm: '🚨 SOUND ALARM (+15 Kr)',
    evtJumperBtnIgnore: '🙈 LOOK AWAY',
    evtJumperCaught: 'Guards intercepted the runner! Vigilance bonus (+15 Kr).',
    evtJumperEscapedOk: 'The runner vanished into the snow. Nobody noticed you looked away.',
    evtJumperEscapedFine: 'Your supervisor saw you ignore the breach! Disciplinary fine (-10 Kr).',

    evtRiotTitle: 'QUEUE RIOT & PROTEST!',
    evtRiotDesc: 'An angry crowd exhausted by the cold is pushing against the barricades outside Booth 4!',
    evtRiotBtnCalm: '📢 CALM CROWD (-8s)',
    evtRiotBtnGuards: '🛡 CALL GUARDS (+10 Kr)',
    evtRiotCalmed: 'You talked the crowd down over the PA (+1 Humanity, -8 seconds).',
    evtRiotDispersed: 'Guards forcefully cleared the barricade (+10 Kr public order bonus).',
    evtRiotTimeout: 'The protest stalled the checkpoint for precious seconds (-12s)!',

    evtBlackoutTitle: 'BOOTH POWER BLACKOUT!',
    evtBlackoutDesc: 'A power surge knocked out the booth lights and tripped the circuit breaker!',
    evtBlackoutBtnFix: '🔧 REPLACE FUSE (-5 Kr)',
    evtBlackoutBtnDark: '🕯 WORK IN THE DARK (FREE)',
    evtBlackoutFixed: 'Fuse replaced immediately: full lighting restored (-5 Kr).',
    evtBlackoutDark: 'Working in dim emergency darkness for 18 seconds to save Koroni...',

    evtExtortTitle: 'ANONYMOUS THREAT NOTE!',
    evtExtortDesc: 'A hooded figure slipped a note under the glass: "We know where your family lives. Pay 20 Kr or we visit tonight!"',
    evtExtortBtnReport: '🚨 REPORT TO SECURITY',
    evtExtortBtnPay: '💰 PAY EXTORTION (-20 Kr)',
    evtExtortBtnIgnore: '😤 TEAR UP NOTE',
    evtExtortReportGood: 'Security caught the extortionist near your home (+15 Kr courage bonus)!',
    evtExtortReportBad: 'Patrols arrived late: your home lock was forced, repair cost (-15 Kr).',
    evtExtortPaid: 'You paid 20 Kr: the extortionists back off and your family stays safe.',
    evtExtortBluff: 'It was just a bluff! Nobody showed up.',
    evtExtortRetaliate: 'Not a bluff! They smashed your apartment window (-25 Kr repair)!',
    // v56 Features: Fingerprints, Diplomatic Pass, Pinned Wanted, Family Notes, Medals & Save Transfer
    btnFingerprint: 'FINGERPRINTS',
    btnWantedPin: 'WANTED',
    btnMedals: '🏅 MEDALS',
    btnSaveTransfer: '💾 SAVE TRANSFER',
    docFingerprint: 'FINGERPRINT CARD',
    fpLivePrint: 'LIVE INK PRINT',
    fpArchivePrint: 'MINISTRY ARCHIVE',
    fpMatch: '✓ PRINTS MATCH',
    fpMismatch: '⚠ IDENTITY MISMATCH!',
    fpArchiveOk: 'Identity verified in state archive.',
    fpArchiveAlert: 'Does NOT match declared identity!',
    disc_fp_mismatch: 'Fingerprints do not match state archive (imposter!)',
    fpScanningToast: 'Fingerprints inked — inspect the card on your desk.',
    docDiplomatic: 'DIPLOMATIC CREDENTIAL',
    diploExemptNote: 'EXEMPT FROM ENTRY PERMIT (IF SEAL IS VALID)',
    rbDirectiveDiplomatic: 'DIPLOMATS: Travelers carrying a Diplomatic Credential with a valid seal are exempt from Entry Permits (embargoes still apply!).',
    wantedPinHint: 'Click a fugitive in INSPECT mode to compare directly against the traveler\'s face:',
    familyNoteHeader: 'EVENING NOTE FROM THE NOVAKS',
    medalsTitle: 'CAREER MEDALS — JAN NOVAK',
    medalsSubtitle: 'Permanent commendations unlocked across your shifts ({count}/{total})',
    medalsLocked: 'LOCKED',
    medalsUnlockedDay: 'Unlocked on Day {day}',
    medalToastPrefix: '🏅 MEDAL UNLOCKED:',
    saveTitle: 'SAVE TRANSFER (CROSS-DEVICE)',
    saveDesc: 'Carry Jan Novak\'s campaign, records, and career medals seamlessly between MacBook, PC, iPad, and Android Tablet.',
    saveExportTitle: 'EXPORT FROM THIS DEVICE',
    saveImportTitle: 'IMPORT ONTO THIS DEVICE',
    saveCopyBtn: '📋 COPY CODE',
    saveDownloadBtn: '⬇ DOWNLOAD .JSON',
    saveImportBtn: '📥 IMPORT CODE',
    saveImportFileBtn: '📂 LOAD .JSON FILE',
    savePlaceholder: 'Paste the VLG1:... code copied from your other device here',
    saveCopied: '✓ Save code copied to clipboard!',
    saveDownloaded: '✓ Save file downloaded!',
    saveImportedOk: '✓ Save imported successfully! Campaign and medals restored.',
    saveImportedErr: '⚠ Invalid save code or file. Make sure you copied the full VLG1:... text.',
    silentArrive: [
      '(Slides the papers under the glass without saying a word.)',
      '(Hands over the passport in silence, avoiding eye contact.)',
      '(Places the documents on the counter without speaking.)',
      '(Waits quietly as the papers slide onto the desk.)'
    ],
    silentApprove: [
      '(Takes the passport back with a silent nod and moves on.)',
      '(Collects the papers in silence and walks past the barrier.)',
      '(Nods briefly without a word and crosses the gate.)'
    ],
    silentDeny: [
      '(Takes the papers back quietly with eyes down and turns away.)',
      '(Grips the passport in silence and steps back from the booth.)'
    ],
    greetMilo_0: 'Hey friend! Here is my glorious passport from Great Valkistan—hand-drawn this very morning!',
    greetMilo_1: 'I\'m back, friend! Got a REAL passport this time! ...Wait, you mean I needed an Entry Permit too?!',
    greetMilo_2: 'Got EVERY single paper this time, buddy! My photo was blurry so I glued in my cousin\'s—we look identical, right?',
    greetMilo_3: 'My friend! Every stamp is spotless today! Uh... ignore the scale, I just had way too many dumplings for breakfast!',
    greetMilo_4: 'I FINALLY DID IT, FRIEND!! Real passport, real permit, zero hidden packets! Check everything—I\'m a model citizen today!',
    interrogateMilo_0: 'What do you mean Valkistan isn\'t real?! Best country on Earth! Fine, I\'ll come back later with a real passport!',
    interrogateMilo_1: 'Oh man, left the permit on my kitchen table! Come on friend, let me through on good faith!',
    interrogateMilo_2: 'Okay sure, my cousin has different hair and glasses... but everyone in the family mixes us up! No?',
    interrogateMilo_3: 'Alright, alright, it\'s just... uh... rare Valkistan spices taped to my belly! Look away for 15 Koroni?',
    interrogateMilo_4: 'I swear on Great Valkistan, friend! Everything is one hundred percent legit this time!',
    btnNotesPin: 'NOTES',
    notesPinSavedToast: '📌 Secret note pinned in NOTES until the event occurs!',
    notesDueToday: '🔴 TODAY! (Day {day})',
    notesDueTomorrow: '⏳ TOMORROW (Day {day})',
    notesDueInDays: '⏳ IN {rem} DAYS (Day {day})',
    notesDismissTitle: 'Dismiss note',
    greetCitizenHome: [
      'Good day, inspector. Returning home—here are my papers.',
      'Finally back in Valgravia! Here are my passport and ID card.',
      'Hello. Valgravian citizen returning home from abroad.',
      'Here is everything, inspector. Glad to be heading home.'
    ],
    btnMap: '🗺 MAP',
    mapTitle: 'CONTINENT ATLAS — 1982',
    mapSubtitle: 'Click any nation on the map to read its history, official cities, and live border status.',
    mapCapital: 'CAPITAL',
    mapCheckpoint: 'BORDER POST',
    mapHistoryTitle: 'HISTORY & GEOPOLITICS',
    mapStatusHere: 'CURRENT POSTING',
    mapStatusBanned: 'ACTIVE EMBARGO',
    mapStatusVax: 'VACCINE {vax}',
    mapStatusOpen: 'OPEN BORDER',
    mapStatusFake: 'UNRECOGNIZED',

    // v67 Dramatic Random Border Events (Terrorist Attack, Fallen Security, Citizen Revolt)
    evtShutdownBanner: '⚠ CHECKPOINT CLOSED DUE TO EMERGENCY — SHIFT ENDED',
    evtTerrorTitle: 'TERRORIST ATTACK AT THE GATE!',
    evtTerrorDesc: 'A bomber is sprinting straight for Booth #4! Slam the steel shutter or order the guards to intercept!',
    evtTerrorBtnShutter: '🛡 DROP SHUTTER (+25 Kr • CLOSES SHIFT)',
    evtTerrorBtnGuards: '🚨 SEND GUARDS (+15 Kr)',
    evtTerrorSavedShutdown: 'BLAST ON THE STEEL SHUTTER! You survived (+25 Kr), and the Ministry shuts down Booth #4 for the rest of the day!',
    evtTerrorGuardDiedShutdown: 'EXPLOSION AT THE GATE! A security guard fell stopping the bomber (+15 Kr). Booth closed in mourning for today!',
    evtTerrorHitShutdown: 'DIRECT BLAST! Window shattered and guard downed (-25 Kr). Emergency checkpoint shutdown for the day!',

    evtAmbushTitle: 'ARMED AMBUSH ON SECURITY!',
    evtAmbushDesc: 'Gunshots from the queue! A border guard at the gate has been shot and collapsed on the asphalt!',
    evtAmbushBtnMedic: '🩹 CALL MEDICS (-10s, +15 Kr)',
    evtAmbushBtnLock: '🛡 LOCKDOWN BOOTH (CLOSES SHIFT)',
    evtAmbushSaved: 'Medics reached the gate in time! The wounded guard will survive (+15 Kr, +2 Humanity).',
    evtAmbushDiedShutdown: 'The wounded guard died on duty... The Ministry orders an immediate checkpoint shutdown for today.',
    evtAmbushTimeout: 'Too late—the guard died in the courtyard. Internal inquiry fine (-15 Kr).',

    evtRevoltTitle: 'CITIZEN REVOLT AT THE CHECKPOINT!',
    evtRevoltDesc: 'An enraged crowd has broken past the barricades and is storming Booth #4!',
    evtRevoltBtnTalk: '📢 NEGOTIATE OVER PA (-10s, +2 Humanity)',
    evtRevoltBtnForce: '🚨 ORDER GUARD CHARGE (+15 Kr, +2 Loyalty)',
    evtRevoltBtnClose: '🚪 CLOSE BOOTH FOR TODAY',
    evtRevoltTalked: 'You talked the rebels down peacefully over the loudspeaker (+2 Humanity, -10s).',
    evtRevoltForced: 'Security guards violently dispersed the revolt (+15 Kr, +2 Loyalty).',
    evtRevoltClosed: 'You dropped the shutter to prevent bloodshed. Shift closed early with zero penalties!'
  }
};

let currentLang = 'it';
const listeners = [];

export function initLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'it';
}

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'it';
  listeners.forEach((fn) => fn(currentLang));
}

export function onLangChange(fn) {
  listeners.push(fn);
}

export function t(key, params = {}) {
  const dict = STRINGS[currentLang] || STRINGS.it;
  let val = dict[key];
  if (val === undefined) val = STRINGS.en[key] ?? key;
  if (Array.isArray(val)) return val;
  return String(val).replace(/\{(\w+)\}/g, (_, k) =>
    params[k] !== undefined ? String(params[k]) : `{${k}}`
  );
}
