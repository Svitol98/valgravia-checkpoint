// Interactive Evening Home Cutscenes with the Novak Family (Anna, Lukas, Zofia & Inspector Jan)
// Renders a live illustrated 1982 apartment scene reflecting apartment class, purchased home goods,
// and reacts directly to what happened during today's border shift!

import { getLang } from './i18n.js';
import { audio } from './audio.js';

const _usedGeneral = new Set();

function pickGeneralIdx(len) {
  const avail = [];
  for (let i = 0; i < len; i++) {
    if (!_usedGeneral.has(i)) avail.push(i);
  }
  const pool = avail.length > 0 ? avail : ( _usedGeneral.clear(), Array.from({ length: len }, (_, i) => i) );
  const idx = pool[Math.floor(Math.random() * pool.length)];
  _usedGeneral.add(idx);
  return idx;
}

const SPEAKER_META = {
  jan:   { nameIt: 'JAN (TU)',   nameEn: 'JAN (YOU)', color: '#d4aa57', pitch: 112 },
  anna:  { nameIt: 'ANNA',       nameEn: 'ANNA',      color: '#e69b8a', pitch: 235 },
  lukas: { nameIt: 'LUKAS',      nameEn: 'LUKAS',     color: '#8fd19e', pitch: 295 },
  zofia: { nameIt: 'ZOFIA',      nameEn: 'ZOFIA',     color: '#b8b0d9', pitch: 190 }
};

