// Expanded 17 Additional Random Border Events (24 total with the 7 core events in main.js!)
// Bilingual IT / EN with rich choices, courtyard animations, story stats, and emergency shutdowns.

export const EXTRA_EVENT_IDS = [
  'car_ram',
  'ministry_audit',
  'smuggler_balloon',
  'blizzard_freeze',
  'stray_dog',
  'foreign_press',
  'lost_child',
  'poison_gas',
  'diplomatic_convoy',
  'printer_jam',
  'lantern_flyers',
  'guard_bribe_ring',
  'tunnel_collapse',
  'medical_emergency',
  'sniper_scare',
  'counterfeit_ring',
  'radio_broadcast'
];

export function getExtraEventConfig(type, lang = 'it') {
  const it = lang === 'it';
  const defs = {
    car_ram: {
      duration: 13,
      tone: 'danger',
      onStart: 'siren_shake',
      title: it ? 'CAMION SFONDA LA SBARRA DEL CONFINE!' : 'TRUCK RAMMING THE BORDER GATE!',
      desc: it
        ? 'Un autocarro rubato accelera contro la sbarra! Blocca l\'accesso o riparati subito dietro la serranda!'
        : 'A stolen truck is charging straight at the barrier! Trigger the alarm spikes or drop your steel shutter!',
      actions: [
        { id: 'spikes', label: it ? '🚨 ATTIVA BLOCCO E GUARDIE (+20 Kr)' : '🚨 TRIGGER SPIKES & GUARDS (+20 Kr)', primary: true },
        { id: 'close_shutter', label: it ? '🛡 ABBASSA SERRANDA (CHIUDE GIORNATA)' : '🛡 DROP SHUTTER (CLOSES SHIFT)', primary: false }
      ]
    },
    ministry_audit: {
      duration: 18,
      tone: 'warn',
      title: it ? 'ISPEZIONE A SORPRESA DELL\'AUDIT!' : 'SURPRISE MINISTRY AUDIT!',
      desc: it
        ? 'Due ispettori del Ministero controllano a campione i registri di oggi allo Sportello #4!'
        : 'Two Ministry auditors demand an immediate spot-check of today\'s ledger at Booth #4!',
      actions: [
        { id: 'open_books', label: it ? '📋 MOSTRA I REGISTRI SUBITO' : '📋 SHOW LEDGER IMMEDIATELY', primary: true },
        { id: 'coffee', label: it ? '☕ OFFRI CAFFÈ E PRENDI TEMPO (-8s)' : '☕ OFFER COFFEE & STALL (-8s)', primary: false }
      ]
    },
    smuggler_balloon: {
      duration: 16,
      tone: 'warn',
      title: it ? 'MONGOLFIERA CLANDESTINA NEL CIELO!' : 'CLANDESTINE HOT-AIR BALLOON OVERHEAD!',
      desc: it
        ? 'Una mongolfiera artigianale con una famiglia a bordo sta sorvolando il muro tra le nuvole!'
        : 'A homemade hot-air balloon carrying a fleeing family is drifting over the wall through the clouds!',
      actions: [
        { id: 'report', label: it ? '🚨 SEGNALA ALLA CONTRAEREA (+20 Kr, +2 Lealtà)' : '🚨 REPORT TO AIR DEFENSE (+20 Kr, +2 Loyalty)', primary: true },
        { id: 'ignore', label: it ? '🙈 FINGI DI NON VEDERE (+2 Umanità)' : '🙈 LOOK AWAY (+2 Humanity)', primary: false }
      ]
    },
    blizzard_freeze: {
      duration: 17,
      tone: 'warn',
      title: it ? 'BUFERA GLACIALE: SBARRA BLOCCATA!' : 'ARCTIC SQUALL: BARRIER FROZEN SOLID!',
      desc: it
        ? 'Il ghiaccio improvviso ha bloccato il motore della sbarra stradale: la coda non può avanzare!'
        : 'Sudden black ice froze the gate motor solid—the checkpoint lane is completely jammed!',
      actions: [
        { id: 'heater', label: it ? '🔥 USA SBRINATORE ELETTRICO (-10 Kr)' : '🔥 USE ELECTRIC DE-ICER (-10 Kr)', primary: true },
        { id: 'manual', label: it ? '🔧 SBLOCCA A MANO (-12s, GRATIS)' : '🔧 PRY IT FREE MANUALLY (-12s, FREE)', primary: false }
      ]
    },
    stray_dog: {
      duration: 18,
      tone: 'warn',
      title: it ? 'CANE RANDAGIO NEL CORTILE!' : 'FREEZING STRAY DOG IN THE COURTYARD!',
      desc: it
        ? 'Un cane infreddolito ha superato la rete e guaisce vicino alla tua cabina sotto la neve.'
        : 'A shivering stray dog slipped under the fence and is whimpering outside your booth in the snow.',
      actions: [
        { id: 'feed', label: it ? '🥖 DONA IL TUO PANINO (-5 Kr, +2 Umanità)' : '🥖 SHARE YOUR LUNCH (-5 Kr, +2 Humanity)', primary: true },
        { id: 'shoo', label: it ? '🚨 FALLO CACCIARE DALLE GUARDIE (+5 Kr)' : '🚨 HAVE GUARDS CHASE IT (+5 Kr)', primary: false }
      ]
    },
    foreign_press: {
      duration: 17,
      tone: 'warn',
      title: it ? 'TROUPE TV ESTERA FILMA LO SPORTELLO!' : 'FOREIGN TV CREW FILMING BOOTH #4!',
      desc: it
        ? 'Giornalisti di Solennya stanno riprendendo la fila nel gelo e ti puntano un microfono!'
        : 'Reporters from Solennya are filming the freezing queue and thrust a microphone toward your window!',
      actions: [
        { id: 'loyal', label: it ? '🦅 ELOGIA IL MINISTERO (+15 Kr, +1 Lealtà)' : '🦅 PRAISE THE MINISTRY (+15 Kr, +1 Loyalty)', primary: true },
        { id: 'truth', label: it ? '💬 PARLA DELLE DIFFICOLTÀ (+2 Umanità)' : '💬 SPEAK HONESTLY (+2 Humanity)', primary: false },
        { id: 'expel', label: it ? '🚫 FALLI ALLONTANARE (+5 Kr)' : '🚫 ORDER THEM AWAY (+5 Kr)', primary: false }
      ]
    },
    lost_child: {
      duration: 16,
      tone: 'warn',
      title: it ? 'BAMBINO SMARRITO NELLA FOLLA!' : 'LOST CHILD CRYING IN THE QUEUE!',
      desc: it
        ? 'Un bimbo di sei anni si è perso nella calca del cortile e piange davanti alle transenne.'
        : 'A six-year-old boy got separated from his mother in the crowd and is sobbing by the railings.',
      actions: [
        { id: 'megaphone', label: it ? '📢 ANNUNCIO AL MEGAFONO (-8s, +10 Kr, +2 ♥)' : '📢 CALL OVER MEGAPHONE (-8s, +10 Kr, +2 ♥)', primary: true },
        { id: 'guards', label: it ? '🛡 AFFIDA ALLE GUARDIE (+5 Kr)' : '🛡 HAND TO GUARDS (+5 Kr)', primary: false }
      ]
    },
    poison_gas: {
      duration: 13,
      tone: 'danger',
      onStart: 'siren_shake',
      title: it ? 'FUGA DI GAS LACRIMOGENO AL VARCO!' : 'TEAR GAS CLOUD DRIFTING INTO BOOTH!',
      desc: it
        ? 'Una nube di gas lacrimogeno dagli scontri oltre il muro sta entrando nella cabina! Chiudi la serranda!'
        : 'A thick tear-gas cloud from clashes beyond the wall is flooding your booth! Drop the shutter!',
      actions: [
        { id: 'close_shutter', label: it ? '🛡 SIGILLA SERRANDA (+15 Kr)' : '🛡 SEAL STEEL SHUTTER (+15 Kr)', primary: true },
        { id: 'help_queue', label: it ? '💧 DISTRIBUISCI FAZZOLETTI (-10 Kr, +2 ♥)' : '💧 HAND OUT WET CLOTHS (-10 Kr, +2 ♥)', primary: false }
      ]
    },
    diplomatic_convoy: {
      duration: 16,
      tone: 'warn',
      title: it ? 'CONVOGLIO DIPLOMATICO BLINDATO!' : 'ARMORED DIPLOMATIC CONVOY!',
      desc: it
        ? 'Tre berline nere con bandierine d\'oro suonano il clacson chiedendo l\'apertura immediata della sbarra!'
        : 'Three black sedans flying gold flags honk relentlessly, demanding immediate barrier clearance!',
      actions: [
        { id: 'open_fast', label: it ? '🚧 APRI SUBITO LA SBARRA (+20 Kr)' : '🚧 OPEN GATE IMMEDIATELY (+20 Kr)', primary: true },
        { id: 'inspect', label: it ? '📋 ESIGI CONTROLLO (-8s, +15 Kr, +1 Lealtà)' : '📋 DEMAND CHECK (-8s, +15 Kr, +1 Loyalty)', primary: false }
      ]
    },
    printer_jam: {
      duration: 16,
      tone: 'warn',
      title: it ? 'INCEPPAMENTO STAMPANTE & TIMBRI!' : 'CITATION PRINTER & INK PAD JAM!',
      desc: it
        ? 'La carta della telescrivente si è incastrata nel rullo e il tampone d\'inchiostro perde olio!'
        : 'The teleprinter paper jammed inside the roller and the stamp pad is leaking ink across your desk!',
      actions: [
        { id: 'fix_self', label: it ? '🔧 RIPARA A MANO (-6s, GRATIS)' : '🔧 FIX IT YOURSELF (-6s, FREE)', primary: true },
        { id: 'tech', label: it ? '🛠 CHIAMA TECNICO (-10 Kr)' : '🛠 CALL TECHNICIAN (-10 Kr)', primary: false }
      ]
    },
    lantern_flyers: {
      duration: 16,
      tone: 'warn',
      title: it ? 'PIOGGIA DI VOLANTINI DELLE LANTERNE!' : 'LANTERN LEAFLETS RAINING OVER COURTYARD!',
      desc: it
        ? 'Centinaia di volantini clandestini contro il Muro volano dal tetto fin dentro lo Sportello #4!'
        : 'Hundreds of underground anti-wall leaflets flutter off the rooftops right onto your desk!',
      actions: [
        { id: 'burn', label: it ? '🔥 BRUCIALI SUBITO (+10 Kr, +1 Lealtà)' : '🔥 BURN THEM IMMEDIATELY (+10 Kr, +1 Loyalty)', primary: true },
        { id: 'keep', label: it ? '🏮 NASCONDINE UNO (+2 Lanterne)' : '🏮 POCKET ONE (+2 Lanterns)', primary: false }
      ]
    },
    guard_bribe_ring: {
      duration: 17,
      tone: 'warn',
      title: it ? 'PROPOSTA ILLECITA DI UNA GUARDIA!' : 'CORRUPT GUARD OFFERS A CUT!',
      desc: it
        ? 'Una guardia ti bisbiglia: "Un mercante ci offre 60 Kr per chiudere un occhio sul carico. Facciamo a metà?"'
        : 'A guard whispers: "A merchant offered 60 Kr to skip cargo inspection. Split it fifty-fifty?"',
      actions: [
        { id: 'report', label: it ? '⚖ RIFIUTA E SEGNALA (+15 Kr, +2 Lealtà)' : '⚖ REFUSE & REPORT (+15 Kr, +2 Loyalty)', primary: true },
        { id: 'take', label: it ? '💰 ACCETTA LA QUOTA (+30 Kr • RISCHIO!)' : '💰 TAKE YOUR CUT (+30 Kr • RISKY!)', primary: false }
      ]
    },
    tunnel_collapse: {
      duration: 15,
      tone: 'danger',
      onStart: 'blast_shake',
      title: it ? 'SCOSSA: CROLLO DI UN TUNNEL SOTTERRANEO!' : 'TREMOR: UNDERGROUND TUNNEL COLLAPSE!',
      desc: it
        ? 'L\'asfalto del cortile trema e si apre una crepa! Un tunnel clandestino sotto il muro è appena crollato!'
        : 'The courtyard concrete shudders and cracks! A secret tunnel beneath the border wall just collapsed!',
      actions: [
        { id: 'evacuate', label: it ? '🚪 EVACUA E CHIUDI VARCO (+15 Kr • FINE TURNO)' : '🚪 EVACUATE & CLOSE GATE (+15 Kr • ENDS SHIFT)', primary: true },
        { id: 'continue', label: it ? '⚒ CONTINUA TRA LE CREPE (+10 Kr, -8s)' : '⚒ KEEP WORKING (+10 Kr, -8s)', primary: false }
      ]
    },
    medical_emergency: {
      duration: 16,
      tone: 'warn',
      title: it ? 'MALORE GRAVE NELLA FILA AL GELO!' : 'ELDERLY TRAVELER COLLAPSES IN QUEUE!',
      desc: it
        ? 'Un anziano in attesa da ore si è accasciato nella neve tenendosi il petto! Serve aiuto subito!'
        : 'An elderly traveler waiting for hours just collapsed in the snow clutching their chest!',
      actions: [
        { id: 'ambulance', label: it ? '🚑 APRI VARCO E CHIAMA AMBULANZA (-10s, +10 Kr, +2 ♥)' : '🚑 OPEN GATE & CALL AMBULANCE (-10s, +10 Kr, +2 ♥)', primary: true },
        { id: 'stay', label: it ? '📋 RESTA ALLO SPORTELLO' : '📋 STAY AT YOUR POST', primary: false }
      ]
    },
    sniper_scare: {
      duration: 13,
      tone: 'danger',
      onStart: 'siren_shake',
      title: it ? 'ALLARME CECCHINO SUI TETTI!' : 'SNIPER ALERT ON OPPOSITE ROOFTOPS!',
      desc: it
        ? 'Un riflesso di mirino ottico sul palazzo di fronte! Abbassa subito la serranda per non fare da bersaglio!'
        : 'Scope glint spotted on the building across the border! Drop the steel shutter immediately for cover!',
      actions: [
        { id: 'close_shutter', label: it ? '🛡 ABBASSA SERRANDA (+20 Kr)' : '🛡 DROP STEEL SHUTTER (+20 Kr)', primary: true },
        { id: 'stay_put', label: it ? '😬 RESTA ESPOSTO (RISCHIO!)' : '😬 STAY EXPOSED (RISKY!)', primary: false }
      ]
    },
    counterfeit_ring: {
      duration: 17,
      tone: 'warn',
      title: it ? 'SOFFIATA: BANDA DI FALSARI IN FILA!' : 'TIP-OFF: FORGERY RING IN TODAY\'S QUEUE!',
      desc: it
        ? 'Un informatore segnala una banda di falsari in arrivo. Puoi avvisare la Sicurezza o girare la voce alle Lanterne.'
        : 'An informant tips you off about forgers in line. Alert State Security or quietly tip off the Lanterns?',
      actions: [
        { id: 'security', label: it ? '🛡 AVVISA LA SICUREZZA (+20 Kr, +1 Lealtà)' : '🛡 ALERT SECURITY (+20 Kr, +1 Loyalty)', primary: true },
        { id: 'lanterns', label: it ? '🏮 AVVISA LE LANTERNE (+25 Kr, +1 Lanterne)' : '🏮 TIP OFF LANTERNS (+25 Kr, +1 Lanterns)', primary: false }
      ]
    },
    radio_broadcast: {
      duration: 16,
      tone: 'warn',
      title: it ? 'INTERFERENZA RADIO PIRATA SULL\'INTERFONO!' : 'PIRATE RADIO HIJACKS BOOTH INTERCOM!',
      desc: it
        ? 'La voce di Radio Libera Valgravia risuona dagli altoparlanti del cortile incitando la folla alla libertà!'
        : 'Free Valgravia Pirate Radio blasts out of the courtyard speakers, urging the queue to stand up!',
      actions: [
        { id: 'cut', label: it ? '✂ STACCA SUBITO I CAVI (+10 Kr, +1 Lealtà)' : '✂ CUT THE WIRES (+10 Kr, +1 Loyalty)', primary: true },
        { id: 'listen', label: it ? '📻 LASCIA ASCOLTARE (+2 Lanterne, +1 ♥)' : '📻 LET THEM LISTEN (+2 Lanterns, +1 ♥)', primary: false }
      ]
    }
  };
  return defs[type] || null;
}

