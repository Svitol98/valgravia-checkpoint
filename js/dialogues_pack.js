// Expanded Bilingual (IT / EN) Interrogation, Denial & Detention Dialogue Variety Pack
// Non-repeating shuffle pools per discrepancy type so embargoes, rejections & interrogations feel alive and varied!

const usedPools = new Map();

function pickNoRepeat(poolKey, arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  let seen = usedPools.get(poolKey);
  if (!seen) {
    seen = new Set();
    usedPools.set(poolKey, seen);
  }
  const available = [];
  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(i)) available.push(i);
  }
  if (available.length === 0) {
    seen.clear();
    for (let i = 0; i < arr.length; i++) available.push(i);
  }
  const chosen = available[Math.floor(Math.random() * available.length)];
  seen.add(chosen);
  return arr[chosen];
}

// Each entry is [InspectorLine1, CitizenReply, InspectorClosing]
const DENY_CONVS = {
  it: {
    banned_nation: [
      [
        'Mi dispiace, oggi c\'è l\'embargo attivo verso il suo Paese. Ingresso negato.',
        'Ancora embarghi?! I vostri ministri litigano e a pagare siamo noi comuni cittadini!',
        'Non faccio io i decreti, li applico soltanto. Si allontani dallo sportello.'
      ],
      [
        'Il Ministero ha chiuso la frontiera ai cittadini della sua nazione. Devo respingerla.',
        'Ma ho pagato un treno notturno e ho fatto quattro ore di fila nel gelo! Non lo sapevo!',
        'L\'ordinanza è uscita stamattina alle sei. Torni quando verrà revocata.'
      ],
      [
        'Ingresso sospeso per embargo diplomatico. Non posso timbrare il passaporto.',
        'Mia sorella abita a due chilometri da qui! Che c\'entro io con la politica estera?!',
        'La capisco, ma oggi nessuno del suo Paese supera questa sbarra.'
      ],
      [
        'Mi spiace, il suo Paese è sulla lista dell\'embargo odierno. Respint{o}.',
        'Sempre la stessa storia... ieri ci vendevate il carbone e oggi ci sbattete la porta in faccia!',
        'I rapporti cambiano in fretta da queste parti. Avanti il prossimo.'
      ],
      [
        'Direttiva d\'emergenza: nessuno proveniente dalla sua nazione può entrare oggi.',
        'Lo sospettavo... alla stazione giravano già voci brutte. Pazienza, riproverò la settimana prossima.',
        'Mi auguro che la situazione si calmi presto. Buona giornata.'
      ],
      [
        'Spiacente, la sua nazione è sotto embargo oggi. Devo negarle l\'accesso.',
        'È un\'ingiustizia vergognosa! Il mondo intero dovrebbe sapere come ci trattate qui!',
        'Scriva pure al consolato. Intanto liberi il passaggio.'
      ],
      [
        'Non posso autorizzare il passaggio: oggi vige il blocco totale per il suo Paese.',
        'E ora dove dormo stanotte? L\'ultimo autobus per tornare indietro è già partito!',
        'Non dipende da me, signore. Deve lasciare la corsia di controllo.'
      ],
      [
        'Ordine tassativo del Ministero: embargo attivo sulla sua nazionalità. Negato.',
        '(Sospira stancamente) Ho fatto trecento chilometri per nulla... che inverno maledetto.',
        'Mi dispiace davvero. Torni indietro con prudenza.'
      ]
    ],
    expired_passport: [
      [
        'Il suo passaporto è scaduto. Non posso farla entrare.',
        'Scaduto?! Ma l\'ho usato il mese scorso senza problemi! Non può chiudere un occhio?',
        'La data parla chiaro. Lo rinnovi al suo comune e ritorni.'
      ],
      [
        'Data di scadenza superata, mi dispiace. Passaporto non più valido.',
        'Accidenti, me ne sono completamente dimenticat{o}! Gli uffici del rinnovo avevano chiuso per sciopero...',
        'Senza un rinnovo ufficiale non posso apporre il timbro verde.'
      ],
      [
        'Questo passaporto non è più in corso di validità. Ingresso negato.',
        'È scaduto solo di qualche settimana! Devo restare appena due giorni, le prego!',
        'Le regole non prevedono tolleranze sulle scadenze. Indietro.'
      ],
      [
        'Controlli bene la data qui in basso: il passaporto è scaduto. Respint{o}.',
        'Maledetta burocrazia... due ore di fila al vento per un numerino stampato male!',
        'Lo faccia rinnovare e ripassi pure. Avanti il prossimo.'
      ],
      [
        'Non posso accettare un documento scaduto. Deve tornare indietro.',
        'Oh no... mia moglie mi aveva avvisat{o} di controllare la data prima di partire!',
        'La prossima volta le dia retta. Buona giornata.'
      ]
    ],
    missing_entry_permit: [
      [
        'Manca il Permesso d\'Ingresso obbligatorio per gli stranieri. Ingresso negato.',
        'Un altro foglio?! Ogni settimana vi inventate un modulo nuovo per bloccare la gente!',
        'È obbligatorio per tutti gli stranieri. Lo richieda all\'ambasciata.'
      ],
      [
        'Senza Permesso d\'Ingresso non posso autorizzare il passaggio.',
        'L\'agenzia di viaggi mi aveva giurato che bastava il passaporto! Mi hanno truffat{o}!',
        'Si faccia rimborsare da loro, ma qui serve il permesso ministeriale.'
      ],
      [
        'Devo respingerla: non ha presentato il Permesso d\'Ingresso.',
        'Non può rilasciarmelo lei qui allo sportello? Pago anche il doppio!',
        'Io controllo soltanto, non emetto permessi. Si rivolga al consolato.'
      ],
      [
        'Permesso d\'Ingresso assente. Non può superare il confine oggi.',
        'Accidenti... l\'avrò lasciato nella giacca in albergo! Torno subito a prenderlo!',
        'Faccia pure, ma dovrà rifare la fila dall\'inizio.'
      ],
      [
        'Spiacente, senza il modulo M.O.A. d\'ingresso devo timbrare NEGATO.',
        '(Scuote la testa) Che perdita di tempo... va bene, andrò al consolato domani.',
        'Buona fortuna con gli uffici. Avanti il prossimo.'
      ]
    ],
    expired_permit: [
      [
        'Il suo Permesso d\'Ingresso è scaduto. Non è più utilizzabile.',
        'Il treno ha fatto sei ore di ritardo per la neve! Non è mica colpa mia!',
        'Mi spiace per il ritardo, ma oltre la data limite il permesso decade.'
      ],
      [
        'La data "Ingresso Entro" sul permesso è ormai passata. Respint{o}.',
        'Avevo già avvisato il Ministero che sarei arrivat{o} questa settimana! Nessuno legge le lettere?!',
        'Senza una proroga timbrata non posso lasciarla passare.'
      ],
      [
        'Questo permesso non è più valido oggi. Devo negarle l\'accesso.',
        'Ma per pochi giorni di ritardo mi rimanda indietro? Che razza di posto è questo?!',
        'Le date sono tassative allo Sportello #4. Indietro.'
      ],
      [
        'Permesso d\'Ingresso fuori termine. Ingresso negato.',
        'Sospiravo già quando ho visto la data... speravo non ci facesse caso.',
        'Controllo sempre ogni data. Richieda un nuovo permesso.'
      ]
    ],
    invalid_city: [
      [
        'La città di emissione sul passaporto non esiste per il suo Paese. Respint{o}.',
        'Come non esiste?! È un piccolo borgo vicino al fiume, lei non conosce la geografia!',
        'Ho il registro ufficiale davanti agli occhi. Torni indietro.'
      ],
      [
        'Questa città non risulta nell\'elenco ufficiale della sua nazione. Negato.',
        'Ehm... forse l\'impiegato ha sbagliato a scrivere il nome con la macchina da scrivere!',
        'Si faccia rifare il passaporto senza errori, allora. Indietro.'
      ],
      [
        'Città di emissione non riconosciuta dal Ministero. Non può entrare.',
        'Ma io l\'ho pagato fior di Koroni questo passaporto! Ehm... cioè, di tasse comunali!',
        'Un motivo in più per respingerla. Si allontani subito.'
      ],
      [
        'Questo documento riporta una città inesistente. Ingresso negato.',
        'Va bene, va bene, ho capito... non serve chiamare le guardie, me ne vado da sol{o}!',
        'Scelta saggia. Sparisca dalla mia vista.'
      ]
    ],
    forged_seal: [
      [
        'Il sigillo su questo documento è palesemente falsificato. Ingresso negato.',
        'Falso?! Ma l\'ho preso in un ufficio dietro la stazione, avevano persino la targa!',
        'L\'hanno truffata con un timbro contraffatto. Non passa.'
      ],
      [
        'Questo timbro ministeriale non è autentico. Non posso farla passare.',
        'Guardi meglio, ispettore! Forse si è solo sbavato l\'inchiostro con la pioggia!',
        'La pioggia non cambia le lettere del sigillo. Torni indietro.'
      ],
      [
        'Sigillo contraffatto rilevato. Devo respingerla immediatamente.',
        'Accidenti a quel falsario... mi aveva giurato che nessuno se ne sarebbe accorto!',
        'Ha sbagliato sportello. Si allontani prima che chiami le guardie.'
      ],
      [
        'Il sigillo non corrisponde a quelli ufficiali del Ministero. Negato.',
        'Non so davvero come sia possibile, io l\'ho ricevuto per posta dal mio datore!',
        'Allora chiarisca col suo datore. Qui non entra nessuno con timbri falsi.'
      ]
    ],
    photo_mismatch: [
      [
        'La persona nella foto non è lei. Non posso autorizzare l\'ingresso.',
        'Ma ero solo più magr{o} e senza questo cappello! La gente cambia con gli anni!',
        'Non cambia struttura ossea in due anni. Passaporto negato.'
      ],
      [
        'Questa fotografia non corrisponde affatto al suo volto. Respint{o}.',
        'E va bene, è il passaporto di mio fratello! Ci assomigliamo così tanto!',
        'I passaporti sono personali. Torni indietro con il suo.'
      ],
      [
        'Discrepanza evidente tra la foto e il suo viso. Ingresso negato.',
        'La luce qui dentro è pessima, ispettore! Guardi bene il naso!',
        'La luce va benissimo, è il documento che non è suo. Indietro.'
      ],
      [
        'Non posso accettare un passaporto con la foto di un\'altra persona.',
        'D\'accordo, ho capito l\'antifona... me ne torno indietro senza fare storie.',
        'Meglio per entrambi. Avanti il prossimo.'
      ]
    ],
    sex_mismatch: [
      [
        'Il sesso indicato sul passaporto non corrisponde. Ingresso negato.',
        'È un errore di stampa dell\'ufficio anagrafe! Hanno battuto la lettera sbagliata!',
        'Lo faccia correggere con timbro ufficiale prima di ripresentarsi.'
      ],
      [
        'C\'è una discrepanza sul sesso riportato sul documento. Respint{o}.',
        'Davvero?! Non l\'avevo mai nemmeno guardata quella casella in vita mia!',
        'Purtroppo io devo guardarla. Non può passare così.'
      ],
      [
        'Il documento indica un sesso diverso dal suo. Non posso timbrare l\'ingresso.',
        'Questa è una follia burocratica! Guardi il mio nome, è chiaramente un refuso!',
        'Refuso o no, il regolamento vieta l\'ingresso con dati errati.'
      ],
      [
        'Anomalia anagrafica sul passaporto. Devo negarle l\'accesso.',
        'Tutto questo freddo per una singola lettera sbagliata... incredibile!',
        'Le regole del Ministero sono rigide. Torni indietro.'
      ]
    ],
    permit_id_mismatch: [
      [
        'Il numero di passaporto sul permesso non coincide con il suo passaporto.',
        'Un numero diverso?! Avrò rinnovato il passaporto dopo aver chiesto il permesso!',
        'Allora deve aggiornare anche il permesso. Ingresso negato.'
      ],
      [
        'I codici tra passaporto e permesso non corrispondono. Respint{o}.',
        'È solo una cifra sbagliata! L\'impiegato avrà premuto il tasto accanto!',
        'Una cifra sbagliata rende nullo il permesso. Torni indietro.'
      ],
      [
        'Discrepanza sul numero di passaporto. Non può entrare oggi.',
        'Ma il nome è lo stesso! Si vede lontano un miglio che è un errore loro!',
        'Senza corrispondenza esatta dei numeri non posso approvare.'
      ]
    ],
    permit_name_mismatch: [
      [
        'Il nome sul Permesso d\'Ingresso è diverso da quello sul passaporto.',
        'Ma quello è il cognome di mia madre! Da noi usiamo entrambi i nomi!',
        'Qui i due documenti devono riportare esattamente lo stesso nome.'
      ],
      [
        'I nomi sui documenti non coincidono. Devo respingerla.',
        'Oh... forse mi hanno dato il permesso di un altro viaggiatore al consolato!',
        'Allora torni al consolato a scambiarlo. Ingresso negato.'
      ],
      [
        'Identità non coerente tra passaporto e permesso. Negato.',
        'Stavolta mi avete beccat{o}... va bene, riprendo i fogli e sparisco.',
        'Scelta intelligente. Si allontani subito.'
      ]
    ],
    missing_id_card: [
      [
        'Oggi è obbligatoria la Carta d\'Identità. Senza non può passare.',
        'L\'ho lasciata sul comodino stamattina! Non basta il passaporto?!',
        'Oggi le direttive richiedono entrambi. Torni a prenderla.'
      ],
      [
        'Manca la Carta d\'Identità richiesta dal decreto odierno. Respint{o}.',
        'Ma abito qui da vent\'anni! Conosco ogni strada di questa città!',
        'Senza la carta cartacea MOD. CI-82 non posso farla entrare.'
      ],
      [
        'Devo negare l\'ingresso: Carta d\'Identità non presentata.',
        'Che seccatura... mi tocca rifare tutta la strada fino a casa.',
        'Le direttive del mattino sono chiare. Avanti il prossimo.'
      ]
    ],
    weight_mismatch: [
      [
        'Il peso sulla bilancia non corrisponde affatto alla Carta d\'Identità.',
        'Ho solo un cappotto pesante di lana e gli scarponi da neve!',
        'Un cappotto non pesa dieci chili in più. Ingresso negato.'
      ],
      [
        'Troppa differenza tra la bilancia e il peso dichiarato sul documento.',
        'In inverno si mette su peso, ispettore! Vuole forse farmi la predica sulla dieta?!',
        'La discrepanza supera i limiti consentiti. Torni indietro.'
      ],
      [
        'Peso anomalo rilevato allo sportello. Non posso lasciarla passare.',
        'Sarà la sua bilancia ad essere tarata male! Dovreste farla controllare!',
        'La bilancia funziona benissimo. Si allontani.'
      ]
    ],
    height_mismatch: [
      [
        'La sua altezza non coincide con quella scritta sulla Carta d\'Identità.',
        'Porto gli stivali col tacco spesso per il ghiaccio, ecco perché!',
        'Non giustifica uno scarto così grande. Documento respinto.'
      ],
      [
        'Discrepanza evidente sull\'altezza rilevata allo sportello. Negato.',
        'Forse mi hanno misurat{o} stort{o} dieci anni fa all\'anagrafe!',
        'Faccia aggiornare la Carta d\'Identità prima di riprovare.'
      ],
      [
        'Altezza non conforme al documento. Devo respingerla.',
        'Davvero mi rimanda indietro per qualche centimetro?! Che assurdità!',
        'Il regolamento impone il controllo biometrico. Indietro.'
      ]
    ],
    missing_vaccine: [
      [
        'Manca il Certificato Vaccinale obbligatorio per chi arriva dalla sua zona.',
        'Ma io sto benissimo! Non ho neanche un raffreddore, guardi!',
        'Senza certificato sanitario timbrato non può superare la quarantena.'
      ],
      [
        'Emergenza sanitaria attiva: senza Certificato Vaccinale l\'ingresso è negato.',
        'All\'ambulatorio avevano finito le dosi ieri! Come faccio?!',
        'Deve attendere il rifornimento e ottenere il certificato. Respint{o}.'
      ],
      [
        'Non ha presentato il certificato dei vaccini richiesti oggi. Indietro.',
        'Tutta questa paura per un\'influenza... va bene, tornerò col foglio del medico.',
        'La salute pubblica viene prima di tutto. Avanti il prossimo.'
      ]
    ],
    wrong_vaccine: [
      [
        'Sul suo certificato manca il vaccino specifico richiesto oggi dal Ministero.',
        'Ma ne ho fatti già due il mese scorso! Non sono abbastanza?!',
        'Oggi è obbligatorio quello indicato nel bollettino sanitario. Respint{o}.'
      ],
      [
        'Il vaccino obbligatorio odierno non risulta sul suo libretto sanitario.',
        'Il mio dottore ha detto che quello vecchio copriva tutto! Maledizione!',
        'Purtroppo il Ministero accetta solo il vaccino elencato oggi.'
      ],
      [
        'Certificato vaccinale incompleto per la direttiva odierna. Negato.',
        'E ora devo fare un\'altra puntura solo per attraversare un ponte...',
        'Senza quel timbro medico non si passa. Buona giornata.'
      ]
    ],
    work_banned_today: [
      [
        'Oggi vige il blocco temporaneo sugli ingressi per lavoro. Respint{o}.',
        'Blocco?! Ma il capocantiere mi aspetta alle nove, mi licenzierà!',
        'È un decreto ministeriale di stamattina. Nessun lavoratore straniero entra oggi.'
      ],
      [
        'Gli ingressi per motivo LAVORO sono sospesi per decreto odierno.',
        'Ho un contratto regolare e tre bocche da sfamare! Non può farmi questo!',
        'Mi spiace molto, ma se timbro il suo passaporto perdo io il mio posto.'
      ],
      [
        'Non posso approvare visti di lavoro oggi. Ingresso negato.',
        'Prima ci chiamate nelle fabbriche, poi ci chiudete fuori! Bella gratitudine!',
        'Riprovi domani quando scadrà il blocco. Indietro.'
      ],
      [
        'Spiacente, oggi è vietato l\'ingresso per lavoro. Deve tornare indietro.',
        '(Sospira) Chiamerò la fabbrica dalla cabina del telefono... che giornata.',
        'Le auguro comunque buona fortuna. Avanti il prossimo.'
      ]
    ],
    missing_work_pass: [
      [
        'Per entrare a lavorare serve il Permesso di Lavoro. Senza devo respingerla.',
        'Il padrone mi ha detto che bastava mostrare il Permesso d\'Ingresso!',
        'Serve anche il modulo ufficiale del Ministero del Lavoro. Negato.'
      ],
      [
        'Manca il Permesso di Lavoro obbligatorio. Ingresso negato.',
        'L\'ufficio del lavoro ci mette due settimane a stamparlo! Come faccio nel frattempo?',
        'Senza il documento in mano non posso lasciarla passare.'
      ],
      [
        'Non ha presentato il Permesso di Lavoro. Non può entrare oggi.',
        'Me lo sono dimenticato nella borsa degli attrezzi... che guaio!',
        'Torni a prenderlo e ripassi pure. Avanti il prossimo.'
      ]
    ],
    expired_work_pass: [
      [
        'Il suo Permesso di Lavoro è scaduto. Non posso approvare l\'ingresso.',
        'La fabbrica doveva mandarmi il rinnovo ieri! Arrivano sempre in ritardo!',
        'Finché non ha il nuovo modulo valido non può entrare.'
      ],
      [
        'La validità del Permesso di Lavoro è terminata. Respint{o}.',
        'Lavoro lì da tre anni! Possibile che un giorno di ritardo blocchi tutto?!',
        'Senza rinnovo valido il regolamento impone il rifiuto.'
      ]
    ],
    contraband: [
      [
        'Lo Scanner X ha rilevato materiale di contrabbando. Fuori dal mio sportello!',
        'È solo merce per un amico, niente di pericoloso! Non chiami le guardie!',
        'Consideri già una fortuna che la stia solo respingendo. Sparisca!'
      ],
      [
        'Ho visto esattamente cosa nasconde sotto i vestiti. Ingresso negato!',
        'Maledetto scanner... mi ha rovinato l\'affare del mese!',
        'Giri i tacchi prima che cambi idea e prema il pulsante rosso.'
      ],
      [
        'Contrabbando rilevato allo sportello. Torni immediatamente indietro!',
        'Va bene, va bene, me ne vado! Non faccia scenate!',
        'E non si faccia più vedere da queste parti.'
      ]
    ],
    generic: [
      [
        'I suoi documenti non rispettano le direttive odierne. Ingresso negato.',
        'Non è giusto! Ho fatto ore di coda al freddo per niente!',
        'Verifichi le regole al consolato e torni in regola.'
      ],
      [
        'Devo respingere la sua richiesta di ingresso. Torni indietro.',
        'Sempre un pretesto nuovo per tenerci fuori! Che vergogna!',
        'Faccio solo il mio dovere. Avanti il prossimo.'
      ],
      [
        'Mi dispiace, oggi non posso approvare il suo passaggio.',
        '(Borbotto stanco) Va bene... riproverò un altro giorno.',
        'Buona giornata. Liberi la corsia.'
      ]
    ]
  },
  en: {
    banned_nation: [
      [
        'Sorry, your nation is under embargo today. Entry denied.',
        'Another embargo?! Your ministers argue and ordinary people pay the price!',
        'I don\'t write the decrees, I enforce them. Step back from the window.'
      ],
      [
        'The Ministry closed the border to your nationality today. Denied.',
        'I paid for an overnight train and waited four hours in the frost! Nobody told us!',
        'The order came down at six this morning. Return once it is lifted.'
      ],
      [
        'Entry is suspended due to a diplomatic embargo. I cannot stamp this.',
        'My sister lives two miles from here! What do I have to do with foreign policy?!',
        'I understand, yet nobody from your country crosses this barrier today.'
      ],
      [
        'Your country is on today\'s embargo list. Entry refused.',
        'Same old story... yesterday you bought our coal, today you slam the gate in our faces!',
        'Politics shift quickly here. Next in line.'
      ],
      [
        'Emergency directive: no citizens of your nation may enter today.',
        'I feared as much... rumors were already spreading at the station. I\'ll try next week.',
        'I hope tensions cool down soon. Safe travels back.'
      ],
      [
        'Sorry, an active embargo bars your nation today. Denied.',
        'This is outrageous! The whole world should see how you treat travelers here!',
        'File a complaint with your consulate. Clear the lane.'
      ],
      [
        'I cannot clear you: total entry freeze on your nationality today.',
        'Where am I supposed to sleep tonight?! The last bus back already left!',
        'Out of my hands. You must step away from the booth.'
      ],
      [
        'Strict Ministry order: embargo active against your country. Denied.',
        '(Sighs heavily) Three hundred kilometers for nothing... cursed winter.',
        'I am truly sorry. Travel back safely.'
      ]
    ],
    expired_passport: [
      [
        'Your passport is expired. I cannot let you enter.',
        'Expired?! I crossed with it last month without any trouble! Can\'t you look away?',
        'The date is clear. Renew it at home and come back.'
      ],
      [
        'The expiration date has passed. This passport is invalid.',
        'Darn it, I completely forgot! The renewal offices were closed on strike...',
        'Without an official renewal I cannot stamp approval.'
      ],
      [
        'This passport is no longer valid. Entry denied.',
        'It only expired a couple weeks ago! I\'m staying two days, please!',
        'Rules allow zero grace period on expired passports. Step back.'
      ],
      [
        'Look at the date here: your passport has expired. Denied.',
        'Curse this bureaucracy... two hours in the freezing wind over one printed date!',
        'Get it renewed and try again. Next!'
      ]
    ],
    missing_entry_permit: [
      [
        'You are missing the mandatory Entry Permit for foreigners. Denied.',
        'Another form?! Every week you invent a new piece of paper to block people!',
        'Required for all foreign travelers. Apply at the embassy.'
      ],
      [
        'Without an Entry Permit I cannot authorize crossing.',
        'The travel agency swore a passport was enough! They scammed me!',
        'Take it up with them—here you need a Ministry permit.'
      ],
      [
        'I must deny entry: no Entry Permit was presented.',
        'Can\'t you issue one right here at the booth? I\'ll pay double!',
        'I only inspect documents. Visit the consulate.'
      ],
      [
        'Entry Permit missing. You cannot cross the border today.',
        'Oh no... I must have left it in my other coat at the hotel! I\'ll run back!',
        'Go ahead, though you will have to rejoin the queue.'
      ]
    ],
    expired_permit: [
      [
        'Your Entry Permit has expired. It is no longer valid.',
        'The train was delayed six hours by snow! That wasn\'t my fault!',
        'Sorry about the delay, but past the deadline the permit is void.'
      ],
      [
        'The "Enter By" date on your permit has already passed. Denied.',
        'I sent a letter warning the Ministry I\'d arrive this week! Does nobody read them?!',
        'Without a stamped extension I cannot approve entry.'
      ],
      [
        'This permit is out of date today. Entry denied.',
        'You\'re turning me away over a few days?! What kind of place is this?!',
        'Deadlines are strictly enforced at Booth #4. Step back.'
      ]
    ],
    invalid_city: [
      [
        'The issuing city on your passport does not exist for your country. Denied.',
        'What do you mean it doesn\'t exist?! It\'s a small river town—check a better map!',
        'I have the official Ministry register right in front of me. Step back.'
      ],
      [
        'This city is not on your nation\'s official list. Entry denied.',
        'Uh... maybe the clerk mistyped the city name on the typewriter!',
        'Then have them reprint it without typos. Denied.'
      ],
      [
        'Unrecognized issuing city. I cannot clear this passport.',
        'Fine, fine, I get it... no need to call the guards, I\'m leaving!',
        'Wise choice. Move along.'
      ]
    ],
    forged_seal: [
      [
        'The Ministry seal on this document is clearly forged. Denied.',
        'Forged?! I got it from an office behind the station—they even had a sign!',
        'They sold you a counterfeit stamp. You are not crossing.'
      ],
      [
        'This seal is not authentic. I cannot approve entry.',
        'Look closer, inspector! Maybe the rain just smudged the ink!',
        'Rain doesn\'t misspell the Ministry\'s name. Turn back.'
      ],
      [
        'Counterfeit seal detected. Step away from the window immediately.',
        'Curse that forger... he swore nobody would ever notice!',
        'Wrong booth for that. Leave before I hit the alarm.'
      ]
    ],
    photo_mismatch: [
      [
        'The person in this passport photo is not you. Entry denied.',
        'I was just thinner back then without this hat! People change!',
        'People don\'t change bone structure in two years. Denied.'
      ],
      [
        'This photograph does not match your face at all. Refused.',
        'Alright, it\'s my brother\'s passport! Everyone says we look alike!',
        'Passports aren\'t transferable. Come back with your own.'
      ],
      [
        'Obvious photo discrepancy. I cannot let you pass.',
        'Fine, message received... I\'ll turn around quietly.',
        'Smart move. Next in line.'
      ]
    ],
    sex_mismatch: [
      [
        'The sex listed on your passport does not match. Entry denied.',
        'That must be a registry printing error! They hit the wrong key!',
        'Have it corrected with an official stamp before returning.'
      ],
      [
        'There is a sex discrepancy on your document. Refused.',
        'Really?! I\'ve never even looked at that box in my entire life!',
        'Unfortunately I have to. You cannot cross like this.'
      ],
      [
        'Personal data mismatch on your passport. Denied.',
        'All this freezing cold over a single mistyped letter... unbelievable!',
        'Ministry regulations are strict. Step back.'
      ]
    ],
    permit_id_mismatch: [
      [
        'The passport number on your permit doesn\'t match your passport.',
        'Different number?! I must have renewed my passport after applying!',
        'Then your permit must be reissued too. Denied.'
      ],
      [
        'Passport numbers do not match across documents. Denied.',
        'It\'s just one digit off! The clerk must have fat-fingered it!',
        'One wrong digit voids the permit. Step back.'
      ]
    ],
    permit_name_mismatch: [
      [
        'The name on your Entry Permit differs from your passport.',
        'That\'s my mother\'s surname! Back home we use both names!',
        'Here both documents must match letter for letter. Denied.'
      ],
      [
        'The names on your papers do not match. Refused.',
        'Oh... maybe the consulate handed me someone else\'s permit!',
        'Go back to the consulate and sort it out. Denied.'
      ]
    ],
    missing_id_card: [
      [
        'An Identity Card is mandatory today. Without it, entry is denied.',
        'I left it on my nightstand this morning! Isn\'t a passport enough?!',
        'Today\'s directives require both. Go fetch it.'
      ],
      [
        'Missing Identity Card required by today\'s bulletin. Denied.',
        'I\'ve lived here twenty years! I know every street in this city!',
        'Without your MOD. CI-82 booklet I cannot let you through.'
      ]
    ],
    weight_mismatch: [
      [
        'Your scale weight does not match your Identity Card at all.',
        'I\'m just wearing a heavy wool coat and winter boots!',
        'A coat doesn\'t weigh an extra ten kilos. Denied.'
      ],
      [
        'Too large a discrepancy between the scale and your ID weight.',
        'People gain weight in winter, inspector! Are you lecturing me on my diet?!',
        'It exceeds the allowed variance. Step back.'
      ]
    ],
    height_mismatch: [
      [
        'Your measured height doesn\'t match your Identity Card.',
        'I\'m wearing thick winter boots for the ice, that\'s all!',
        'Boots don\'t explain that gap. Document rejected.'
      ],
      [
        'Height discrepancy detected at the booth. Entry denied.',
        'Maybe they measured me crooked ten years ago!',
        'Update your Identity Card before trying again.'
      ]
    ],
    missing_vaccine: [
      [
        'You are missing the mandatory Vaccination Certificate for your region.',
        'I\'m perfectly healthy! Not even a sniffle, look at me!',
        'Without a stamped health certificate you cannot cross.'
      ],
      [
        'Health alert active: entry denied without a Vaccination Certificate.',
        'The clinic ran out of doses yesterday! What am I supposed to do?!',
        'Wait for restock and get certified. Denied.'
      ]
    ],
    wrong_vaccine: [
      [
        'Your certificate is missing today\'s specific mandatory vaccine.',
        'I already got two shots last month! Isn\'t that enough?!',
        'Today\'s health bulletin requires the listed vaccine. Denied.'
      ],
      [
        'Today\'s required vaccine is not on your health card. Refused.',
        'My doctor swore the old shot covered everything! Curse it!',
        'The Ministry only accepts today\'s mandated vaccine.'
      ]
    ],
    work_banned_today: [
      [
        'Work entries are suspended today by Ministry decree. Denied.',
        'Suspended?! My foreman expects me at nine—I\'ll lose my job!',
        'The decree came down this morning. No foreign workers cross today.'
      ],
      [
        'All WORK entries are frozen today. I cannot stamp this.',
        'I have a signed contract and three mouths to feed! Please!',
        'I am sorry, but if I stamp this I lose my own job.'
      ],
      [
        'No work visas permitted today. Entry denied.',
        'First you invite us to your factories, then you lock the gate! Fine gratitude!',
        'Try again tomorrow once the freeze lifts. Step back.'
      ]
    ],
    missing_work_pass: [
      [
        'Entering for work requires a Work Pass. Without it, entry is denied.',
        'My boss told me an Entry Permit was all I needed!',
        'You also need a Ministry of Labor Work Pass. Denied.'
      ],
      [
        'Missing mandatory Work Pass. Entry refused.',
        'The labor office takes two weeks to print one! What do I do until then?',
        'Without the pass in hand I cannot clear you.'
      ]
    ],
    expired_work_pass: [
      [
        'Your Work Pass has expired. I cannot approve entry.',
        'The factory was supposed to mail my renewal yesterday! Always late!',
        'Until you have a valid renewal you cannot cross.'
      ],
      [
        'Work Pass validity has ended. Denied.',
        'I\'ve worked there three years! One day late ruins everything?!',
        'Without a valid renewal regulations require denial.'
      ]
    ],
    contraband: [
      [
        'The X-Ray Scanner detected contraband. Get away from my booth!',
        'It\'s just goods for a friend, nothing dangerous! Don\'t call the guards!',
        'Count yourself lucky I\'m only denying you. Vanish!'
      ],
      [
        'I saw exactly what you\'re hiding under your coat. Denied!',
        'Curse that scanner... ruined my best deal all month!',
        'Turn around before I change my mind and hit the red button.'
      ]
    ],
    generic: [
      [
        'Your documents do not meet today\'s directives. Entry denied.',
        'Not fair! Hours waiting in the cold for nothing!',
        'Check the rules at the consulate and return in order.'
      ],
      [
        'I must refuse your entry request. Please step back.',
        'Always a fresh excuse to keep us out! Shameful!',
        'Just doing my duty. Next in line.'
      ]
    ]
  }
};