function buildHomeScript(state, daySummary, expenses, lang) {
  const it = lang === 'it';
  const inc = state?.story?.lastIncident;
  const incidentToday = inc && inc.day === state.day ? inc : null;
  const upg = state?.upgrades || {};
  const fam = state?.family || [];
  const annaAlive = fam[0]?.alive !== false;
  const lukasAlive = fam[1]?.alive !== false;
  const zofiaAlive = fam[2]?.alive !== false;

  const filterAlive = (lines) =>
    lines.filter(([who]) => {
      if (who === 'anna' && !annaAlive) return false;
      if (who === 'lukas' && !lukasAlive) return false;
      if (who === 'zofia' && !zofiaAlive) return false;
      return true;
    });

  // 1. Reaction to an attack/incident that happened TODAY!
  if (incidentToday) {
    const tType = incidentToday.type;
    if (tType === 'terror_attack' || tType === 'attack') {
      return {
        title: it ? 'SERA IN FAMIGLIA — DOPO L\'ATTENTATO' : 'EVENING AT HOME — AFTER THE ATTACK',
        lines: filterAlive(it ? [
          ['anna', 'Jan! Grazie al cielo sei intero! Alla radio hanno parlato dell\'esplosione allo Sportello 4... avevo il cuore in gola!'],
          ['jan', 'Tranquilla Anna, sono qui. Ho abbassato la serranda blindata e ho seguito il protocollo.'],
          ['lukas', 'Papà, è vero che è esplosa una bomba vicino alla tua cabina? I miei compagni ne parlavano già fuori da scuola!'],
          ['jan', 'È stata solo tanta paura, Lukas. Le pareti d\'acciaio reggono bene, promesso.'],
          ['zofia', 'Ogni inverno questo confine diventa più pericoloso... mangia la zuppa calda, figliolo, ti tremano ancora le mani.']
        ] : [
          ['anna', 'Jan! Thank heavens you\'re in one piece! Radio said there was a blast at Booth 4... my heart nearly stopped!'],
          ['jan', 'Easy, Anna, I\'m right here. I dropped the steel shutter and followed protocol.'],
          ['lukas', 'Dad, did a bomb really go off right by your booth? Kids were already talking about it outside school!'],
          ['jan', 'Mostly smoke and noise, Lukas. Those steel walls are thick, I promise.'],
          ['zofia', 'Every winter that border grows darker... eat your hot soup, son, your hands are still shaking.']
        ])
      };
    }
    if (tType === 'car_ram') {
      return {
        title: it ? 'SERA IN FAMIGLIA — IL CAMION ALLA FRONTIERA' : 'EVENING AT HOME — THE TRUCK AT THE GATE',
        lines: filterAlive(it ? [
          ['anna', 'I vicini dicono che un camion rubato ha cercato di sfondare il tuo cancello d\'acciaio! Ma sei impazzito a restare lì?'],
          ['jan', 'Era il mio turno, Anna. Se non blocco io quel varco, chi lo fa?'],
          ['lukas', 'Che forte papà! Hai visto davvero un camion lanciato a tutta velocità contro il cancello?!'],
          ['anna', 'Lukas, non è un gioco! Tuo padre rischiava di farsi male sul serio!'],
          ['jan', 'Domani avranno già riparato tutto. Adesso pensiamo solo alla cena.']
        ] : [
          ['anna', 'Neighbors say a stolen truck tried to ram right through your steel gate! How did you stay calm in there?'],
          ['jan', 'It was my shift, Anna. If I don\'t hold that gate, who will?'],
          ['lukas', 'Whoa Dad! Did a real truck really charge straight at the border gate?!'],
          ['anna', 'Lukas, it\'s not a game! Your father could have been badly hurt!'],
          ['jan', 'They\'ll have everything patched up by dawn. Let\'s just enjoy dinner.']
        ])
      };
    }
    if (tType === 'guard_ambush' || tType === 'sniper_scare' || tType === 'poison_gas' || tType === 'citizen_revolt') {
      return {
        title: it ? 'SERA IN FAMIGLIA — NOTTE DI TENSIONE' : 'EVENING AT HOME — A TENSE NIGHT',
        lines: filterAlive(it ? [
          ['anna', 'Hai l\'odore di fumo addosso, Jan... cos\'è successo oggi al varco?'],
          ['jan', 'Giornata dura, Anna. Momenti di caos in cortile, ma siamo riusciti a gestire tutto.'],
          ['lukas', 'Papà, quando sarò grande non voglio lavorare al muro... voglio guidare i treni verso il mare!'],
          ['zofia', 'Bravo piccolo. Prega che quando sarai grande quel muro non ci sia più.'],
          ['anna', 'Su, mangiamo. Finché siamo tutti e quattro intorno a questo tavolo, ce la faremo.']
        ] : [
          ['anna', 'Your coat smells like smoke, Jan... what happened at the crossing today?'],
          ['jan', 'Rough shift, Anna. Chaos broke out in the courtyard, but we got it under control.'],
          ['lukas', 'Dad, when I grow up I don\'t want to work at the wall... I want to drive trains to the sea!'],
          ['zofia', 'Good boy. Let\'s pray by the time you\'re grown, that wall is gone.'],
          ['anna', 'Come on, let\'s eat. As long as all four of us sit around this table, we\'ll pull through.']
        ])
      };
    }
  }

  // 2. Reaction to newly purchased home comforts / gifts!
  if (state._justBoughtHomeItem) {
    const item = state._justBoughtHomeItem;
    state._justBoughtHomeItem = null;
    if (item === 'lukasToy') {
      return {
        title: it ? 'SERA IN FAMIGLIA — UN REGALO PER LUKAS' : 'EVENING AT HOME — A GIFT FOR LUKAS',
        lines: filterAlive(it ? [
          ['lukas', 'UN TRENINO DI LEGNO! È bellissimo papà!! Guarda mamma, ha anche i vagoni dipinti a mano!'],
          ['anna', 'Jan... era da mesi che non lo vedevo ridere così. Grazie, davvero.'],
          ['jan', 'Se l\'è meritato. E poi un po\' di gioia in questa casa vale più di qualsiasi Korono.'],
          ['zofia', 'Ascolta quel sorriso, Jan... è la miglior medicina contro questo inverno.']
        ] : [
          ['lukas', 'A WOODEN TRAIN!! It\'s awesome, Dad!! Look Mom, the carriages are even hand-painted!'],
          ['anna', 'Jan... I haven\'t seen him laugh like this in months. Thank you, truly.'],
          ['jan', 'He earned it. A little joy in this house is worth more than any Koroni.'],
          ['zofia', 'Listen to that laugh, Jan... finest medicine against this winter.']
        ])
      };
    }
    if (item === 'homeTv' || item === 'homeRadio') {
      const isTv = item === 'homeTv';
      return {
        title: it
          ? (isTv ? 'SERA IN FAMIGLIA — IL NUOVO TELEVISORE!' : 'SERA IN FAMIGLIA — LA RADIO A VALVOLE!')
          : (isTv ? 'EVENING AT HOME — THE NEW TELEVISION!' : 'EVENING AT HOME — THE TUBE RADIO!'),
        lines: filterAlive(it ? [
          ['anna', isTv ? 'Non ci posso credere, Jan! Un vero televisore in salotto! Tutto il palazzo verrà a bussarci!' : 'Che suono caldo ha questa radio a valvole! Finalmente un po\' di musica vera la sera!'],
          ['lukas', isTv ? 'Papà, stasera fanno vedere le partite o i cartoni animati?!' : 'Possiamo cercare qualche canzone straniera prima di andare a dormire?'],
          ['jan', 'Piano col volume, Lukas... le pareti dei condomini di Valgravia hanno le orecchie lunghe.'],
          ['zofia', 'Godetevi questo momento, ragazzi. Ce lo siamo sudati fino all\'ultimo centesimo.']
        ] : [
          ['anna', isTv ? 'I can\'t believe it, Jan! A real television in our living room! The whole building will be jealous!' : 'What a warm tone from that tube radio! Finally real music in the evenings!'],
          ['lukas', isTv ? 'Dad, are they showing cartoons or football tonight?!' : 'Can we tune in some foreign music before bedtime?'],
          ['jan', 'Keep the volume down, Lukas... Valgravia apartment walls have long ears.'],
          ['zofia', 'Enjoy it, children. We worked hard for every single Korono.']
        ])
      };
    }
    if (item === 'familyFeast') {
      return {
        title: it ? 'SERA IN FAMIGLIA — CENA DI FESTA!' : 'EVENING AT HOME — A PROPER FEAST!',
        lines: filterAlive(it ? [
          ['anna', 'Stasera niente zuppa annacquata: arrosto caldo, pane fresco e perfino una torta di mele!'],
          ['lukas', 'Evviva!! Posso fare il bis di torta, mamma?!'],
          ['jan', 'Certo che puoi, campione. Oggi allo sportello abbiamo faticato abbastanza per meritarcelo.'],
          ['zofia', 'Che profumo meraviglioso... mi ricorda le feste di quando ero giovane.']
        ] : [
          ['anna', 'No watery cabbage soup tonight: hot roast, fresh bread, and even an apple pie!'],
          ['lukas', 'Hooray!! Can I have a second slice of pie, Mom?!'],
          ['jan', 'Of course you can, champ. We worked hard enough at the booth to earn it.'],
          ['zofia', 'What a wonderful smell... reminds me of holidays when I was young.']
        ])
      };
    }
  }

  // 3. Reaction to bribes or zero-citation perfect shift
  if ((daySummary?.bribes || 0) > 0 && Math.random() < 0.7) {
    return {
      title: it ? 'SERA IN FAMIGLIA — SOLDI EXTRA SUL TAVOLO' : 'EVENING AT HOME — EXTRA KORONI ON THE TABLE',
      lines: filterAlive(it ? [
        ['anna', 'Jan... nella busta di oggi ci sono più Koroni del tuo stipendio normale. Tutto bene al lavoro?'],
        ['jan', 'È stato un turno complicato, Anna. Qualcuno aveva molta fretta di passare.'],
        ['anna', 'Ti prego, stai attento... se il Ministero controlla i conti e ti scoprono, cosa faremo?'],
        ['lukas', 'Mamma, papà, perché parlate sottovoce? Abbiamo vinto alla lotteria?'],
        ['jan', 'No, piccolo. È solo che il cibo per questa settimana è al sicuro.']
      ] : [
        ['anna', 'Jan... there are more Koroni in today\'s envelope than your normal wage. Is everything okay?'],
        ['jan', 'Complicated shift, Anna. Someone was in a big hurry to cross.'],
        ['anna', 'Please be careful... if the Ministry audits us and finds out, what happens to us?'],
        ['lukas', 'Mom, Dad, why are you whispering? Did we win the lottery?'],
        ['jan', 'No, kiddo. Just means groceries are safe this week.']
      ])
    };
  }

  // 4. General 1982 Novak family evening conversations (12 unique non-repeating scenes!)
  const scenes = it ? [
    [
      ['anna', 'Com\'è andata oggi allo Sportello 4, Jan? Hai l\'aria stanca.'],
      ['jan', 'Coda infinita, Anna. Metà dei passaporti era scaduta o con sigilli falsi, e il supervisore non molla un secondo.'],
      ['lukas', 'Papà, mi fai vedere come timbri i passaporti? A scuola ho fatto un timbro con una patata!'],
      ['jan', 'Ahaha, sei già meglio di metà degli impiegati del Ministero, Lukas!']
    ],
    [
      ['lukas', 'Papà, oggi la maestra ci ha chiesto cosa fai al confine. Ho detto che proteggi tutta Valgravia!'],
      ['anna', 'E hai detto bene, tesoro. Anche se il tuo papà torna sempre con le dita sporche d\'inchiostro rosso.'],
      ['jan', 'Inchiostro rosso e verde, Anna. Ormai non viene via nemmeno col sapone.'],
      ['zofia', 'L\'importante è che torni a casa sano ogni sera, Jan.']
    ],
    [
      ['zofia', 'Ricordo quando da ragazza prendevo il treno per Ostrava senza mostrare nemmeno un foglio.'],
      ['anna', 'Mamma, non dirlo troppo forte con le finestre socchiuse...'],
      ['lukas', 'Nonna, com\'era Ostrava? C\'è davvero un fiume enorme come sui libri?'],
      ['jan', 'Un giorno, quando tutto questo finirà, ci andremo insieme, Lukas.']
    ],
    [
      ['anna', 'Oggi al mercato ho fatto due ore di fila per un chilo di patate. Almeno la stufa tiene caldo.'],
      ['jan', 'Al confine la gente aspetta anche sei ore nel gelo pur di entrare, Anna.'],
      ['lukas', 'Io se fossi l\'ispettore farei passare tutti quelli che hanno un cane!'],
      ['anna', 'Per fortuna i timbri li tiene tuo padre, altrimenti ci arresterebbero domani mattina!']
    ],
    [
      ['anna', 'Dimmi la verità, Jan: com\'è il nuovo supervisore? Sembra severo anche solo a sentirlo nominare.'],
      ['jan', 'Passa ogni mattina prima che parta il cronometro. Controlla persino cosa appendo alla parete della cabina.'],
      ['zofia', 'Fagli credere di essere un ingranaggio perfetto, Jan. Così i pesci grossi ti lasciano in pace.'],
      ['lukas', 'Io gli farei un disegno bello così ti dà un aumento!']
    ],
    [
      ['lukas', 'Papà, è vero che c\'è un signore buffo che prova a entrare con un passaporto disegnato a pastello?'],
      ['jan', 'Ah, Milo! Sì, giura di venire dal "Valkistan". Ogni volta inventa una scusa nuova.'],
      ['anna', 'Almeno qualcuno ti strappa un sorriso in mezzo a tutta quella burocrazia!'],
      ['zofia', 'Un po\' di allegria fa bene all\'anima, anche nel 1982.']
    ],
    [
      ['anna', 'Ho contato i risparmi prima di cena. Stiamo reggendo bene nonostante l\'affitto.'],
      ['jan', 'Più vado avanti, più regole aggiunge il Ministero: vaccini, carte d\'identità, embarghi...'],
      ['lukas', 'Se vuoi ti aiuto io a studiare il regolamento, papà! Sono bravissimo in geografia!'],
      ['jan', 'Ottima idea: domani mi ripassi tutte le città di Koldaria e Brevia!']
    ],
    [
      ['zofia', 'Hai sentito la radio pirata stasera, Jan? Parlano delle Lanterne in tutto il quartiere.'],
      ['anna', 'Zofia, spegni subito se la senti! Non vogliamo problemi con gli agenti del palazzo!'],
      ['jan', 'Allo sportello ne passano tanti che sussurrano cose strane... io faccio finta di niente e guardo le date.'],
      ['lukas', 'Ma cosa sono le Lanterne, papà? Quelle di carta che volano?']
    ],
    [
      ['anna', 'Guarda Lukas: ha finito tutti i compiti di matematica prima ancora che tornassi!'],
      ['lukas', 'Visto papà? Ho calcolato persino quanti Koroni guadagni se non prendi multe!'],
      ['jan', 'Bravo! Allora da domani ti assumo come mio contabile personale.'],
      ['zofia', 'Questo ragazzo ha la testa fina come suo padre.']
    ],
    [
      ['jan', 'Oggi una signora mi ha quasi commosso allo sportello, ma le mancava il permesso d\'ingresso...'],
      ['anna', 'È la parte più difficile del tuo lavoro, vero Jan? Dire di no guardandoli negli occhi.'],
      ['jan', 'Sì. Ma se lascio passare uno irregolare, la multa la paghiamo noi sull\'affitto.'],
      ['anna', 'Lo so, amore. Fai quello che puoi per proteggere la nostra famiglia.']
    ]
  ] : [
    [
      ['anna', 'How was Booth 4 today, Jan? You look exhausted.'],
      ['jan', 'Endless queue, Anna. Half the passports were expired or forged, and the supervisor never blinks.'],
      ['lukas', 'Dad, can you show me how you stamp passports? I carved my own stamp out of a potato at school!'],
      ['jan', 'Haha, you\'re already better than half the clerks at the Ministry, Lukas!']
    ],
    [
      ['lukas', 'Dad, teacher asked what you do at the border. I told everyone you protect all of Valgravia!'],
      ['anna', 'And you spoke well, sweetheart. Even if your father always comes home with red ink on his fingers.'],
      ['jan', 'Red and green ink, Anna. Doesn\'t even wash off with soap anymore.'],
      ['zofia', 'All that matters is coming home safe every night, Jan.']
    ],
    [
      ['zofia', 'I remember taking the train to Ostrava as a girl without showing a single piece of paper.'],
      ['anna', 'Mother, don\'t say that too loud near the window...'],
      ['lukas', 'Grandma, what was Ostrava like? Is the river really as huge as in the books?'],
      ['jan', 'Someday, when all this is over, we\'ll go see it together, Lukas.']
    ],
    [
      ['anna', 'Stood two hours at the market for a kilo of potatoes. At least the stove keeps us warm.'],
      ['jan', 'Folks at the border wait six hours in the snow just hoping to cross, Anna.'],
      ['lukas', 'If I were inspector, I\'d let through everyone who brought a dog!'],
      ['anna', 'Good thing your father holds the stamps, or we\'d be arrested by breakfast!']
    ],
    [
      ['anna', 'Tell me honestly, Jan: how\'s the supervisor? Even his name sounds strict.'],
      ['jan', 'Drops by every morning before the clock starts. Even inspects whatever I hang on the booth wall.'],
      ['zofia', 'Let them think you\'re a flawless cog, Jan. Keeps the big fish off your back.'],
      ['lukas', 'I\'ll draw him a nice picture so he gives you a raise!']
    ],
    [
      ['lukas', 'Dad, is it true a funny man tries to cross with a passport drawn in crayon?'],
      ['jan', 'Ah, Milo! Yes, swears he\'s from "Valkistan." Invents a brand-new excuse every time.'],
      ['anna', 'At least someone gives you a laugh amidst all that paperwork!'],
      ['zofia', 'A bit of humor keeps the spirit alive, even in 1982.']
    ],
    [
      ['anna', 'Counted our savings before dinner. We\'re holding steady despite the rent.'],
      ['jan', 'Every week the Ministry piles on more rules: vaccines, ID cards, embargoes...'],
      ['lukas', 'I can quiz you on the rulebook, Dad! I\'m top of my class in geography!'],
      ['jan', 'Deal: tomorrow you quiz me on every city in Koldaria and Brevia!']
    ],
    [
      ['zofia', 'Did you hear the pirate radio tonight, Jan? Whole neighborhood is whispering about the Lanterns.'],
      ['anna', 'Zofia, switch it off if you ever catch it! We don\'t need building informants snooping!'],
      ['jan', 'Plenty of travelers whisper strange things at the window... I just keep my eyes on the dates.'],
      ['lukas', 'What are the Lanterns, Dad? Like paper lanterns that float up?']
    ],
    [
      ['anna', 'Look at Lukas: finished all his math homework before you even got home!'],
      ['lukas', 'See Dad? I even calculated how many Koroni you earn when you get zero citations!'],
      ['jan', 'Smart kid! Tomorrow I\'m hiring you as my personal accountant.'],
      ['zofia', 'This boy has a sharp mind just like his father.']
    ],
    [
      ['jan', 'A woman nearly broke my heart at the booth today, yet she had no entry permit...'],
      ['anna', 'That\'s the hardest part of your job, isn\'t it Jan? Saying no to their faces.'],
      ['jan', 'It is. Still, if I let one irregular traveler through, the fine comes out of our rent.'],
      ['anna', 'I know, love. You do what you must to keep our family safe.']
    ]
  ];

  const idx = pickGeneralIdx(scenes.length);
  return {
    title: it ? `SERA A CASA NOVAK — GIORNO ${state.day}` : `EVENING AT THE NOVAKS — DAY ${state.day}`,
    lines: filterAlive(scenes[idx])
  };
}

