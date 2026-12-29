// Expanded Daily Supervisor <-> Inspector Novak Conversations (Bilingual IT / EN)
// Non-repeating shuffle pools so morning briefings feel alive across 100+ days.

const _used = {
  greet: new Set(),
  opener: new Set(),
  banter: new Set(),
  approve: new Set()
};

function pickNonRepeating(poolKey, arr) {
  if (!Array.isArray(arr) || arr.length === 0) return null;
  const set = _used[poolKey];
  let avail = [];
  for (let i = 0; i < arr.length; i++) {
    if (!set.has(i)) avail.push(i);
  }
  if (avail.length === 0) {
    set.clear();
    avail = arr.map((_, i) => i);
  }
  const idx = avail[Math.floor(Math.random() * avail.length)];
  set.add(idx);
  return arr[idx];
}

// 1. Inspector Novak's morning greeting when Supervisor steps into Booth #4 (24 variants)
const INSP_GREETS = {
  it: [
    'Buongiorno, supervisore. La ascolto.',
    'Presente allo Sportello 4, supervisore. Quali sono gli ordini?',
    'Buongiorno, signore. Registro aperto e timbri pronti.',
    'Gloria a Valgravia, supervisore. Mi dica pure.',
    'La stavo aspettando, supervisore. Novità dal Ministero?',
    'Buongiorno, supervisore. Anche stamattina aria pesante in cortile.',
    'Pronto al servizio, supervisore. Proceda pure col bollettino.',
    'Buongiorno. Mi consegni il lasciapassare e mi dica le nuove disposizioni.',
    'Salve, supervisore. La fila fuori è già lunghissima.',
    'Buongiorno, signore. Spero almeno oggi non ci siano cambi dell\'ultimo minuto.',
    'All\'ordine, supervisore. Scrivo subito le direttive.',
    'Buongiorno, supervisore. Tutto tranquillo finora allo sportello.',
    'Ben arrivato, supervisore. Caffè già finito in mensa, immagino.',
    'Buongiorno, signore. Mi dica cosa vuole oggi il Ministero.',
    'Pronto a cominciare, supervisore. Ecco il banco libero.',
    'Buongiorno, supervisore. La serranda cigola ancora, ma regge.',
    'Eccomi, supervisore. Quali nazioni sono nel mirino stamattina?',
    'Buongiorno, signore. Un altro turno, stesso freddo.',
    'Salve, supervisore. Faccia pure vedere i documenti e mi aggiorni.',
    'Buongiorno, supervisore. Spero porti notizie tranquille per una volta.',
    'Presente, signore. Bilancia tarata e manuale sul tavolo.',
    'Buongiorno, supervisore. La coda preme già contro le transenne.',
    'Signore, buongiorno. Mi dica tutto.',
    'Gloria a Valgravia. Pronto per il rapporto del mattino, supervisore.'
  ],
  en: [
    'Good morning, supervisor. I\'m listening.',
    'Reporting at Booth 4, supervisor. What are today\'s orders?',
    'Good morning, sir. Ledger open and stamps ready.',
    'Glory to Valgravia, supervisor. Go ahead.',
    'I was expecting you, supervisor. Fresh word from the Ministry?',
    'Good morning, supervisor. Heavy air in the courtyard again today.',
    'Ready for duty, supervisor. Give me the morning bulletin.',
    'Good morning. Hand over your pass and brief me on the changes.',
    'Morning, supervisor. The queue outside is already packed.',
    'Good morning, sir. Hopefully no last-minute rule changes today.',
    'At attention, supervisor. Ready to note today\'s directives.',
    'Good morning, supervisor. Quiet at the window so far.',
    'Welcome, supervisor. Out of coffee in the canteen again, I take it.',
    'Good morning, sir. Tell me what the Ministry demands today.',
    'Ready to start, supervisor. Desk is clear.',
    'Good morning, supervisor. The shutter still squeaks, but it holds.',
    'Here I am, supervisor. Which nations are in the crosshairs today?',
    'Good morning, sir. Another shift, same frost.',
    'Morning, supervisor. Show your pass and bring me up to speed.',
    'Good morning, supervisor. Hoping for quiet news for once.',
    'Present, sir. Scale calibrated and rulebook on the desk.',
    'Good morning, supervisor. The queue is already pressing the rails.',
    'Sir, good morning. Lay it on me.',
    'Glory to Valgravia. Ready for the morning briefing, supervisor.'
  ]
};