export function resolveExtraEvent(type, actionId, ctx) {
  const { state, lang, addCredits, overview, audio, desk, ui, shakeBooth, triggerEmergencyDayShutdown, checkAndUnlockMedals } = ctx;
  const it = lang === 'it';
  const msg = (mIt, mEn) => (it ? mIt : mEn);

  switch (type) {
    case 'car_ram':
      ctx.recordIncident?.('car_ram', actionId);
      audio.blastThud();
      shakeBooth();
      if (actionId === 'spikes') {
        overview.triggerEventVisual('car_ram', 'spikes');
        audio.sirenDetain();
        addCredits(20);
        if (state.story) state.story.loyalty += 1;
        desk.showBanner(msg('I chiodi stradali hanno fermato il camion a un metro dal cancello (+20 Kr)!', 'Road spikes stopped the truck inches from the gate (+20 Kr)!'), 'match');
        ui.showFloatingFeedback('+20 Kr 🚨', 'good');
      } else if (actionId === 'close_shutter') {
        overview.triggerEventVisual('car_ram', 'crash');
        addCredits(10);
        checkAndUnlockMedals('attack_saved');
        triggerEmergencyDayShutdown(msg('Il camion ha sfondato il cancello, ma la serranda ti ha protetto! Sportello chiuso per riparazioni.', 'The truck smashed the gate, but your shutter kept you safe! Booth closed for repairs.'));
      } else {
        overview.triggerEventVisual('car_ram', 'crash');
        addCredits(-20, true);
        triggerEmergencyDayShutdown(msg('Impatto devastante sul varco (-20 Kr)! Sportello chiuso d\'emergenza per oggi.', 'Devastating impact at the gate (-20 Kr)! Emergency shutdown for today.'));
      }
      return true;

    case 'ministry_audit':
      if (actionId === 'open_books') {
        const clean = state.citationsToday === 0 && (state.dayBribes || 0) === 0;
        if (clean) {
          audio.coinChime();
          addCredits(15);
          if (state.story) state.story.loyalty += 1;
          desk.showBanner(msg('Audit superato a pieni voti! Registri impeccabili (+15 Kr premio).', 'Audit passed with flying colors! Spotless ledger (+15 Kr bonus).'), 'match');
          ui.showFloatingFeedback('+15 Kr 📋', 'good');
        } else {
          audio.inspectMismatch();
          addCredits(-15, true);
          desk.showBanner(msg('L\'Audit ha rilevato irregolarità o sanzioni nel registro (-15 Kr multa)!', 'Auditors flagged irregularities or citations in your ledger (-15 Kr fine)!'), 'mismatch');
          ui.showFloatingFeedback('-15 Kr', 'bad');
        }
      } else {
        audio.buttonClick();
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 8);
        desk.showBanner(msg('Due tazze di caffè bollente li hanno distratti abbastanza da farti rimettere in ordine (-8s).', 'Two mugs of hot coffee distracted them long enough to tidy up (-8s).'), 'info');
      }
      return true;

    case 'smuggler_balloon':
      if (actionId === 'report') {
        audio.sirenDetain();
        addCredits(20);
        if (state.story) state.story.loyalty += 2;
        desk.showBanner(msg('I riflettori hanno intercettato la mongolfiera (+20 Kr, +2 Lealtà).', 'Searchlights intercepted the balloon (+20 Kr, +2 Loyalty).'), 'info');
        ui.showFloatingFeedback('+20 Kr 🚨', 'good');
      } else {
        audio.buttonClick();
        if (state.story) state.story.mercy += 2;
        desk.showBanner(msg('La mongolfiera sparisce libera oltre le nuvole (+2 Umanità).', 'The balloon drifts free beyond the clouds (+2 Humanity).'), 'match');
        ui.showFloatingFeedback('+2 ♥', 'good');
      }
      return true;

    case 'blizzard_freeze':
      if (actionId === 'heater') {
        audio.buttonClick();
        addCredits(-10, true);
        desk.showBanner(msg('Sbrinatore attivato: la sbarra riprende subito a funzionare (-10 Kr).', 'De-icer engaged: barrier back online immediately (-10 Kr).'), 'match');
      } else {
        audio.shutter();
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 12);
        desk.showBanner(msg('Hai sbloccato la sbarra a mani nude nel gelo risparmiando Koroni (-12s).', 'You pried the barrier free in the frost to save Koroni (-12s).'), 'info');
      }
      return true;

    case 'stray_dog':
      if (actionId === 'feed') {
        audio.coinChime();
        addCredits(-5, true);
        if (state.story) state.story.mercy += 2;
        desk.showBanner(msg('Il cane divora il panino scodinzolando: persino la fila sorride (-5 Kr, +2 Umanità).', 'The dog devours your sandwich wagging its tail—even the queue smiles (-5 Kr, +2 Humanity).'), 'match');
        ui.showFloatingFeedback('+2 ♥', 'good');
      } else {
        audio.buttonClick();
        addCredits(5);
        desk.showBanner(msg('Le guardie hanno allontanato il cane dal perimetro (+5 Kr).', 'Guards chased the stray off the checkpoint perimeter (+5 Kr).'), 'info');
      }
      return true;

    case 'foreign_press':
      if (actionId === 'loyal') {
        audio.coinChime();
        addCredits(15);
        if (state.story) state.story.loyalty += 1;
        desk.showBanner(msg('Il Ministero ha apprezzato la tua intervista televisiva (+15 Kr, +1 Lealtà)!', 'The Ministry praised your loyal TV interview (+15 Kr, +1 Loyalty)!'), 'match');
        ui.showFloatingFeedback('+15 Kr 🦅', 'good');
      } else if (actionId === 'truth') {
        audio.buttonClick();
        if (state.story) state.story.mercy += 2;
        desk.showBanner(msg('Le tue parole oneste faranno il giro del continente (+2 Umanità).', 'Your honest words will broadcast across the continent (+2 Humanity).'), 'info');
        ui.showFloatingFeedback('+2 ♥', 'good');
      } else {
        audio.buttonClick();
        addCredits(5);
        desk.showBanner(msg('Troupe scortata fuori dalla zona militare (+5 Kr).', 'TV crew escorted outside the restricted zone (+5 Kr).'), 'info');
      }
      return true;

    case 'lost_child':
      if (actionId === 'megaphone') {
        audio.megaphoneNext();
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 8);
        addCredits(10);
        if (state.story) state.story.mercy += 2;
        desk.showBanner(msg('La madre ha ritrovato il figlio in lacrime e ti ha lasciato 10 Kr di gratitudine (+2 Umanità)!', 'His tearful mother reunited with him and pressed 10 Kr into your hand (+2 Humanity)!'), 'match');
        ui.showFloatingFeedback('+10 Kr ♥', 'good');
      } else {
        audio.buttonClick();
        addCredits(5);
        desk.showBanner(msg('Le guardie hanno accompagnato il bambino al posto di polizia (+5 Kr).', 'Guards escorted the child to the security desk (+5 Kr).'), 'info');
      }
      return true;

    case 'poison_gas':
      ctx.recordIncident?.('poison_gas', actionId);
      overview.triggerEventVisual('poison_gas', 'resolve');
      if (actionId === 'close_shutter') {
        if (ui.shutterOpen) ui.setShutterOpen(false, true);
        audio.coinChime();
        addCredits(15);
        desk.showBanner(msg('Serranda sigillata in tempo! La nube tossica si disperde senza danni (+15 Kr).', 'Shutter sealed in time! The tear-gas cloud clears safely (+15 Kr).'), 'match');
        ui.showFloatingFeedback('+15 Kr 🛡', 'good');
      } else if (actionId === 'help_queue') {
        addCredits(-10, true);
        if (state.story) state.story.mercy += 2;
        desk.showBanner(msg('Hai aiutato i civili a respirare attraverso la nube (-10 Kr, +2 Umanità).', 'You helped civilians breathe through the cloud (-10 Kr, +2 Humanity).'), 'match');
        ui.showFloatingFeedback('+2 ♥', 'good');
      } else {
        addCredits(-15, true);
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 10);
        desk.showBanner(msg('Gas entrato in cabina! Tosse e spese mediche (-15 Kr, -10s).', 'Gas flooded the booth! Coughing fit & medical costs (-15 Kr, -10s).'), 'mismatch');
      }
      return true;

    case 'diplomatic_convoy':
      overview.triggerEventVisual('diplomatic_convoy', 'go');
      if (actionId === 'open_fast') {
        audio.coinChime();
        addCredits(20);
        desk.showBanner(msg('Il convoglio sfreccia oltre la sbarra lasciandoti una busta diplomatica (+20 Kr)!', 'The convoy speeds through, slipping you a diplomatic envelope (+20 Kr)!'), 'match');
        ui.showFloatingFeedback('+20 Kr ⚜', 'good');
      } else {
        audio.stamp(true);
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 8);
        addCredits(15);
        if (state.story) state.story.loyalty += 1;
        desk.showBanner(msg('Controllo rigoroso rispettato: encomio per disciplina (+15 Kr, +1 Lealtà).', 'Strict protocol upheld: commendation for discipline (+15 Kr, +1 Loyalty).'), 'match');
        ui.showFloatingFeedback('+15 Kr 🦅', 'good');
      }
      return true;

    case 'printer_jam':
      if (actionId === 'fix_self') {
        audio.buttonClick();
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 6);
        desk.showBanner(msg('Rullo sbloccato a mano con le dita sporche d\'inchiostro (-6s).', 'Roller cleared by hand with ink-stained fingers (-6s).'), 'info');
      } else {
        audio.coinChime();
        addCredits(-10, true);
        desk.showBanner(msg('Il tecnico ha sostituito il rullo in un lampo (-10 Kr).', 'Technician swapped the roller in seconds (-10 Kr).'), 'info');
      }
      return true;

    case 'lantern_flyers':
      if (actionId === 'burn') {
        audio.buttonClick();
        addCredits(10);
        if (state.story) state.story.loyalty += 1;
        desk.showBanner(msg('Volantini distrutti prima dell\'arrivo del supervisore (+10 Kr, +1 Lealtà).', 'Leaflets burned before the supervisor arrived (+10 Kr, +1 Loyalty).'), 'match');
        ui.showFloatingFeedback('+10 Kr 🦅', 'good');
      } else {
        audio.paperRustle();
        if (state.story) state.story.lantern += 2;
        desk.showBanner(msg('Hai nascosto un volantino delle Lanterne in tasca (+2 Lanterne).', 'You quietly pocketed a Lantern leaflet (+2 Lanterns).'), 'info');
        ui.showFloatingFeedback('+2 🏮', 'info');
      }
      return true;

    case 'guard_bribe_ring':
      if (actionId === 'report') {
        audio.coinChime();
        addCredits(15);
        if (state.story) state.story.loyalty += 2;
        desk.showBanner(msg('Guardia corrotta arrestata! Premio integrità (+15 Kr, +2 Lealtà).', 'Corrupt guard arrested! Integrity bonus (+15 Kr, +2 Loyalty).'), 'match');
        ui.showFloatingFeedback('+15 Kr ⚖', 'good');
      } else if (actionId === 'take') {
        if (Math.random() < 0.72) {
          audio.coinChime();
          addCredits(30);
          if (state.story) state.story.bribesTaken = (state.story.bribesTaken || 0) + 1;
          desk.showBanner(msg('Nessuno ha notato lo scambio: 30 Kr puliti in tasca!', 'Nobody noticed the handoff: 30 Kr straight into your pocket!'), 'match');
          ui.showFloatingFeedback('+30 Kr 💰', 'good');
        } else {
          audio.inspectMismatch();
          addCredits(-25, true);
          desk.showBanner(msg('Trappola degli Affari Interni! Multa pesante (-25 Kr)!', 'Internal Affairs sting! Heavy penalty (-25 Kr)!'), 'mismatch');
          ui.showFloatingFeedback('-25 Kr', 'bad');
        }
      } else {
        desk.showBanner(msg('Hai ignorato la proposta e la guardia si è allontanata.', 'You ignored the offer and the guard walked away.'), 'info');
      }
      return true;

    case 'tunnel_collapse':
      ctx.recordIncident?.('tunnel_collapse', actionId);
      audio.blastThud();
      shakeBooth();
      overview.triggerExplosion(230, 118);
      if (actionId === 'evacuate') {
        addCredits(15);
        triggerEmergencyDayShutdown(msg('Cortile evacuato in sicurezza dopo il crollo del tunnel (+15 Kr). Turno chiuso per verifiche.', 'Courtyard safely evacuated after tunnel collapse (+15 Kr). Shift closed for inspection.'));
      } else {
        addCredits(10);
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 8);
        desk.showBanner(msg('Gli ingegneri hanno messo in sicurezza le crepe: continui il turno (+10 Kr, -8s).', 'Engineers braced the cracks so you can keep working (+10 Kr, -8s).'), 'info');
      }
      return true;

    case 'medical_emergency':
      if (actionId === 'ambulance') {
        overview.triggerEventVisual('medical_emergency', 'ambulance');
        audio.sirenDetain();
        if (state.mode === 'campaign') state.timeLeft = Math.max(5, state.timeLeft - 10);
        addCredits(10);
        if (state.story) state.story.mercy += 2;
        desk.showBanner(msg('L\'ambulanza ha salvato l\'anziano in tempo (+10 Kr, +2 Umanità)!', 'The ambulance saved the elderly traveler in time (+10 Kr, +2 Humanity)!'), 'match');
        ui.showFloatingFeedback('+10 Kr ♥', 'good');
      } else {
        audio.buttonClick();
        desk.showBanner(msg('Sei rimasto al tuo posto mentre altri cittadini soccorrevano l\'anziano.', 'You stayed at your post while bystanders helped the traveler.'), 'warn');
      }
      return true;

    case 'sniper_scare':
      ctx.recordIncident?.('sniper_scare', actionId);
      if (actionId === 'close_shutter') {
        overview.triggerEventVisual('sniper_scare', 'clear');
        if (ui.shutterOpen) ui.setShutterOpen(false, true);
        audio.coinChime();
        addCredits(20);
        checkAndUnlockMedals('attack_saved');
        desk.showBanner(msg('Serranda abbassata al volo! Le pattuglie hanno neutralizzato il cecchino (+20 Kr).', 'Shutter slammed shut in time! Patrols neutralized the sniper (+20 Kr).'), 'match');
        ui.showFloatingFeedback('+20 Kr 🛡', 'good');
      } else {
        overview.triggerEventVisual('sniper_scare', 'shot');
        audio.blastThud();
        shakeBooth();
        addCredits(-20, true);
        desk.showBanner(msg('Un proiettile ha scheggiato il vetro blindato! Spese riparazione (-20 Kr).', 'A bullet cracked the armored glass! Repair cost (-20 Kr).'), 'mismatch');
        ui.showFloatingFeedback('-20 Kr', 'bad');
      }
      return true;

    case 'counterfeit_ring':
      if (actionId === 'security') {
        audio.coinChime();
        addCredits(20);
        if (state.story) state.story.loyalty += 1;
        desk.showBanner(msg('La Sicurezza ha arrestato i falsari fuori dalla fila (+20 Kr, +1 Lealtà)!', 'Security arrested the forgers outside the queue (+20 Kr, +1 Loyalty)!'), 'match');
        ui.showFloatingFeedback('+20 Kr 🛡', 'good');
      } else {
        audio.coinChime();
        addCredits(25);
        if (state.story) state.story.lantern += 1;
        desk.showBanner(msg('Le Lanterne hanno ringraziato per la soffiata (+25 Kr, +1 Lanterne).', 'The Lanterns thanked you for the tip-off (+25 Kr, +1 Lanterns).'), 'info');
        ui.showFloatingFeedback('+25 Kr 🏮', 'good');
      }
      return true;

    case 'radio_broadcast':
      if (actionId === 'cut') {
        audio.buttonClick();
        addCredits(10);
        if (state.story) state.story.loyalty += 1;
        desk.showBanner(msg('Trasmissione pirata interrotta all\'istante (+10 Kr, +1 Lealtà).', 'Pirate broadcast cut off immediately (+10 Kr, +1 Loyalty).'), 'match');
        ui.showFloatingFeedback('+10 Kr 🦅', 'good');
      } else {
        audio.paperRustle();
        if (state.story) {
          state.story.lantern += 2;
          state.story.mercy += 1;
        }
        desk.showBanner(msg('I cittadini in fila ascoltano in silenzio con gli occhi lucidi (+2 Lanterne, +1 Umanità).', 'Travelers in the queue listen quietly with shining eyes (+2 Lanterns, +1 Humanity).'), 'info');
        ui.showFloatingFeedback('+2 🏮', 'info');
      }
      return true;

    default:
      return false;
  }
}