function buildLivingRoomSvg(state, expenses) {
  const apt = state?.apartmentClass || 8;
  const upg = state?.upgrades || {};
  const fam = state?.family || [];
  const annaAlive = fam[0]?.alive !== false;
  const lukasAlive = fam[1]?.alive !== false;
  const zofiaAlive = fam[2]?.alive !== false;
  const warm = !!(expenses?.heat || upg.winterGear || apt <= 6);
  const fed = !!(expenses?.food || upg.familyFeast);

  const wallColor = apt <= 5 ? '#3d3026' : apt === 6 ? '#332c24' : apt === 7 ? '#2c2b24' : '#242722';
  const floorColor = apt <= 6 ? '#4a3524' : '#2e2720';
  const glowColor = warm ? 'rgba(255, 196, 102, 0.24)' : 'rgba(130, 170, 210, 0.14)';

  return `
    <svg class="home-scene-svg" viewBox="0 0 420 175" xmlns="http://www.w3.org/2000/svg">
      <!-- Room wall & baseboard -->
      <rect width="420" height="122" fill="${wallColor}"/>
      <rect y="122" width="420" height="53" fill="${floorColor}"/>
      <rect y="118" width="420" height="5" fill="#1c1914"/>

      <!-- Warm hanging ceiling lamp -->
      <line x1="210" y1="0" x2="210" y2="24" stroke="#1a1714" stroke-width="2"/>
      <polygon points="194,24 226,24 234,36 186,36" fill="${warm ? '#c79b44' : '#586266'}" stroke="#241e16" stroke-width="1.5"/>
      <polygon points="186,36 234,36 310,165 110,165" fill="${glowColor}"/>

      <!-- Frosty 1982 Window showing snowy night Krasnograd -->
      <rect x="24" y="20" width="76" height="58" fill="#131c29" stroke="#594d3b" stroke-width="4"/>
      <rect x="30" y="54" width="16" height="22" fill="#1e2938"/>
      <rect x="50" y="44" width="18" height="32" fill="#182230"/>
      <rect x="72" y="50" width="18" height="26" fill="#202c3b"/>
      <rect x="54" y="52" width="4" height="4" fill="#f0c96e"/>
      <rect x="77" y="58" width="4" height="4" fill="#f0c96e"/>
      <circle cx="42" cy="32" r="1.4" fill="#e6eff5"/><circle cx="64" cy="28" r="1.2" fill="#e6eff5"/>
      <circle cx="84" cy="36" r="1.5" fill="#e6eff5"/><circle cx="36" cy="46" r="1.1" fill="#e6eff5"/>
      <line x1="62" y1="20" x2="62" y2="78" stroke="#594d3b" stroke-width="3"/>
      <line x1="24" y1="49" x2="100" y2="49" stroke="#594d3b" stroke-width="3"/>

      <!-- Cast-iron Stove / Radiator on left -->
      <rect x="34" y="90" width="32" height="32" rx="2" fill="#2b2d2e" stroke="#141617" stroke-width="2"/>
      <rect x="44" y="74" width="8" height="16" fill="#222426"/>
      <rect x="40" y="99" width="20" height="13" fill="${warm ? '#e8782c' : '#181a1c'}"/>
      ${warm ? '<ellipse cx="50" cy="106" rx="7" ry="4" fill="#ffd166"/>' : ''}

      <!-- Sideboard / Cabinet on right with purchased Radio & 1982 B&W TV! -->
      <rect x="316" y="84" width="84" height="40" fill="#4f3722" stroke="#24180d" stroke-width="2"/>
      <line x1="358" y1="84" x2="358" y2="124" stroke="#24180d" stroke-width="1.5"/>
      <circle cx="352" cy="104" r="2" fill="#d4aa57"/><circle cx="364" cy="104" r="2" fill="#d4aa57"/>

      ${upg.homeRadio ? `
        <!-- Purchased Tube Radio -->
        <rect x="322" y="66" width="28" height="18" rx="2" fill="#6b4423" stroke="#24160b" stroke-width="1.5"/>
        <rect x="326" y="70" width="14" height="10" fill="#d9c698"/>
        <circle cx="345" cy="73" r="2" fill="#f0c96e"/><circle cx="345" cy="79" r="2" fill="#d4aa57"/>
      ` : ''}

      ${upg.homeTv ? `
        <!-- Purchased 1982 B&W Television -->
        <line x1="376" y1="54" x2="368" y2="42" stroke="#9ea8ad" stroke-width="1.3"/>
        <line x1="376" y1="54" x2="386" y2="41" stroke="#9ea8ad" stroke-width="1.3"/>
        <rect x="356" y="54" width="40" height="30" rx="2" fill="#3a332b" stroke="#1c1814" stroke-width="1.8"/>
        <rect x="360" y="58" width="26" height="20" rx="2" fill="#89a1ad"/>
        <rect x="363" y="61" width="20" height="4" fill="#c7dbe6" opacity="0.65"/>
        <circle cx="391" cy="64" r="2" fill="#d4aa57"/><circle cx="391" cy="71" r="2" fill="#d4aa57"/>
      ` : ''}

      ${apt <= 6 ? `
        <!-- Framed family painting & warm rug in upgraded apartments -->
        <rect x="132" y="26" width="38" height="28" fill="#5e4324" stroke="#b58d46" stroke-width="2"/>
        <rect x="136" y="30" width="30" height="20" fill="#2c4459"/>
        <polygon points="136,48 148,36 160,48" fill="#637b8f"/>
        <ellipse cx="210" cy="154" rx="110" ry="14" fill="#6b2b27" opacity="0.55"/>
      ` : ''}

      <!-- Family characters seated around dinner table -->
      <!-- Jan Novak (left) -->
      <g class="home-char" data-char="jan">
        <rect x="128" y="88" width="26" height="34" rx="4" fill="#263547"/>
        <circle cx="141" cy="75" r="11" fill="#edb993"/>
        <path d="M130 72 Q141 60 152 72 Z" fill="#382c24"/>
        <rect x="136" y="74" width="2.5" height="2.5" fill="#1a1714"/>
        <rect x="143" y="74" width="2.5" height="2.5" fill="#1a1714"/>
        <rect x="137" y="80" width="8" height="2" fill="#4a382c"/>
      </g>

      ${annaAlive ? `
      <!-- Anna Novak (center-left) -->
      <g class="home-char" data-char="anna">
        <rect x="174" y="90" width="26" height="32" rx="4" fill="${upg.annaCoat ? '#7d2f3a' : '#5e4348'}"/>
        <circle cx="187" cy="77" r="10.5" fill="#f0c3a1"/>
        <path d="M175 76 Q187 60 199 76 L199 88 L175 88 Z" fill="#593524" opacity="0.9"/>
        <circle cx="187" cy="77" r="9" fill="#f0c3a1"/>
        <path d="M177 73 Q187 63 197 73 Z" fill="#593524"/>
        <rect x="183" y="76" width="2.2" height="2.2" fill="#1a1714"/>
        <rect x="189" y="76" width="2.2" height="2.2" fill="#1a1714"/>
        <path d="M184 82 Q187 84.5 190 82" stroke="#8c423b" stroke-width="1.3" fill="none"/>
      </g>` : ''}

      ${lukasAlive ? `
      <!-- Lukas Novak (center-right, smaller child!) -->
      <g class="home-char" data-char="lukas">
        <rect x="220" y="96" width="22" height="26" rx="4" fill="#3b5e46"/>
        <circle cx="231" cy="85" r="9" fill="#f2c9a5"/>
        <path d="M222 82 Q231 72 240 82 Z" fill="#6b4628"/>
        <rect x="227.5" y="84" width="2" height="2" fill="#1a1714"/>
        <rect x="233" y="84" width="2" height="2" fill="#1a1714"/>
        <path d="M228.5 89 Q231 91.5 234 89" stroke="#783d36" stroke-width="1.2" fill="none"/>
      </g>` : ''}

      ${zofiaAlive ? `
      <!-- Grandmother Zofia (right) -->
      <g class="home-char" data-char="zofia">
        <rect x="262" y="90" width="26" height="32" rx="4" fill="#4f495c"/>
        <circle cx="275" cy="77" r="10.5" fill="#e8be9c"/>
        <path d="M264 75 Q275 62 286 75 Z" fill="#b8bcc2"/>
        <circle cx="275" cy="66" r="4" fill="#b8bcc2"/>
        <rect x="270.5" y="76" width="2.2" height="2.2" fill="#1a1714"/>
        <rect x="277" y="76" width="2.2" height="2.2" fill="#1a1714"/>
      </g>` : ''}

      <!-- Wooden Dinner Table -->
      <rect x="114" y="114" width="192" height="12" rx="2" fill="#6b4829" stroke="#2c1c0e" stroke-width="2"/>
      <rect x="124" y="126" width="9" height="34" fill="#4f341c"/>
      <rect x="287" y="126" width="9" height="34" fill="#4f341c"/>

      ${fed ? `
        <!-- Steaming Soup Pot & Bread on Table -->
        <ellipse cx="208" cy="113" rx="14" ry="5" fill="#9c422c" stroke="#2e1810" stroke-width="1.2"/>
        <ellipse cx="208" cy="111" rx="11" ry="3" fill="#e8b85a"/>
        <path d="M203 106 Q205 100 203 95 M211 106 Q213 99 211 94" stroke="rgba(255,255,255,0.55)" stroke-width="1.3" fill="none"/>
        <ellipse cx="174" cy="113" rx="9" ry="3.5" fill="#d9a864" stroke="#593c18" stroke-width="1"/>
      ` : ''}

      ${upg.lukasToy ? `
        <!-- Purchased Wooden Train on Table/Floor for Lukas! -->
        <rect x="234" y="109" width="12" height="6" rx="1" fill="#c43b31"/>
        <rect x="247" y="110" width="9" height="5" rx="1" fill="#3a6ea5"/>
        <rect x="236" y="106" width="3" height="3" fill="#242424"/>
      ` : ''}
    </svg>
  `;
}