// 2. Supervisor's varied morning openers (36 variants, supports {day} and {posting})
const SUP_OPENERS = {
  it: [
    'Buongiorno, Ispettore Novak. Inizia il Giorno {day}: aggiorniamo subito il registro delle direttive.',
    'Attenzione, Novak: ecco le disposizioni fresche per il Giorno {day} a {posting}.',
    'Gloria a Valgravia, Ispettore Novak. Prima di aprire la coda, prenda nota delle regole di oggi.',
    'Turno {day} presso {posting}, Novak. Tenga gli occhi aperti e verifichi ogni riga nel manuale.',
    'Non perda tempo a sbadigliare, Novak. Al Giorno {day} il Ministero pretende precisione chirurgica.',
    'Spero abbia dormito bene, Novak, perché oggi a {posting} la fila non darà tregua.',
    'Giorno {day}. Il dispaccio da Krasnograd è arrivato alle cinque del mattino: ascolti bene.',
    'Novak, ieri dall\'alto hanno esaminato i numeri di {posting}. Oggi non voglio sbavature.',
    'Fa un freddo cane fuori, Novak, ma il dovere non conosce stagioni. Ecco il rapporto del Giorno {day}.',
    'Ha visto quanta gente aspetta oltre la sbarra? Al Giorno {day} nessuno entra per simpatia.',
    'Si raddrizzi, Ispettore. I nuovi ordini per {posting} sono firmati direttamente dal Sottosegretario.',
    'Buongiorno, Novak. Prima che il cronometro parta, fissi bene in testa le norme del Giorno {day}.',
    'La carta della telescrivente è ancora calda, Novak. Le direttive di {posting} cambiano ancora.',
    'Giorno {day} di servizio continuo. I deboli mollano, i fedeli restano allo Sportello 4.',
    'Novak, la mia giornata è già iniziata male in ufficio. Non me la peggiori con errori sui timbri.',
    'Controlli il tampone d\'inchiostro, Novak: al Giorno {day} dovrà timbrare parecchi rifiuti.',
    'Le guardie fuori sono nervose stamattina, Novak. Faccia la sua parte senza esitazioni.',
    'Gloria a Valgravia. Il Giorno {day} a {posting} sarà un banco di prova per tutto il reparto.',
    'Novak, ho appena chiuso una chiamata furibonda col Ministero. Oggi tolleranza zero.',
    'Un altro mattino grigio a {posting}, Ispettore. Meglio concentrarsi sulle carte che sul cielo.',
    'Giorno {day}. Ogni passaporto che passa da questa fessura è una responsabilità di Stato.',
    'Spero che la bilancia funzioni a dovere oggi, Novak: girano voci di nuovi contrabbandieri.',
    'Avanti, Novak, tagliamo corto: ho tre ispezioni prima di mezzogiorno. Ecco gli ordini del Giorno {day}.',
    'Buongiorno, Ispettore. A {posting} oggi l\'aria sa di tempesta, in tutti i sensi.',
    'Ricordi sempre una cosa, Novak: chi guarda con pietà dimentica la firma del timbro.',
    'Giorno {day}. Il Comitato Centrale ci osserva più da vicino di quanto lei creda.',
    'Novak, tenga a portata di mano il regolamento: oggi basta una svista per rovinare la settimana.',
    'Ben sveglio, Ispettore. Da {posting} oggi non deve filtrare nemmeno una spilla fuori posto.',
    'Stamattina i camion militari sono passati alle sei. Segno che il Giorno {day} richiede disciplina.',
    'Buongiorno, Novak. Meno chiacchiere coi viaggiatori, più controlli incrociati sulle date.',
    'A {posting} i falsari diventano più furbi ogni settimana, Novak. Dimostri di esserlo di più.',
    'Giorno {day}. Il suo fascicolo è sulla mia scrivania: vediamo se oggi merita un encomio.',
    'Novak, si scaldi le mani: oggi i documenti arriveranno gelidi quanto la neve fuori.',
    'Nessuno sconto oggi a {posting}, Ispettore. La frontiera è l\'unico muro che ci tiene al sicuro.',
    'Buongiorno, Novak. Il turno {day} inizia adesso: legga ogni cifra due volte.',
    'Gloria a Valgravia, Novak. Che il Giorno {day} porti ordine, silenzio e zero sanzioni.'
  ],
  en: [
    'Good morning, Inspector Novak. Day {day} begins—let\'s update your directive ledger.',
    'Attention, Novak: fresh border orders for Day {day} at {posting}.',
    'Glory to Valgravia, Inspector Novak. Before calling the queue, note today\'s active rules.',
    'Shift {day} at {posting}, Novak. Keep sharp and cross-check every line in your book.',
    'Save the yawns, Novak. On Day {day} the Ministry expects surgical precision.',
    'Hope you slept well, Novak—today\'s queue at {posting} won\'t give you a breather.',
    'Day {day}. The Krasnograd dispatch arrived at 05:00 sharp: listen closely.',
    'Novak, headquarters reviewed {posting}\'s numbers yesterday. I want zero slips today.',
    'Freezing outside, Novak, yet duty knows no season. Here is Day {day}\'s briefing.',
    'See that crowd beyond the gate? On Day {day}, nobody crosses on charm alone.',
    'Stand straight, Inspector. Today\'s orders for {posting} carry the Undersecretary\'s seal.',
    'Good morning, Novak. Before the shift clock starts, memorize Day {day}\'s rules.',
    'The teleprinter ink is still wet, Novak. Directives at {posting} shifted again.',
    'Day {day} on the line. The weak quit; the loyal hold Booth 4.',
    'Novak, my morning at HQ already started badly. Don\'t make it worse with sloppy stamps.',
    'Check your ink pad, Novak: on Day {day} you\'ll be stamping plenty of denials.',
    'The guards outside are jittery this morning, Novak. Do your part without flinching.',
    'Glory to Valgravia. Day {day} at {posting} will test the entire division.',
    'Novak, I just hung up a furious call with the Ministry. Zero tolerance today.',
    'Another gray morning at {posting}, Inspector. Better watch the papers than the sky.',
    'Day {day}. Every passport sliding through that slot is a matter of State security.',
    'Hope your scale is accurate today, Novak—word is new smugglers are working the line.',
    'Let\'s make this quick, Novak: I have three inspections before noon. Day {day} orders:',
    'Good morning, Inspector. Feels like a storm brewing at {posting}, in more ways than one.',
    'Remember one rule, Novak: eyes clouded by pity miss forged dates.',
    'Day {day}. The Central Committee watches closer than you think.',
    'Keep the rulebook handy, Novak: one careless stamp ruins the whole week.',
    'Wide awake, Inspector? Not a single unauthorized pin slips past {posting} today.',
    'Military trucks rolled through at six. Means Day {day} demands iron discipline.',
    'Good morning, Novak. Less small talk with travelers, more cross-checking dates.',
    'Forgers at {posting} get cleverer every week, Novak. Prove you\'re sharper.',
    'Day {day}. Your file is sitting on my desk—let\'s see if you earn a commendation.',
    'Warm up your fingers, Novak: today\'s papers will arrive as cold as the snow outside.',
    'No favors at {posting} today, Inspector. This border is the only wall keeping order.',
    'Good morning, Novak. Shift {day} starts now—read every single digit twice.',
    'Glory to Valgravia, Novak. May Day {day} bring order, silence, and zero citations.'
  ]
};