// ==================== MORNING NEWSPAPER ATTACK CLIPPING ====================
// Builds a dedicated press clipping box for the morning newspaper after an attack/incident,
// keeping all regular daily headlines and articles completely intact.
export function buildAttackClipping(incident, lang = 'it') {
  if (!incident || !incident.type) return null;
  const it = lang === 'it';
  const day = incident.day || 1;
  const posting = it
    ? (incident.postingIt || 'Posto di Blocco #4')
    : (incident.postingEn || 'Checkpoint #4');
  const out = incident.outcome || 'timeout';

  const badge = it ? '✂ RITAGLIO DI CRONACA • ATTENTATO AL CONFINE' : '✂ PRESS CLIPPING • BORDER ATTACK REPORT';
  const meta = it ? `GIORNO ${day} • ${posting.toUpperCase()}` : `DAY ${day} • ${posting.toUpperCase()}`;

  const table = {
    terror_attack: {
      close_shutter: {
        headline: it
          ? 'ATTENTATO ALLO SPORTELLO #4: LA SERRANDA BLINDATA SALVA L\'ISPETTORE'
          : 'BOMBING AT BOOTH #4: ARMORED SHUTTER SAVES INSPECTOR',
        body: it
          ? `Un ordigno ad alto potenziale è esploso ieri davanti a ${posting}, costringendo alla chiusura immediata del valico per l'intera giornata. Grazie alla prontezza dell'ispettore nel sigillare la serranda d'acciaio non si registrano vittime in cabina; i genieri del Ministero hanno lavorato tutta la notte per riaprire il passaggio.`
          : `A high-explosive device detonated yesterday outside ${posting}, forcing an immediate full-day shutdown of the crossing. Thanks to the inspector's quick reflexes sealing the steel shutter, no casualties occurred inside the booth; Ministry engineers worked overnight to reopen the lane.`
      },
      guards: {
        headline: it
          ? 'ATTENTATO AL VARCO: UNA GUARDIA CADE PER FERMARE L\'ATTENTATORE'
          : 'CHECKPOINT BOMBING: SECURITY GUARD FALLS STOPPING ATTACKER',
        body: it
          ? `Lutto tra le forze di sicurezza dopo l'attentato di ieri a ${posting}. Un agente si è lanciato contro l'esplosivo per proteggere la cabina #4, perdendo la vita sul posto. Lo sportello è rimasto chiuso fino all'alba; il Ministero ha proclamato onori militari e controlli rafforzati.`
          : `Mourning grips State Security after yesterday's attack at ${posting}. An officer threw himself at the attacker to shield Booth #4 and died on the scene. The checkpoint remained sealed until dawn; the Ministry announced military honors and tightened security.`
      },
      default: {
        headline: it
          ? 'ESPLOSIONE DEVASTANTE AL CONFINE: SPORTELLO #4 DANNEGGIATO E CHIUSO'
          : 'DEVASTATING BLAST AT BORDER: BOOTH #4 DAMAGED AND CLOSED',
        body: it
          ? `Una violenta deflagrazione ha colpito ieri ${posting}, ferendo una guardia di servizio e danneggiando la struttura dello Sportello #4. Il traffico di frontiera è stato sospeso d'urgenza fino a questa mattina. Le autorità attribuiscono l'attacco a cellule estremiste oltreconfine.`
          : `A violent blast struck ${posting} yesterday, wounding a duty guard and damaging Booth #4. Border traffic was suspended under emergency lockdown until this morning. Authorities blame extremist cells operating across the frontier.`
      }
    },
    attack: {
      close_shutter: {
        headline: it
          ? 'LANCIO DI GRANATA CONTRO LO SPORTELLO #4: NESSUNA VITTIMA'
          : 'GRENADE HURLED AT BOOTH #4: NO CASUALTIES REPORTED',
        body: it
          ? `Un ignoto ha scagliato un ordigno verso la cabina di controllo di ${posting} durante il turno di ieri. La chiusura fulminea della serranda blindata ha respinto le schegge, permettendo alle guardie di mettere in sicurezza il piazzale senza interrompere il servizio.`
          : `An unknown assailant hurled an explosive toward the inspection booth at ${posting} during yesterday's shift. A split-second shutter drop deflected the shrapnel, allowing guards to secure the courtyard without halting operations.`
      },
      default: {
        headline: it
          ? 'ORDIGNO ESPLODE ALLA CABINA #4: PAURA TRA I VIAGGIATORI'
          : 'EXPLOSIVE STRIKES BOOTH #4: PANIC AMONG QUEUE TRAVELERS',
        body: it
          ? `Un attacco con granata ha seminato il panico ieri a ${posting}, scheggiando il vetro blindato dello Sportello #4. L'ispettore ha riportato lievi escoriazioni ma ha ripreso servizio oggi tra imponenti misure di sicurezza.`
          : `A grenade attack sparked panic yesterday at ${posting}, cracking the armored glass of Booth #4. The inspector sustained minor scrapes and returned to duty this morning under heavy guard.`
      }
    },
    guard_ambush: {
      medic: {
        headline: it
          ? 'IMBOSCATA ARMATA AL VALICO: GUARDIA FERITA SALVATA IN EXTREMIS'
          : 'ARMED AMBUSH AT BORDER: WOUNDED GUARD SAVED IN TIME',
        body: it
          ? `Colpi d'arma da fuoco hanno squarciato il silenzio ieri a ${posting}, colpendo una guardia di pattuglia. Il tempestivo intervento dei soccorsi chiamati dallo Sportello #4 ha permesso di stabilizzare l'agente, ora ricoverato fuori pericolo.`
          : `Gunfire shattered the silence yesterday at ${posting}, striking a patrolling officer. Rapid medical dispatch called from Booth #4 stabilized the guard, who is now recovering in stable condition.`
      },
      lockdown: {
        headline: it
          ? 'AGGUATO MORTALE ALLA SICUREZZA: VALICO SIGILLATO PER LUTTO'
          : 'DEADLY AMBUSH ON SECURITY: CROSSING SEALED AFTER FATALITY',
        body: it
          ? `Un'imboscata improvvisa ha strappato ieri la vita a un agente di guardia presso ${posting}. Lo sportello è stato sigillato per emergenza fino a stamane, mentre reparti speciali setacciano i quartieri limitrofi.`
          : `A sudden ambush claimed the life of a border guard yesterday at ${posting}. The booth was locked down until this morning while special units sweep surrounding districts.`
      },
      default: {
        headline: it
          ? 'SPARI CONTRO LE GUARDIE AL CONFINE: CAOS NEL PIAZZALE'
          : 'GUNFIRE TARGETS BORDER GUARDS: CHAOS IN COURTYARD',
        body: it
          ? `Momenti di terrore ieri a ${posting} quando ignoti hanno aperto il fuoco contro la pattuglia di confine. L'attacco ha causato feriti e pesanti ritardi nelle operazioni doganali; da oggi raddoppia la scorta armata.`
          : `Moments of terror unfolded yesterday at ${posting} when gunmen opened fire on the border patrol. The attack caused injuries and severe delays; armed escorts have been doubled starting today.`
      }
    },
    citizen_revolt: {
      close_day: {
        headline: it
          ? 'RIVOLTA AL CONFINE: LA FOLLA COSTRINGE ALLA CHIUSURA LO SPORTELLO'
          : 'BORDER UPRISING: CROWD FORCES EARLY CHECKPOINT SHUTDOWN',
        body: it
          ? `Centinaia di cittadini esasperati hanno preso d'assalto le transenne di ${posting}, costringendo la direzione a sospendere il turno e chiudere la sbarra fino a questa mattina. Il Ministero parla di "agitatori stranieri".`
          : `Hundreds of furious citizens surged against the railings at ${posting}, forcing management to suspend the shift and close the gate until this morning. The Ministry blames "foreign agitators."`
      },
      force: {
        headline: it
          ? 'TUMULTI ALLA BARRIERA: LA SICUREZZA DISPERDE I RIVOLTOSI'
          : 'CLASHES AT THE BARRIER: SECURITY DISPERSES RIOTERS',
        body: it
          ? `Scontri accesi sono esplosi ieri nella coda di ${posting}. Su richiesta dello Sportello #4, le guardie hanno disperso i manifestanti ristabilendo l'ordine con la forza; diversi fermi sono stati convalidati nella notte.`
          : `Fierce clashes erupted yesterday in the queue at ${posting}. Called in from Booth #4, security squads dispersed the crowd by force; several arrests were confirmed overnight.`
      },
      default: {
        headline: it
          ? 'TENSIONE ALLE STELLE IN FILA: SFIORATA LA RIVOLTA AL VALICO'
          : 'SKY-HIGH TENSION IN QUEUE: BORDER RIOT NARROWLY AVERTED',
        body: it
          ? `Una protesta spontanea ha bloccato per diversi minuti il cortile di ${posting}. L'intervento al megafono dallo Sportello #4 ha evitato il peggio, ma l'aria al confine resta incandescente.`
          : `A spontaneous protest halted the courtyard at ${posting} for several tense minutes. Megaphone appeals from Booth #4 prevented bloodshed, though the border atmosphere remains volatile.`
      }
    },
    car_ram: {
      spikes: {
        headline: it
          ? 'ATTENTATO CON CAMION-ARIETE SVENTATO DAI CHIODI STRADALI'
          : 'TRUCK-RAMMING ATTACK FOILED BY ROAD SPIKES',
        body: it
          ? `Un autocarro rubato lanciato a tutta velocità contro la sbarra di ${posting} è stato fermato ieri a un metro dal varco grazie ai chiodi stradali attivati dallo Sportello #4. L'autista è stato tratto in arresto.`
          : `A stolen truck barreling toward the barrier at ${posting} was halted inches from the gate yesterday by road spikes triggered from Booth #4. The driver is now in custody.`
      },
      default: {
        headline: it
          ? 'CAMION SFONDA LA SBARRA DEL CONFINE: VARCO CHIUSO PER RIPARAZIONI'
          : 'TRUCK SMASHES BORDER BARRIER: CROSSING CLOSED FOR REPAIRS',
        body: it
          ? `Un violento sfondamento con autocarro ha divelto ieri la sbarra di ${posting}, costringendo alla chiusura immediata del turno. Gli operai hanno ripristinato il meccanismo nella notte tra rigorose misure di controllo.`
          : `A violent truck ramming tore through the barrier at ${posting} yesterday, forcing an immediate shift shutdown. Crews restored the gate mechanism overnight under tight guard.`
      }
    },
    poison_gas: {
      close_shutter: {
        headline: it
          ? 'ATTACCO CON GAS LACRIMOGENO AL VALICO: CABINA SIGILLATA IN TEMPO'
          : 'TEAR-GAS ATTACK AT CROSSING: BOOTH SEALED IN TIME',
        body: it
          ? `Una densa nube di gas irritante proveniente dagli scontri oltre il muro ha investito ieri ${posting}. L'ispettore ha sigillato la serranda evitando intossicazioni; la coda ha subito brevi rallentamenti.`
          : `A dense cloud of irritant gas from clashes beyond the wall swept across ${posting} yesterday. The inspector sealed the shutter to avoid exposure; the queue faced brief delays.`
      },
      default: {
        headline: it
          ? 'NUBE TOSSICA INVADE IL CORTILE DEL CONFINE: DISAGI E SOCCORSI'
          : 'GAS CLOUD FLOODS BORDER COURTYARD: MEDICS DISPATCHED',
        body: it
          ? `Gas lacrimogeni lanciati oltre il muro hanno avvolto ieri il piazzale di ${posting}, causando malori tra i viaggiatori e il personale di cabina. Le autorità indagano sull'origine del lancio.`
          : `Tear gas lobbed over the wall engulfed the courtyard of ${posting} yesterday, causing breathing distress among travelers and booth staff. Authorities are investigating the source.`
      }
    },
    sniper_scare: {
      close_shutter: {
        headline: it
          ? 'CECCHINO SUI TETTI DEL CONFINE NEUTRALIZZATO DALLE PATTUGLIE'
          : 'ROOFTOP SNIPER AT BORDER NEUTRALIZED BY PATROLS',
        body: it
          ? `Attimi di gelo ieri a ${posting} quando un tiratore appostato oltre il confine ha preso di mira lo Sportello #4. L'abbassamento immediato della serranda ha salvato l'ispettore mentre le pattuglie neutralizzavano la minaccia.`
          : `Chilling moments struck ${posting} yesterday as a rooftop gunman across the frontier targeted Booth #4. Dropping the steel shutter saved the inspector while patrols neutralized the threat.`
      },
      default: {
        headline: it
          ? 'COLPO DI CECCHINO SCHEGGIA IL VETRO BLINDATO DELLO SPORTELLO #4'
          : 'SNIPER ROUND CRACKS ARMORED GLASS AT BOOTH #4',
        body: it
          ? `Un proiettile sparato dai tetti opposti ha centrato ieri il vetro blindato di ${posting}, sfiorando l'ispettore di turno. Il vetro è stato sostituito nella notte e i tetti sono ora presidiati dall'esercito.`
          : `A rifle round fired from opposite rooftops struck the armored glass at ${posting} yesterday, narrowly missing the duty inspector. The pane was replaced overnight and rooftops are now under military watch.`
      }
    },
    tunnel_collapse: {
      evacuate: {
        headline: it
          ? 'CROLLA TUNNEL CLANDESTINO SOTTO IL MURO: EVACUATO IL PIAZZALE'
          : 'SECRET TUNNEL COLLAPSES UNDER WALL: COURTYARD EVACUATED',
        body: it
          ? `Un boato sotterraneo ha aperto profonde crepe ieri nell'asfalto di ${posting}, rivelando un tunnel di contrabbando crollato sotto il confine. Il turno è stato chiuso in anticipo per consentire la messa in sicurezza.`
          : `An underground rumble opened deep cracks in the tarmac at ${posting} yesterday, exposing a collapsed smuggling tunnel beneath the wall. The shift closed early for structural stabilization.`
      },
      default: {
        headline: it
          ? 'SCOSSA E CREPE AL CONFINE: SCOPERTO TUNNEL SOTTERRANEO CROLLATO'
          : 'TREMOR CRACKS COURTYARD: COLLAPSED UNDERGROUND TUNNEL FOUND',
        body: it
          ? `Il cedimento di un cunicolo clandestino ha fatto tremare ieri il cortile di ${posting}. Nonostante le crepe, i genieri hanno puntellato la carreggiata permettendo la prosecuzione dei controlli.`
          : `The collapse of a clandestine tunnel shook the courtyard of ${posting} yesterday. Despite cracks in the concrete, engineers braced the lane so inspections could continue.`
      }
    }
  };

  const entry = table[incident.type];
  if (!entry) return null;
  const variant = entry[out] || entry.default;
  if (!variant) return null;

  return {
    badge,
    meta,
    headline: variant.headline,
    body: variant.body
  };
}