const DETAIN_CONVS = {
  it: {
    wanted_criminal: [
      [
        'Corrisponde al bollettino dei ricercati! Guardie, arrestatel{o} subito!',
        'MALEDIZIONE! Come hai fatto a riconoscermi?! Lasciatemi andare!',
        'Portatel{o} in cella, ci penseranno gli investigatori.'
      ],
      [
        'Ferm{o} lì! Lei è sul bollettino di sicurezza! Guardie, bloccatel{o}!',
        'Non mi prenderete vivo... ehi, toglietemi le mani di dosso!',
        'Ottimo lavoro, ragazzi. Portatel{o} al blocco detenzione.'
      ],
      [
        'Identificazione confermata: latitante ricercato! Guardie, intervenite!',
        'Sapevo che questo valico era troppo sorvegliato... maledetto ispettore!',
        'La tua fuga finisce allo Sportello #4. Portatel{o} via!'
      ],
      [
        'Allerta sicurezza! Questo soggetto è ricercato dal Ministero! Guardie!',
        'Avete sbagliato persona! È un caso di omonimia, vi prego!',
        'Lo verificheranno in centrale. Scortatel{o} dentro.'
      ]
    ],
    contraband: [
      [
        'Contrabbando confermato allo Scanner X! Guardie, arrestatel{o}!',
        'NO! Non è roba mia, me l\'hanno infilata nello zaino in stazione!',
        'Lo racconterai al giudice. Portatel{o} in detenzione!'
      ],
      [
        'Materiale illegale nascosto addosso! Guardie, perquisitel{o} subito!',
        'Maledetta macchina a raggi X! Lasciatemi, non ho fatto male a nessuno!',
        'Sequestrate tutto e portatel{o} dentro.'
      ],
      [
        'Allarme contrabbando allo sportello! Guardie, bloccatel{o}!',
        'Possiamo sistemarla tra di noi, ispettore! Ho altri Koroni in tasca!',
        'Troppo tardi per le tangenti. Portatel{o} via!'
      ]
    ],
    forgery: [
      [
        'Falsificazione di documenti ufficiali! Guardie, arrestatel{o}!',
        'Arrestat{o} per un passaporto?! Ho solo provato a passare il confine!',
        'I documenti contraffatti sono reato di Stato. Portatel{o} dentro.'
      ],
      [
        'Frode documentale accertata! Guardie, trattenete questo soggetto!',
        'Ehi! Non potete ammanettarmi così! Chiamate il mio ambasciatore!',
        'Spiegherà tutto al Ministero. Scortatel{o} in cella!'
      ],
      [
        'Documento palesemente contraffatto! Guardie, intervenite subito!',
        'Maledizione... dovevo ascoltare chi mi diceva di evitare questo posto di blocco!',
        'Fine della corsa. Portatel{o} al blocco detenzione.'
      ]
    ],
    generic: [
      [
        'Guardie! Trattenete questo viaggiatore per accertamenti immediati!',
        'Cosa?! Che cosa ho fatto?! Lasciatemi spiegare!',
        'Lo spiegherà dentro agli uffici della Sicurezza.'
      ],
      [
        'Sicurezza allo sportello! Prendete in custodia questo soggetto!',
        'È un abuso di potere! Io sono innocente!',
        'Portatel{o} via, ho una fila intera da controllare.'
      ]
    ]
  },
  en: {
    wanted_criminal: [
      [
        'You match the wanted bulletin! Guards, arrest them immediately!',
        'CURSE IT! How did you recognize me?! Get off me!',
        'Take them to the holding cell for interrogation.'
      ],
      [
        'Freeze! You are on today\'s security bulletin! Guards, seize them!',
        'Get your hands off me! You\'re making a huge mistake!',
        'Good catch, boys. Escort them to detention.'
      ],
      [
        'Confirmed match: Ministry fugitive! Guards, move in!',
        'I knew this checkpoint was too tightly watched... cursed inspector!',
        'Your run ends at Booth #4. Haul them away!'
      ]
    ],
    contraband: [
      [
        'Contraband confirmed on X-Ray! Guards, arrest them!',
        'NO! That isn\'t mine—someone planted it on me at the station!',
        'Tell it to the magistrate. Lock them up!'
      ],
      [
        'Concealed illegal goods detected! Guards, search and detain them!',
        'Curse that X-Ray machine! Let go, I haven\'t hurt anyone!',
        'Confiscate everything and take them inside.'
      ],
      [
        'Smuggling alert at the booth! Guards, grab them!',
        'We can settle this quietly, inspector! I have more Koroni!',
        'Too late for bribes. Take them away!'
      ]
    ],
    forgery: [
      [
        'Forged official papers! Guards, arrest them immediately!',
        'Arrested over a document?! I was only trying to cross!',
        'State forgery is a felony. Take them to detention.'
      ],
      [
        'Confirmed document fraud! Guards, detain this traveler!',
        'Hey! You can\'t cuff me like this! Call my embassy!',
        'Explain it to the Ministry. Escort them to the cell!'
      ]
    ],
    generic: [
      [
        'Guards! Hold this traveler for immediate questioning!',
        'What?! What did I do?! Let me explain!',
        'Explain it inside to State Security.'
      ],
      [
        'Security to the booth! Take this person into custody!',
        'This is an abuse of power! I am innocent!',
        'Take them away—I have a whole queue waiting.'
      ]
    ]
  }
};