// 3. Casual Supervisor <-> Inspector Novak back-and-forth micro-conversations (32 unique pairs!)
const SUP_BANTER = {
  it: [
    ['La macchinetta del caffè in caserma si è rotta di nuovo. Lei come si tiene sveglio qui dentro?', 'Con il freddo che passa da sotto la porta, supervisore. Funziona meglio del caffè.'],
    ['Ha sentito cosa è successo all\'ispettore dello Sportello 2? Trasferito al nord stanotte.', 'Non faccio domande, supervisore. Preferisco tenere gli occhi sui miei documenti.'],
    ['Sua moglie e suo figlio come stanno con questo gelo? Gli appartamenti di periferia sono ghiacciaie.', 'Tiriamo avanti, supervisore. Finché lo stipendio arriva in tempo, non ci lamentiamo.'],
    ['Ieri sera un ubriaco ha urlato slogan contro il muro davanti al Ministero. Gente senza cervello.', 'Qui alla sbarra basta tenere la mano vicina al pulsante d\'arresto, signore.'],
    ['A volte mi chiedo se chi sta in fila capisca quanto lavoro ci sia dietro un solo timbro.', 'Vedono solo una serranda e una faccia severa, supervisore. Non vedono le sanzioni.'],
    ['Il nuovo inchiostro rosso del Ministero macchia le dita per tre giorni. Guardi i miei polsini.', 'Almeno nessuno può dire che non abbiamo lavorato, supervisore.'],
    ['Stamattina ho contato almeno quaranta persone già alle sei. Che cosa sperano di trovare qui?', 'Un lavoro, un parente o un po\' di pace, signore. Ma le regole restano regole.'],
    ['Ho notato che la lampada della sua cabina sfarfalla. Vuole che apra una richiesta di manutenzione?', 'Se la apre oggi, l\'elettricista arriva a primavera. Me la cavo così, grazie.'],
    ['Dicono che i falsari di Ostrava usino carta rubata da una tipografia statale. Assurdo.', 'Me ne accorgo dal sigillo e dalle città di emissione, supervisore. Non passa nessuno.'],
    ['Sa che la mia prima assegnazione nel \'74 era un gabbiotto di legno senza nemmeno la stufa?', 'Allora devo considerarmi fortunato ad avere almeno il vetro blindato, signore.'],
    ['I giornalisti esteri continuano a scrivere che trattiamo i viaggiatori come numeri.', 'Se provassero a gestire cento persone in tre minuti con dieci regole diverse, cambierebbero idea.'],
    ['Ha mai avuto la tentazione di chiudere gli occhi davanti a un passaporto scaduto di un giorno?', 'La tentazione non paga l\'affitto, supervisore. Il regolamento sì.'],
    ['La mensa oggi serve zuppa di cavolo per il quarto giorno di fila. Anche lei ha lo stesso menu?', 'Mia moglie fa miracoli con le patate, supervisore. Non mi posso lamentare.'],
    ['Ieri un diplomatico ha preteso di saltare la fila urlando il nome del Ministro. Che arroganza.', 'Qui davanti al timbro siamo tutti uguali, signore... almeno finché i documenti reggono.'],
    ['Mi sembra leggermente più stanco del solito, Novak. Dorme abbastanza la notte?', 'Tra il turno e i conti di casa si dorme il giusto, supervisore. Sono lucido.'],
    ['Le guardie al cancello si lamentano che il vento taglia la faccia. Ma almeno si muovono!', 'Qui dentro non tira vento, ma dopo quattro ore non mi sento più i piedi.'],
    ['Qualcuno ha lasciato un volantino delle Lanterne sul parabrezza della mia auto stamattina.', 'Stanno diventando sfacciati, supervisore. Farò attenzione a chiunque passi di qui.'],
    ['Le confesso una cosa, Novak: tra tutti gli sportelli del settore, il suo è quello che mi fa dormire meglio.', 'Lo prendo come un complimento, supervisore. Cercherò di non deluderla.'],
    ['Ha visto il prezzo del carbone questa settimana? Persino al Ministero tengono i termosifoni al minimo.', 'Ho notato che stamattina tiene il cappotto abbottonato fino al collo, signore.'],
    ['Un tizio in coda giurava di essere cugino di un generale. Quando l\'ho guardato in faccia è scappato.', 'Di parenti dei generali qui ne passano almeno due a settimana, supervisore.'],
    ['La telescrivente ha sputato cinque correzioni prima dell\'alba. I burocrati di sopra non dormono mai.', 'Finché aggiornano il manuale in tempo, io eseguo, supervisore.'],
    ['Ogni tanto sento delle interferenze sulla radio di servizio. Anche sul suo interfono succede?', 'Ogni tanto gracchia, signore. Ma la voce dei viaggiatori si sente fin troppo bene.'],
    ['Mi raccomando i timbri dritti, Novak. Il nuovo archivista si lamenta persino dell\'inclinazione.', 'Se vuole può venire lui a timbrare con i guanti di lana, supervisore.'],
    ['I cani delle pattuglie erano agitati stanotte. Quando abbaiano così, di solito c\'è contrabbando in giro.', 'Terrò lo Scanner X pronto all\'uso per tutta la giornata, signore.'],
    ['Un collega mi ha chiesto se secondo me questo muro resterà in piedi tra dieci anni.', 'Io penso solo ad arrivare intero alla fine del turno di oggi, supervisore.'],
    ['Sembra che il Ministero voglia premiare lo sportello più efficiente del trimestre. Le interessa?', 'Se il premio è in Koroni e non in una stretta di mano, molto volentieri, signore.'],
    ['Ho trovato una vecchia foto di quando questa strada non aveva nemmeno la sbarra. Sembra un secolo fa.', 'I tempi cambiano in fretta, supervisore. Oggi contano solo i timbri.'],
    ['Se qualcuno cerca di allungarle una busta sotto il vetro, ricordi che le pareti hanno orecchie.', 'Ho gli occhi solo sui documenti, supervisore. Niente buste sul mio banco.'],
    ['Stamattina il treno merci da nord è passato con due ore di ritardo. Tutto il traffico è impazzito.', 'Allora aspettiamoci una valanga di lavoratori nervosi appena apro la coda.'],
    ['A casa mia mia madre dice che lavorare al confine indurisce il cuore. Lei che ne pensa, Novak?', 'Penso che indurisca soprattutto le nocche a furia di timbrare, signore.'],
    ['Ho dovuto firmare quaranta moduli solo per avere un nuovo rotolo di carta per le sanzioni.', 'Spero di non doverlo consumare oggi, supervisore.'],
    ['Tenga d\'occhio l\'orologio, Novak: il cambio guardia oggi è puntualissimo e non aspetta nessuno.', 'Ricevuto, supervisore. Farò scorrere la fila senza intoppi.']
  ],
  en: [
    ['The barracks coffee machine broke down again. How do you even stay awake in here?', 'The draft under the booth door, supervisor. Works better than coffee.'],
    ['Heard what happened to the Booth 2 inspector? Transferred up north overnight.', 'I don\'t ask questions, supervisor. I just keep my eyes on my papers.'],
    ['How are your wife and son holding up in this frost? Those outer flats are iceboxes.', 'We manage, supervisor. As long as the pay arrives on time, we don\'t complain.'],
    ['Last night a drunk shouted anti-wall slogans outside the Ministry. Brainless fools.', 'At this window, keeping a hand near the detain button handles that, sir.'],
    ['Sometimes I wonder if the queue realizes how much work sits behind one stamp.', 'They only see a steel shutter and a stern face, supervisor. Not the citations.'],
    ['The Ministry\'s new red ink stains fingers for three days. Look at my cuffs.', 'At least nobody can accuse us of idling, supervisor.'],
    ['Counted forty people waiting at six a.m. What do they even hope to find here?', 'Work, family, or a bit of peace, sir. Still, rules are rules.'],
    ['Noticed your booth lamp flickering. Want me to file a maintenance slip?', 'File it today and the electrician shows up in spring. I\'ll manage, thanks.'],
    ['Word is Ostrava forgers are using paper stolen from a state printshop. Unbelievable.', 'I catch them on the seals and issuing cities, supervisor. Nobody slips through.'],
    ['My first posting back in \'74 was a wooden shack without even a stove.', 'Then I\'ll count myself lucky to have armored glass, sir.'],
    ['Foreign reporters keep writing that we treat travelers like numbers.', 'Let them process a hundred people in three minutes under ten rules—they\'d change their tune.'],
    ['Ever tempted to look away from a passport expired by just one day?', 'Temptation doesn\'t pay the rent, supervisor. The rulebook does.'],
    ['Canteen\'s serving cabbage soup for the fourth day straight. Same menu at home?', 'My wife works miracles with potatoes, supervisor. No complaints.'],
    ['Yesterday a diplomat demanded to skip the line shouting the Minister\'s name. The nerve.', 'Everyone\'s equal in front of the stamp, sir... as long as their papers hold up.'],
    ['You look a bit worn down, Novak. Getting enough sleep?', 'Between the shift and household bills, just enough, supervisor. My head is clear.'],
    ['The gate guards complain the wind cuts like glass. At least they get to walk around!', 'No wind in here, sir, yet after four hours I can\'t feel my toes.'],
    ['Someone slipped a Lantern leaflet under my windshield wiper this morning.', 'They\'re getting bold, supervisor. I\'ll watch everyone who steps up.'],
    ['Between us, Novak: of all the booths in this sector, yours lets me sleep easiest.', 'I\'ll take that as a compliment, supervisor. I\'ll try not to disappoint.'],
    ['Seen coal prices this week? Even the Ministry keeps radiators turned down.', 'I noticed your coat is buttoned all the way to the chin today, sir.'],
    ['Some guy in line swore he was a general\'s cousin. Ran off the second I stared at him.', 'We get at least two "general\'s cousins" every week at this window, supervisor.'],
    ['The teleprinter spat out five revisions before dawn. Those upstairs clerks never sleep.', 'As long as the rulebook updates in time, I follow orders, supervisor.'],
    ['Been hearing static on the duty radio lately. Your intercom acting up too?', 'Crackles now and then, sir. Still hear the travelers\' excuses loud and clear.'],
    ['Keep your stamps straight, Novak. The new archivist even complains about crooked ink.', 'He\'s welcome to come stamp passports in wool gloves himself, supervisor.'],
    ['Patrol dogs were restless all night. When they bark like that, smugglers are nearby.', 'I\'ll keep the X-Ray Scanner warmed up all shift, sir.'],
    ['A colleague asked me if this wall will still be standing ten years from now.', 'I just focus on making it to the end of today\'s shift in one piece, supervisor.'],
    ['Ministry\'s talking about awarding the most efficient booth this quarter. Interested?', 'If the prize is in Koroni and not a handshake, gladly, sir.'],
    ['Found an old photo from when this road didn\'t even have a barrier. Feels like a century ago.', 'Times change fast, supervisor. Today only the stamps matter.'],
    ['If anyone slides an envelope under the glass, remember the walls have ears.', 'My eyes stay strictly on the documents, supervisor. No envelopes on my desk.'],
    ['Freight train from the north was two hours late. Whole border schedule is tangled.', 'Then we\'re in for a wave of irritable workers the moment I call the queue.'],
    ['My mother says working the border hardens a man\'s heart. What do you think, Novak?', 'Mostly hardens the knuckles from slamming stamps all day, sir.'],
    ['Had to sign forty forms just to get a fresh roll of citation paper.', 'Hopefully I won\'t be using any of it today, supervisor.'],
    ['Watch the clock, Novak: guard rotation is strictly on schedule and waits for no one.', 'Understood, supervisor. I\'ll keep the line moving smoothly.']
  ]
};