export function shouldShowHomeScene(state, daySummary) {
  if (!state || state.mode !== 'campaign') return false;
  const anyAlive = (state.family || []).some((m) => m.alive);
  if (!anyAlive) return false;
  const inc = state?.story?.lastIncident;
  if (inc && inc.day === state.day) return true;
  if (state._justBoughtHomeItem) return true;
  if ((daySummary?.bribes || 0) > 0 && state.day % 2 === 0) return true;
  // Show a cozy family evening scene every 2 days (Days 1, 3, 5, 7...)!
  return state.day === 1 || state.day % 2 === 1;
}

export function showHomeSceneModal(state, daySummary, expenses, onDone) {
  const modal = document.getElementById('home-scene-modal');
  const body = document.getElementById('home-scene-body');
  if (!modal || !body) {
    if (onDone) onDone();
    return;
  }

  const lang = getLang();
  const it = lang === 'it';
  const script = buildHomeScript(state, daySummary, expenses, lang);
  if (!script || !script.lines || script.lines.length === 0) {
    if (onDone) onDone();
    return;
  }

  let idx = 0;

  body.innerHTML = `
    <div class="home-scene-head">
      <span class="home-scene-title">🏠 ${script.title}</span>
      <span class="home-scene-apt">${it ? `APPARTAMENTO CL. ${state.apartmentClass || 8}` : `APARTMENT CL. ${state.apartmentClass || 8}`}</span>
    </div>
    <div class="home-scene-stage">
      ${buildLivingRoomSvg(state, expenses)}
    </div>
    <div id="home-scene-log" class="home-scene-log"></div>
    <div class="home-scene-actions">
      <button id="btn-home-skip" class="btn-chip" type="button">${it ? 'SALTA' : 'SKIP'}</button>
      <button id="btn-home-next" class="btn-primary" type="button">${it ? 'AVANTI ▸' : 'NEXT ▸'}</button>
    </div>
  `;

  const logEl = body.querySelector('#home-scene-log');
  const nextBtn = body.querySelector('#btn-home-next');
  const skipBtn = body.querySelector('#btn-home-skip');

  const finish = () => {
    audio.stopVoice();
    modal.classList.remove('open');
    if (onDone) onDone();
  };

  const revealLine = () => {
    if (idx >= script.lines.length) {
      finish();
      return;
    }
    const [who, text] = script.lines[idx];
    const meta = SPEAKER_META[who] || SPEAKER_META.jan;
    const row = document.createElement('div');
    row.className = 'home-dlg-row';
    row.innerHTML = `<span class="home-dlg-who" style="color:${meta.color};">${it ? meta.nameIt : meta.nameEn}:</span> <span>${text}</span>`;
    logEl.appendChild(row);
    logEl.scrollTop = logEl.scrollHeight;

    // Highlight active speaker in the SVG living room!
    body.querySelectorAll('.home-char').forEach((g) => {
      g.classList.toggle('speaking', g.dataset.char === who);
    });

    audio.voiceBurst(meta.pitch, Math.max(3, Math.round(text.length / 4)), who === 'jan' ? 'inspector' : 'citizen', text);
    idx++;
    if (idx >= script.lines.length) {
      nextBtn.textContent = it ? 'VAI A DORMIRE ▸' : 'GO TO SLEEP ▸';
    }
  };

  nextBtn.addEventListener('click', () => {
    audio.buttonClick();
    revealLine();
  });
  skipBtn.addEventListener('click', () => {
    audio.buttonClick();
    finish();
  });

  modal.classList.add('open');
  revealLine();
}