const CONFRONT_QUESTIONS = {
  it: {
    banned_nation: [
      'La sua nazione è sotto embargo oggi. Non sa che la frontiera è chiusa?',
      'C\'è un embargo attivo sul suo Paese. Come mai si è presentat{o} lo stesso?',
      'I cittadini della sua nazione non possono entrare oggi. Ha letto il decreto?',
      'Embargo attivo per il suo Paese. Perché è qui in fila?'
    ],
    expired_passport: [
      'Questo passaporto risulta scaduto. Perché cerca di passare?',
      'La scadenza del passaporto è già passata. Non se n\'era accort{o}?',
      'Mi sta porgendo un passaporto scaduto. Ha una spiegazione?',
      'Questo documento è scaduto da tempo. Cosa intende fare?'
    ],
    invalid_city: [
      'Questa città di emissione non esiste per la sua nazione. È un falso?',
      'Non trovo questa città nel registro ufficiale del suo Paese. Spieghi.',
      'Da quando questa città appartiene alla sua nazione? Risponda!',
      'Città di emissione inesistente sul passaporto. Dove l\'ha preso?'
    ],
    photo_mismatch: [
      'La foto sul passaporto non corrisponde al suo volto.',
      'Questa fotografia non le somiglia affatto. Di chi è questo passaporto?',
      'Mi spieghi perché sul passaporto c\'è la faccia di un\'altra persona.',
      'Foto e volto non coincidono. Vuole confessare subito?'
    ],
    sex_mismatch: [
      'Il sesso indicato sul documento non corrisponde.',
      'Qui c\'è scritto un sesso diverso dal suo. Com\'è possibile?',
      'Discrepanza sul campo SESSO del passaporto. Spieghi subito.'
    ],
    forged_seal: [
      'Questo sigillo ministeriale è chiaramente contraffatto.',
      'Guardi bene questo timbro: non è un sigillo autentico del Ministero!',
      'Dove ha rimediato questo documento con un sigillo falso?',
      'Questo sigillo ha errori evidenti. Chi gliel\'ha stampato?'
    ],
    permit_id_mismatch: [
      'Il numero di passaporto sul permesso non corrisponde.',
      'I codici di passaporto sui due fogli sono diversi. Perché?',
      'Questo permesso è intestato a un altro numero di passaporto. Spieghi.'
    ],
    permit_name_mismatch: [
      'Il nome sul permesso è diverso da quello sul passaporto.',
      'Come mai sui suoi documenti compaiono due nomi diversi?',
      'Questi due fogli non hanno lo stesso intestatario. Chi è lei davvero?'
    ],
    contraband: [
      'Lo scanner rileva materiale nascosto sotto i vestiti. Cos\'ha addosso?',
      'Cosa sta trasportando di nascosto sotto il cappotto?',
      'Lo Scanner X non mente: dichiari subito cosa nasconde!'
    ],
    weight_mismatch: [
      'Il suo peso sulla bilancia non corrisponde alla Carta d\'Identità.',
      'C\'è uno scarto notevole sulla bilancia. Porta qualcosa sotto i vestiti?',
      'Sulla carta pesa molto meno di quanto segna la bilancia. Come mai?'
    ],
    height_mismatch: [
      'La sua altezza non coincide con la Carta d\'Identità.',
      'Sulla Carta d\'Identità è indicato un altro valore di altezza. Spieghi.'
    ],
    wrong_vaccine: [
      'Manca il vaccino obbligatorio richiesto oggi dal Ministero.',
      'Sul certificato non vedo il vaccino imposto dall\'emergenza sanitaria.',
      'Come mai non ha effettuato il vaccino obbligatorio di oggi?'
    ],
    expired_permit: [
      'Questo Permesso d\'Ingresso è scaduto.',
      'La data limite sul permesso è già passata. Perché prova a entrare?'
    ],
    expired_work_pass: [
      'Questo Permesso di Lavoro è scaduto.',
      'La validità del suo permesso lavorativo è terminata. Ha il rinnovo?'
    ],
    work_banned_today: [
      'Gli ingressi per motivo lavoro sono sospesi oggi.',
      'Oggi vige il blocco sui lavoratori stranieri. Non è stato avvisato?'
    ]
  },
  en: {
    banned_nation: [
      'Your nation is under embargo today. Didn\'t you know the border is closed?',
      'There is an active embargo on your country. Why are you here?',
      'Citizens of your nation are barred today. Did you not read the decree?',
      'Embargo active for your country. Explain why you\'re in line.'
    ],
    expired_passport: [
      'This passport is expired. Why are you trying to cross?',
      'Your expiration date has already passed. Didn\'t you notice?',
      'You handed me an expired passport. Care to explain?'
    ],
    invalid_city: [
      'This issuing city is invalid for your nation. Is this forged?',
      'I don\'t see this city in your country\'s official register. Explain.',
      'Since when is this city part of your country? Answer me!'
    ],
    photo_mismatch: [
      'The passport photo does not match your face.',
      'This photograph looks nothing like you. Whose passport is this?',
      'Explain why someone else\'s face is in your passport.'
    ],
    sex_mismatch: [
      'The sex listed on your document does not match.',
      'Your passport lists a different sex. How do you explain that?'
    ],
    forged_seal: [
      'This Ministry seal is clearly forged.',
      'Look closely at this stamp—it is not an official Ministry seal!',
      'Where did you get a document with a counterfeit seal?'
    ],
    permit_id_mismatch: [
      'The passport number on your Entry Permit does not match.',
      'The passport codes on these two papers are different. Why?'
    ],
    permit_name_mismatch: [
      'The name on your permit differs from your passport.',
      'Why do two different names appear on your papers?'
    ],
    contraband: [
      'The scanner shows concealed items under your clothes. Explain!',
      'What are you hiding beneath your coat? Speak up!'
    ],
    weight_mismatch: [
      'Your weight on the scale does not match your Identity Card.',
      'The scale shows a big discrepancy. Are you carrying something hidden?'
    ],
    height_mismatch: [
      'Your height does not match your Identity Card.',
      'Your ID lists a different height. Explain.'
    ],
    wrong_vaccine: [
      'You are missing today\'s mandatory vaccine.',
      'I don\'t see the required health-alert vaccine on your card.'
    ],
    expired_permit: [
      'This Entry Permit is expired.',
      'The enter-by deadline has passed. Why try to cross?'
    ],
    expired_work_pass: [
      'This Work Pass is expired.',
      'Your work authorization has lapsed. Do you have a renewal?'
    ],
    work_banned_today: [
      'Work entries are suspended today by Ministry decree.',
      'Foreign workers are blocked today. Didn\'t your employer tell you?'
    ]
  }
};