// 4. Closing exchanges when Inspector Novak stamps & returns Supervisor's pass (30 unique pairs!)
const SUP_APPROVE_EXCHANGES = {
  it: [
    ['Lasciapassare timbrato, supervisore. Buon giro di ispezione.', 'Gloria a Valgravia, Novak. Non mi faccia pentire della fiducia che le concedo.'],
    ['Ecco il suo passaporto, signore. Apro subito la coda.', 'Bene. Ogni errore finisce nel suo fascicolo: ricordi chi paga il suo stipendio.'],
    ['Tutto registrato, supervisore. Può procedere.', 'Ottimo. Tenga gli occhi sui sigilli: il Ministero non perdona la distrazione.'],
    ['Timbro apposto, supervisore. Inizio il turno.', 'Perfetto. Ci rivediamo stasera nei rapporti: che siano puliti come questa scrivania.'],
    ['Ecco a lei, signore. Sportello 4 operativo.', 'Gloria a Valgravia. E se sente voci sovversive in fila, usi il pulsante rosso senza esitare.'],
    ['Documenti in regola, supervisore. Buon lavoro anche a lei.', 'Non mi auguri buon lavoro, Novak: mi dia risultati. A più tardi.'],
    ['Fatto, supervisore. Nessuna discrepanza ovviamente.', 'Sarebbe stato un brutto giorno per lei trovarne una. Avanti col prossimo!'],
    ['Passaporto restituito, signore. Chiamo subito il primo viaggiatore.', 'Bene così. La frontiera non dorme e nemmeno chi controlla lei, Ispettore.'],
    ['Tutto a posto, supervisore. Ho annotato ogni direttiva.', 'Me lo auguro per lei e per la sua famiglia, Novak. Gloria a Valgravia.'],
    ['Timbrato e firmato, signore. A domani.', 'A domani, Novak... sempre che il turno di oggi fili liscio.'],
    ['Ecco il lasciapassare, supervisore. La sbarra è libera.', 'Veloce e disciplinato: è così che il Ministero vuole i suoi ispettori.'],
    ['Convalidato, signore. Pronti a far scorrere la fila.', 'Ricordi: velocità sì, ma mai a costo della sicurezza. Gloria a Valgravia!'],
    ['Tutto confermato, supervisore. Procedo coi controlli.', 'Bene. Passerò dietro il piazzale più tardi per vedere come lavora.'],
    ['Ecco i suoi documenti, signore. Giornata impegnativa oggi.', 'Ogni giornata è impegnativa quando si difende la Repubblica. Non molli.'],
    ['Lasciapassare approvato, supervisore. Buon rientro in sede.', 'Grazie, Novak. E tenga la serranda pronta se la folla si scalda.'],
    ['Timbro fresco, supervisore. Apro subito al pubblico.', 'Perfetto. Niente chiacchiere inutili e niente pietà per i falsari.'],
    ['Tutto in ordine, signore. Registro aggiornato.', 'Bene, Novak. Se oggi chiude senza sanzioni, una buona parola al Ministero la metto io.'],
    ['Ecco qui, supervisore. Inizio le verifiche.', 'Gloria a Valgravia. Che il suo timbro sia pesante quanto la legge!'],
    ['Fatto, signore. Può passare oltre la sbarra.', 'Molto bene. E non si lasci intenerire da chi piange davanti al vetro.'],
    ['Documenti approvati, supervisore. Resto in ascolto sull\'interfono.', 'Ottimo. In caso di emergenza, chiuda tutto e attenda le guardie.'],
    ['Passaporto timbrato, signore. Tutto chiaro.', 'Bene così, Ispettore. La disciplina di oggi è la pace di domani.'],
    ['Ecco il suo foglio, supervisore. Si copra bene là fuori.', 'Pensi a coprire le falle del confine, Novak, che al freddo ci penso io.'],
    ['Registrato, supervisore. Chiamo subito il primo della fila.', 'Vada pure. E controlli la bilancia: oggi sento puzza di contrabbando.'],
    ['Tutto vidimato, signore. Buon servizio.', 'Gloria a Valgravia, Novak. Si dimostri degno del posto che occupa.'],
    ['Ecco a lei, supervisore. Timbro nitido come richiesto.', 'Finalmente qualcuno che ascolta! Non rovini tutto col prossimo viaggiatore.'],
    ['Convalidato, supervisore. Iniziamo questa giornata.', 'Coraggio, Novak. Meno errori fa lei, meno scartoffie firmo io stasera.'],
    ['Lasciapassare pronto, signore. Nessun problema.', 'Bene. Se vede facce dal bollettino ricercati, prema ARRESTA prima che scappino.'],
    ['Timbro messo, supervisore. A dopo.', 'A dopo, Novak. Tenga alto l\'onore dello Sportello 4.'],
    ['Ecco i documenti, signore. Tutto memorizzato.', 'Lo vedremo dai conti di fine turno. Gloria a Valgravia!'],
    ['Approvato, supervisore. Si parte.', 'Bene, Ispettore. Che Valgravia possa contare su di lei anche oggi.']
  ],
  en: [
    ['Pass stamped, supervisor. Have a smooth inspection round.', 'Glory to Valgravia, Novak. Don\'t make me regret trusting you.'],
    ['Here is your passport, sir. Opening the queue now.', 'Good. Every slip lands in your file—remember who signs your paycheck.'],
    ['All logged, supervisor. You\'re cleared to proceed.', 'Good. Watch those seals—the Ministry never forgives carelessness.'],
    ['Stamped and cleared, supervisor. Starting the shift.', 'Fine. I\'ll see tonight\'s report—keep it as spotless as this desk.'],
    ['Here you go, sir. Booth 4 is operational.', 'Glory to Valgravia. Hear subversive talk in line? Hit the red button without blinking.'],
    ['Papers in order, supervisor. Good shift to you too.', 'Don\'t wish me a good shift, Novak—give me results. Later.'],
    ['Done, supervisor. No discrepancies, naturally.', 'Would\'ve been a bad morning for you if you\'d found one. Call the next!'],
    ['Passport returned, sir. Calling the first traveler now.', 'Good. The border never sleeps, and neither do the people watching you, Inspector.'],
    ['All set, supervisor. Every directive noted.', 'For your sake and your family\'s, I hope so, Novak. Glory to Valgravia.'],
    ['Stamped and signed, sir. See you tomorrow.', 'Tomorrow, Novak... provided today\'s shift goes cleanly.'],
    ['Here is your pass, supervisor. Barrier is clear.', 'Fast and disciplined—just how the Ministry likes its inspectors.'],
    ['Validated, sir. Ready to move the queue.', 'Remember: speed matters, never at the cost of security. Glory to Valgravia!'],
    ['All confirmed, supervisor. Beginning inspections.', 'Good. I\'ll swing past the courtyard later to see how you\'re holding up.'],
    ['Your papers, sir. Looks like a busy one today.', 'Every day is busy when defending the Republic. Stay sharp.'],
    ['Pass approved, supervisor. Safe return to HQ.', 'Thanks, Novak. Keep the shutter ready if the crowd gets rowdy.'],
    ['Fresh ink, supervisor. Opening to the public now.', 'Good. No idle chatter and zero mercy for forgers.'],
    ['All in order, sir. Ledger updated.', 'Good, Novak. Finish today with zero citations and I\'ll put in a word at HQ.'],
    ['Here you are, supervisor. Starting checks.', 'Glory to Valgravia. May your stamp fall as heavy as the law!'],
    ['Done, sir. You\'re clear past the gate.', 'Very well. Don\'t let anyone crying at the glass soften your hand.'],
    ['Papers approved, supervisor. Standing by on intercom.', 'Good. In an emergency, drop the shutter and wait for the guards.'],
    ['Passport stamped, sir. Crystal clear.', 'Well done, Inspector. Today\'s discipline is tomorrow\'s peace.'],
    ['Here\'s your pass, supervisor. Bundle up out there.', 'Focus on plugging border leaks, Novak—I\'ll handle the cold.'],
    ['Logged, supervisor. Calling the first in line.', 'Go ahead. And watch that scale—I smell smuggling today.'],
    ['All stamped, sir. Good duty.', 'Glory to Valgravia, Novak. Prove worthy of the post you hold.'],
    ['Here you go, supervisor. Crisp stamp as requested.', 'Finally someone who listens! Don\'t spoil it on the next traveler.'],
    ['Validated, supervisor. Let\'s begin the day.', 'Courage, Novak. Fewer mistakes from you mean less paperwork for me tonight.'],
    ['Pass ready, sir. No issues.', 'Good. Spot any face from the wanted list, hit DETAIN before they bolt.'],
    ['Stamped, supervisor. See you later.', 'Later, Novak. Keep Booth 4\'s record proud.'],
    ['Your documents, sir. All memorized.', 'Tonight\'s ledger will prove it. Glory to Valgravia!'],
    ['Approved, supervisor. Starting now.', 'Good, Inspector. Let Valgravia count on you again today.']
  ]
};

export function pickSupervisorGreetInspector(lang = 'it') {
  return pickNonRepeating('greet', INSP_GREETS[lang] || INSP_GREETS.it);
}

export function pickSupervisorOpener(day, postingName, lang = 'it') {
  const raw = pickNonRepeating('opener', SUP_OPENERS[lang] || SUP_OPENERS.it);
  if (!raw) return '';
  return raw.replace(/\{day\}/g, String(day)).replace(/\{posting\}/g, postingName || '');
}

export function pickSupervisorBanter(lang = 'it') {
  const pair = pickNonRepeating('banter', SUP_BANTER[lang] || SUP_BANTER.it);
  if (!pair) return null;
  return { sup: pair[0], insp: pair[1] };
}

export function pickSupervisorApproveExchange(lang = 'it') {
  const pair = pickNonRepeating('approve', SUP_APPROVE_EXCHANGES[lang] || SUP_APPROVE_EXCHANGES.it);
  if (!pair) return null;
  return { insp: pair[0], sup: pair[1] };
}