const CONFRONT_REPLIES = {
  it: {
    banned_nation: [
      'Che colpa ho io della politica del mio governo?! Lasciatemi passare!',
      'Non leggo i giornali da tre giorni, ero in viaggio in treno!',
      'Ho parenti qui a Valgravia che mi aspettano, non sono una spia!',
      'Ma fino a ieri mattina il confine era aperto! Quando è uscito l\'embargo?!',
      'Sapevo delle tensioni, ma speravo facessero eccezione per i civili...'
    ],
    expired_passport: [
      'È scaduto da poco! Gli uffici erano chiusi, non ho potuto rinnovarlo...',
      'Oh cielo, ero convint{o} che scadesse l\'anno prossimo!',
      'Ho già presentato la domanda di rinnovo, ma i tempi sono infiniti!',
      'Non può fare un\'eccezione per una volta sola? Rientro dopodomani!'
    ],
    invalid_city: [
      'Come non esiste?! Ehm... forse l\'impiegato ha scritto male la città!',
      'È un paesino piccolo vicino al confine, magari non l\'hanno messo nel suo libro!',
      'Non guardi me, io quel passaporto l\'ho preso regolarmente allo sportello... più o meno.',
      'Hanno cambiato il nome del comune dopo la guerra! ...No? E va bene.'
    ],
    photo_mismatch: [
      'Ero molto più giovane in quella foto! ...D\'accordo, forse non sono io.',
      'Ho cambiato taglio di capelli e perso dieci chili, tutto qui!',
      'La macchina fotografica era rotta quel giorno, sono venut{o} malissimo!',
      'E va bene, è di un mio parente... il mio l\'ho perso ieri sera!'
    ],
    sex_mismatch: [
      'È sicuramente un errore di stampa dell\'anagrafe, glielo giuro!',
      'Ma non se n\'era mai accorto nessuno prima di lei! Incredibile!',
      'L\'impiegato del comune era mezzo cieco, avrà sbagliato casella!'
    ],
    forged_seal: [
      'Ho pagato 40 Koroni quel permesso, mi avevano assicurato che il sigillo era vero!',
      'Forse hanno usato un tampone d\'inchiostro vecchio al consolato!',
      'Non ne so nulla, giuro! Me l\'ha consegnato l\'agenzia di viaggi!',
      'E va bene, il consolato era chiuso e ho dovuto arrangiarmi!'
    ],
    permit_id_mismatch: [
      'Un numero sbagliato?! Avranno battuto male a macchina al consolato!',
      'Ho rifatto il passaporto la settimana scorsa, il permesso era sul numero vecchio!',
      'Una cifra sola diversa, ispettore! Si capisce benissimo che sono io!'
    ],
    permit_name_mismatch: [
      'È il mio cognome da... ehm... un vecchio documento. Non faccia storie!',
      'Al consolato hanno confuso i fogli sul bancone, maledizione!',
      'In famiglia usiamo tutti il secondo nome, pensavo andasse bene!'
    ],
    wrong_vaccine: [
      'Sono sanissim{o}, ispettore! Non ho bisogno di quel vaccino!',
      'Il medico mi ha detto che quello che ho già fatto protegge anche da questo!',
      'Ho una fobia terribile degli aghi, ho sperato non controllasse!'
    ],
    work_banned_today: [
      'Ma ho un contratto firmato! Come faccio a mantenere la mia famiglia?',
      'Nessuno alla fabbrica mi ha avvisat{o} del blocco di stamattina!',
      'Se non mi presento al turno oggi perdo una settimana di paga!'
    ],
    weight_mismatch: [
      'Ho tre maglioni di lana sotto il cappotto, fuori si gela!',
      'Quella bilancia segna sempre troppo, dovreste farla calibrare!',
      'Da quando ho fatto la carta d\'identità ho mangiato un po\' di più, tutto qui!'
    ],
    height_mismatch: [
      'Sono gli scarponi invernali con la suola alta, ispettore!',
      'All\'anagrafe mi hanno misurat{o} di fretta senza farmi raddrizzare!'
    ]
  },
  en: {
    banned_nation: [
      'Why blame me for my government\'s politics?! Let me through!',
      'I\'ve been on a train for three days—I haven\'t seen a newspaper!',
      'My family is waiting for me in Valgravia, I\'m not a spy!',
      'The border was open yesterday morning! When did the embargo start?!',
      'I heard about the tensions, I just hoped civilians were exempt...'
    ],
    expired_passport: [
      'It only expired recently! The offices were closed, I couldn\'t renew it...',
      'Goodness, I was certain it didn\'t expire until next year!',
      'I already filed for renewal, the waiting list takes forever!'
    ],
    invalid_city: [
      'What do you mean invalid?! Uh... maybe the clerk misspelled it!',
      'It\'s a tiny border village, maybe your book left it out!',
      'They renamed the town after the war! ...No? Alright then.'
    ],
    photo_mismatch: [
      'I looked very different back then! ...Fine, maybe it isn\'t mine.',
      'New haircut and ten kilos lighter, that\'s all!',
      'Okay, it\'s my relative\'s passport—I lost mine last night!'
    ],
    sex_mismatch: [
      'Must be a registry typo, I swear!',
      'Nobody ever noticed that before you! Unbelievable!'
    ],
    forged_seal: [
      'I paid 40 Koroni for that permit—they promised the seal was authentic!',
      'Maybe the consulate used a worn-out ink pad!',
      'I know nothing about it—my travel agent handed it to me!'
    ],
    permit_id_mismatch: [
      'A wrong digit?! The consulate must have mistyped it!',
      'I renewed my passport last week—the permit still has the old number!'
    ],
    permit_name_mismatch: [
      'That\'s an old family name... please don\'t make a fuss!',
      'The consulate must have swapped my papers on the counter!'
    ],
    wrong_vaccine: [
      'I am completely healthy, inspector! I don\'t need that vaccine!',
      'My doctor said the shot I already got covers this too!'
    ],
    work_banned_today: [
      'I have a signed contract! How will I feed my family?',
      'Nobody at the factory warned me about today\'s work freeze!'
    ],
    weight_mismatch: [
      'I\'m wearing three wool sweaters under this coat, it\'s freezing out!',
      'Your scale always reads heavy, you should get it calibrated!'
    ],
    height_mismatch: [
      'It\'s just these thick winter boots, inspector!',
      'The clerk measured me in a rush years ago!'
    ]
  }
};

export function pickDenyConv(discType, lang = 'it') {
  const dict = DENY_CONVS[lang] || DENY_CONVS.it;
  const key = dict[discType] ? discType : 'generic';
  return pickNoRepeat(`deny_${lang}_${key}`, dict[key]);
}

export function pickDetainConv(detType, lang = 'it') {
  const dict = DETAIN_CONVS[lang] || DETAIN_CONVS.it;
  const key = dict[detType] ? detType : 'generic';
  return pickNoRepeat(`detain_${lang}_${key}`, dict[key]);
}

export function pickConfrontQuestion(discType, lang = 'it') {
  const dict = CONFRONT_QUESTIONS[lang] || CONFRONT_QUESTIONS.it;
  if (!dict[discType]) return null;
  return pickNoRepeat(`confrontQ_${lang}_${discType}`, dict[discType]);
}

export function pickConfrontReply(discType, lang = 'it') {
  const dict = CONFRONT_REPLIES[lang] || CONFRONT_REPLIES.it;
  if (!dict[discType]) return null;
  return pickNoRepeat(`confrontR_${lang}_${discType}`, dict[discType]);
}
