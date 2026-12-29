// First-Person Evening Home Cutscenes with the Novak Family (Anna, Lukas & Grandmother Zofia)
// Uses the exact same 72x80 high-density pixel-art engine (renderPortrait) as checkpoint citizens,
// with handcrafted unique faces/details, live blinking, reactive emotions, and a pixel-art 1982 dining room!

import { getLang } from './i18n.js';
import { audio } from './audio.js';
import { renderPortrait } from './portrait.js';

const _usedGeneral = new Set();

function pickGeneralIdx(len) {
  const avail = [];
  for (let i = 0; i < len; i++) {
    if (!_usedGeneral.has(i)) avail.push(i);
  }
  const pool = avail.length > 0 ? avail : (_usedGeneral.clear(), Array.from({ length: len }, (_, i) => i));
  const idx = pool[Math.floor(Math.random() * pool.length)];
  _usedGeneral.add(idx);
  return idx;
}

const SPEAKER_META = {
  jan:   { nameIt: 'JAN (TU)',   nameEn: 'JAN (YOU)', color: '#f0cf7b', pitch: 112 },
  anna:  { nameIt: 'ANNA',       nameEn: 'ANNA',      color: '#f0a090', pitch: 235 },
  lukas: { nameIt: 'LUKAS',      nameEn: 'LUKAS',     color: '#8fd9a0', pitch: 295 },
  zofia: { nameIt: 'ZOFIA',      nameEn: 'ZOFIA',     color: '#c2b8e6', pitch: 190 }
};

// Unique, fixed Novak family faces (never randomly generated for ordinary citizens!)
function getFamilyFaces(state) {
  const upg = state?.upgrades || {};
  return {
    anna: {
      sex: 'F',
      skinIdx: 0,
      faceShape: 0,
      hairStyle: 10, // warm wavy brown hair
      hairColor: '#54301f',
      eyeStyle: 2,
      browStyle: 3,
      noseStyle: 0,
      mouthStyle: 2,
      facialHair: 0,
      glasses: 0,
      hat: 0,
      hatColor: '#453629',
      coatColor: upg.annaCoat ? '#7a2936' : '#573a42',
      scar: 0,
      wrinkles: false,
      lipstick: true
    },
    lukas: {
      sex: 'M',
      skinIdx: 0,
      faceShape: 0,
      hairStyle: 3, // tousled boyish hair
      hairColor: '#6b4324',
      eyeStyle: 2,
      browStyle: 0,
      noseStyle: 0,
      mouthStyle: 2,
      facialHair: 0,
      glasses: 0,
      hat: 0,
      hatColor: '#292c27',
      coatColor: '#31543d',
      scar: 0,
      wrinkles: false,
      lipstick: false
    },
    zofia: {
      sex: 'F',
      skinIdx: 5,
      faceShape: 2,
      hairStyle: 9, // silver bun
      hairColor: '#9b9fa6',
      eyeStyle: 0,
      browStyle: 0,
      noseStyle: 0,
      mouthStyle: 0,
      facialHair: 0,
      glasses: 2, // round reading spectacles
      hat: 0,
      hatColor: '#4a4738',
      coatColor: '#4a4054',
      scar: 0,
      wrinkles: true,
      lipstick: false
    }
  };
}

// Render a unique Novak family portrait with bespoke pixel-art accents on top of renderPortrait
function paintFamilyPortrait(canvas, memberKey, face, mood = 'neutral', blink = false) {
  if (!canvas || !face) return;
  renderPortrait(canvas, face, { mode: 'booth', mood, blink });
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (memberKey === 'anna') {
    // Delicate gold heart locket necklace unique to Anna
    ctx.fillStyle = '#c99f44';
    ctx.fillRect(30, 62, 12, 1);
    ctx.fillRect(32, 63, 8, 1);
    ctx.fillStyle = '#f5d47a';
    ctx.fillRect(35, 64, 2, 3);
    ctx.fillRect(34, 65, 4, 1);
  } else if (memberKey === 'lukas') {
    // Boyish rosy freckles + crisp white schoolboy shirt collar unique to Lukas
    ctx.fillStyle = 'rgba(150, 82, 56, 0.55)';
    ctx.fillRect(26, 40, 1, 1);
    ctx.fillRect(28, 41, 1, 1);
    ctx.fillRect(43, 41, 1, 1);
    ctx.fillRect(45, 40, 1, 1);
    ctx.fillStyle = '#e8e4d8';
    ctx.fillRect(28, 60, 5, 4);
    ctx.fillRect(39, 60, 5, 4);
    ctx.fillStyle = '#c43b31';
    ctx.fillRect(35, 62, 2, 5); // little red scarf/tie knot
  } else if (memberKey === 'zofia') {
    // Knitted lace shawl trim + silver brooch unique to Grandmother Zofia
    ctx.fillStyle = '#d4d0c5';
    ctx.fillRect(26, 61, 20, 2);
    ctx.fillStyle = '#c7cdd4';
    ctx.fillRect(34, 63, 4, 3);
    ctx.fillStyle = '#6ea8c9';
    ctx.fillRect(35, 64, 2, 1);
  }
}

function buildHomeScript(state, daySummary, expenses, lang) {
  const it = lang === 'it';
  const inc = state?.story?.lastIncident;
  const incidentToday = inc && inc.day === state.day ? inc : null;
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
        title: it ? 'CASA NOVAK — DOPO L\'ATTENTATO' : 'NOVAK HOME — AFTER THE ATTACK',
        baseMood: 'nervous',
        lines: filterAlive(it ? [
          ['anna', 'Jan! Grazie al cielo sei intero! Alla radio hanno parlato dell\'esplosione allo Sportello 4... avevo il cuore in gola!', 'pleading'],
          ['jan', 'Tranquilla Anna, sono qui. Ho abbassato la serranda blindata e ho seguito il protocollo.', 'neutral'],
          ['lukas', 'Papà, è vero che è esplosa una bomba vicino alla tua cabina? I miei compagni ne parlavano già fuori da scuola!', 'nervous'],
          ['jan', 'È stata solo tanta paura, Lukas. Le pareti d\'acciaio reggono bene, promesso.', 'happy'],
          ['zofia', 'Ogni inverno questo confine diventa più pericoloso... mangia la zuppa calda, figliolo, ti tremano ancora le mani.', 'pleading']
        ] : [
          ['anna', 'Jan! Thank heavens you\'re in one piece! Radio said there was a blast at Booth 4... my heart nearly stopped!', 'pleading'],
          ['jan', 'Easy, Anna, I\'m right here. I dropped the steel shutter and followed protocol.', 'neutral'],
          ['lukas', 'Dad, did a bomb really go off right by your booth? Kids were already talking about it outside school!', 'nervous'],
          ['jan', 'Mostly smoke and noise, Lukas. Those steel walls are thick, I promise.', 'happy'],
          ['zofia', 'Every winter that border grows darker... eat your hot soup, son, your hands are still shaking.', 'pleading']
        ])
      };
    }
    if (tType === 'car_ram') {
      return {
        title: it ? 'CASA NOVAK — IL CAMION AL CANCELLO' : 'NOVAK HOME — THE TRUCK AT THE GATE',
        baseMood: 'nervous',
        lines: filterAlive(it ? [
          ['anna', 'I vicini dicono che un camion rubato ha cercato di sfondare il tuo cancello d\'acciaio! Ma sei impazzito a restare lì?', 'nervous'],
          ['jan', 'Era il mio turno, Anna. Se non blocco io quel varco, chi lo fa?', 'neutral'],
          ['lukas', 'Che forte papà! Hai visto davvero un camion lanciato a tutta velocità contro il cancello?!', 'happy'],
          ['anna', 'Lukas, non è un gioco! Tuo padre rischiava di farsi male sul serio!', 'angry'],
          ['jan', 'Domani avranno già riparato tutto. Adesso pensiamo solo alla cena.', 'neutral']
        ] : [
          ['anna', 'Neighbors say a stolen truck tried to ram right through your steel gate! How did you stay calm in there?', 'nervous'],
          ['jan', 'It was my shift, Anna. If I don\'t hold that gate, who will?', 'neutral'],
          ['lukas', 'Whoa Dad! Did a real truck really charge straight at the border gate?!', 'happy'],
          ['anna', 'Lukas, it\'s not a game! Your father could have been badly hurt!', 'angry'],
          ['jan', 'They\'ll have everything patched up by dawn. Let\'s just enjoy dinner.', 'neutral']
        ])
      };
    }
    if (tType === 'guard_ambush' || tType === 'sniper_scare' || tType === 'poison_gas' || tType === 'citizen_revolt') {
      return {
        title: it ? 'CASA NOVAK — NOTTE DI TENSIONE' : 'NOVAK HOME — A TENSE NIGHT',
        baseMood: 'nervous',
        lines: filterAlive(it ? [
          ['anna', 'Hai l\'odore di fumo addosso, Jan... cos\'è successo oggi al varco?', 'pleading'],
          ['jan', 'Giornata dura, Anna. Momenti di caos in cortile, ma siamo riusciti a gestire tutto.', 'neutral'],
          ['lukas', 'Papà, quando sarò grande non voglio lavorare al muro... voglio guidare i treni verso il mare!', 'happy'],
          ['zofia', 'Bravo piccolo. Prega che quando sarai grande quel muro non ci sia più.', 'neutral'],
          ['anna', 'Su, mangiamo. Finché siamo tutti intorno a questo tavolo, ce la faremo.', 'happy']
        ] : [
          ['anna', 'Your coat smells like smoke, Jan... what happened at the crossing today?', 'pleading'],
          ['jan', 'Rough shift, Anna. Chaos broke out in the courtyard, but we got it under control.', 'neutral'],
          ['lukas', 'Dad, when I grow up I don\'t want to work at the wall... I want to drive trains to the sea!', 'happy'],
          ['zofia', 'Good boy. Let\'s pray by the time you\'re grown, that wall is gone.', 'neutral'],
          ['anna', 'Come on, let\'s eat. As long as we\'re all around this table, we\'ll pull through.', 'happy']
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
        title: it ? 'CASA NOVAK — UN REGALO PER LUKAS' : 'NOVAK HOME — A GIFT FOR LUKAS',
        baseMood: 'happy',
        lines: filterAlive(it ? [
          ['lukas', 'UN TRENINO DI LEGNO! È bellissimo papà!! Guarda mamma, ha anche i vagoni dipinti a mano!', 'happy'],
          ['anna', 'Jan... era da mesi che non lo vedevo ridere così. Grazie, davvero.', 'happy'],
          ['jan', 'Se l\'è meritato. E poi un po\' di gioia in questa casa vale più di qualsiasi Korono.', 'happy'],
          ['zofia', 'Ascolta quel sorriso, Jan... è la miglior medicina contro questo inverno.', 'happy']
        ] : [
          ['lukas', 'A WOODEN TRAIN!! It\'s awesome, Dad!! Look Mom, the carriages are even hand-painted!', 'happy'],
          ['anna', 'Jan... I haven\'t seen him laugh like this in months. Thank you, truly.', 'happy'],
          ['jan', 'He earned it. A little joy in this house is worth more than any Koroni.', 'happy'],
          ['zofia', 'Listen to that laugh, Jan... finest medicine against this winter.', 'happy']
        ])
      };
    }
    if (item === 'homeTv' || item === 'homeRadio') {
      const isTv = item === 'homeTv';
      return {
        title: it
          ? (isTv ? 'CASA NOVAK — IL NUOVO TELEVISORE!' : 'CASA NOVAK — LA RADIO A VALVOLE!')
          : (isTv ? 'NOVAK HOME — THE NEW TELEVISION!' : 'NOVAK HOME — THE TUBE RADIO!'),
        baseMood: 'happy',
        lines: filterAlive(it ? [
          ['anna', isTv ? 'Non ci posso credere, Jan! Un vero televisore in salotto! Tutto il palazzo verrà a bussarci!' : 'Che suono caldo ha questa radio a valvole! Finalmente un po\' di musica vera la sera!', 'happy'],
          ['lukas', isTv ? 'Papà, stasera fanno vedere le partite o i cartoni animati?!' : 'Possiamo cercare qualche canzone straniera prima di andare a dormire?', 'happy'],
          ['jan', 'Piano col volume, Lukas... le pareti dei condomini di Valgravia hanno le orecchie lunghe.', 'neutral'],
          ['zofia', 'Godetevi questo momento, ragazzi. Ce lo siamo sudati fino all\'ultimo centesimo.', 'happy']
        ] : [
          ['anna', isTv ? 'I can\'t believe it, Jan! A real television in our living room! The whole building will be jealous!' : 'What a warm tone from that tube radio! Finally real music in the evenings!', 'happy'],
          ['lukas', isTv ? 'Dad, are they showing cartoons or football tonight?!' : 'Can we tune in some foreign music before bedtime?', 'happy'],
          ['jan', 'Keep the volume down, Lukas... Valgravia apartment walls have long ears.', 'neutral'],
          ['zofia', 'Enjoy it, children. We worked hard for every single Korono.', 'happy']
        ])
      };
    }
    if (item === 'familyFeast') {
      return {
        title: it ? 'CASA NOVAK — CENA DI FESTA!' : 'NOVAK HOME — A PROPER FEAST!',
        baseMood: 'happy',
        lines: filterAlive(it ? [
          ['anna', 'Stasera niente zuppa annacquata: arrosto caldo, pane fresco e perfino una torta di mele!', 'happy'],
          ['lukas', 'Evviva!! Posso fare il bis di torta, mamma?!', 'happy'],
          ['jan', 'Certo che puoi, campione. Oggi allo sportello abbiamo faticato abbastanza per meritarcelo.', 'happy'],
          ['zofia', 'Che profumo meraviglioso... mi ricorda le feste di quando ero giovane.', 'happy']
        ] : [
          ['anna', 'No watery cabbage soup tonight: hot roast, fresh bread, and even an apple pie!', 'happy'],
          ['lukas', 'Hooray!! Can I have a second slice of pie, Mom?!', 'happy'],
          ['jan', 'Of course you can, champ. We worked hard enough at the booth to earn it.', 'happy'],
          ['zofia', 'What a wonderful smell... reminds me of holidays when I was young.', 'happy']
        ])
      };
    }
  }

  // 3. Reaction to bribes
  if ((daySummary?.bribes || 0) > 0 && Math.random() < 0.7) {
    return {
      title: it ? 'CASA NOVAK — SOLDI EXTRA SUL TAVOLO' : 'NOVAK HOME — EXTRA KORONI ON THE TABLE',
      baseMood: 'nervous',
      lines: filterAlive(it ? [
        ['anna', 'Jan... nella busta di oggi ci sono più Koroni del tuo stipendio normale. Tutto bene al lavoro?', 'nervous'],
        ['jan', 'È stato un turno complicato, Anna. Qualcuno aveva molta fretta di passare.', 'neutral'],
        ['anna', 'Ti prego, stai attento... se il Ministero controlla i conti e ti scoprono, cosa faremo?', 'pleading'],
        ['lukas', 'Mamma, papà, perché parlate sottovoce? Abbiamo vinto alla lotteria?', 'happy'],
        ['jan', 'No, piccolo. È solo che il cibo per questa settimana è al sicuro.', 'neutral']
      ] : [
        ['anna', 'Jan... there are more Koroni in today\'s envelope than your normal wage. Is everything okay?', 'nervous'],
        ['jan', 'Complicated shift, Anna. Someone was in a big hurry to cross.', 'neutral'],
        ['anna', 'Please be careful... if the Ministry audits us and finds out, what happens to us?', 'pleading'],
        ['lukas', 'Mom, Dad, why are you whispering? Did we win the lottery?', 'happy'],
        ['jan', 'No, kiddo. Just means groceries are safe this week.', 'neutral']
      ])
    };
  }

  // 4. General 1982 Novak family evening conversations (10 unique non-repeating scenes!)
  const scenes = it ? [
    [
      ['anna', 'Com\'è andata oggi allo Sportello 4, Jan? Hai l\'aria stanca.', 'neutral'],
      ['jan', 'Coda infinita, Anna. Metà dei passaporti era scaduta o con sigilli falsi, e il supervisore non molla un secondo.', 'neutral'],
      ['lukas', 'Papà, mi fai vedere come timbri i passaporti? A scuola ho fatto un timbro con una patata!', 'happy'],
      ['jan', 'Ahaha, sei già meglio di metà degli impiegati del Ministero, Lukas!', 'happy']
    ],
    [
      ['lukas', 'Papà, oggi la maestra ci ha chiesto cosa fai al confine. Ho detto che proteggi tutta Valgravia!', 'happy'],
      ['anna', 'E hai detto bene, tesoro. Anche se il tuo papà torna sempre con le dita sporche d\'inchiostro rosso.', 'happy'],
      ['jan', 'Inchiostro rosso e verde, Anna. Ormai non viene via nemmeno col sapone.', 'neutral'],
      ['zofia', 'L\'importante è che torni a casa sano ogni sera, Jan.', 'happy']
    ],
    [
      ['zofia', 'Ricordo quando da ragazza prendevo il treno per Ostrava senza mostrare nemmeno un foglio.', 'neutral'],
      ['anna', 'Mamma, non dirlo troppo forte con le finestre socchiuse...', 'nervous'],
      ['lukas', 'Nonna, com\'era Ostrava? C\'è davvero un fiume enorme come sui libri?', 'happy'],
      ['jan', 'Un giorno, quando tutto questo finirà, ci andremo insieme, Lukas.', 'happy']
    ],
    [
      ['anna', 'Oggi al mercato ho fatto due ore di fila per un chilo di patate. Almeno la stufa tiene caldo.', 'neutral'],
      ['jan', 'Al confine la gente aspetta anche sei ore nel gelo pur di entrare, Anna.', 'neutral'],
      ['lukas', 'Io se fossi l\'ispettore farei passare tutti quelli che hanno un cane!', 'happy'],
      ['anna', 'Per fortuna i timbri li tiene tuo padre, altrimenti ci arresterebbero domani mattina!', 'happy']
    ],
    [
      ['anna', 'Dimmi la verità, Jan: com\'è il nuovo supervisore? Sembra severo anche solo a sentirlo nominare.', 'nervous'],
      ['jan', 'Passa ogni mattina prima che parta il cronometro. Controlla persino cosa appendo alla parete della cabina.', 'neutral'],
      ['zofia', 'Fagli credere di essere un ingranaggio perfetto, Jan. Così i pesci grossi ti lasciano in pace.', 'neutral'],
      ['lukas', 'Io gli farei un disegno bello così ti dà un aumento!', 'happy']
    ],
    [
      ['lukas', 'Papà, è vero che c\'è un signore buffo che prova a entrare con un passaporto disegnato a pastello?', 'happy'],
      ['jan', 'Ah, Milo! Sì, giura di venire dal "Valkistan". Ogni volta inventa una scusa nuova.', 'happy'],
      ['anna', 'Almeno qualcuno ti strappa un sorriso in mezzo a tutta quella burocrazia!', 'happy'],
      ['zofia', 'Un po\' di allegria fa bene all\'anima, anche nel 1982.', 'happy']
    ],
    [
      ['anna', 'Ho contato i risparmi prima di cena. Stiamo reggendo bene nonostante l\'affitto.', 'neutral'],
      ['jan', 'Più vado avanti, più regole aggiunge il Ministero: vaccini, carte d\'identità, embarghi...', 'neutral'],
      ['lukas', 'Se vuoi ti aiuto io a studiare il regolamento, papà! Sono bravissimo in geografia!', 'happy'],
      ['jan', 'Ottima idea: domani mi ripassi tutte le città di Koldaria e Brevia!', 'happy']
    ],
    [
      ['zofia', 'Hai sentito la radio pirata stasera, Jan? Parlano delle Lanterne in tutto il quartiere.', 'nervous'],
      ['anna', 'Zofia, spegni subito se la senti! Non vogliamo problemi con gli agenti del palazzo!', 'nervous'],
      ['jan', 'Allo sportello ne passano tanti che sussurrano cose strane... io faccio finta di niente e guardo le date.', 'neutral'],
      ['lukas', 'Ma cosa sono le Lanterne, papà? Quelle di carta che volano?', 'neutral']
    ],
    [
      ['anna', 'Guarda Lukas: ha finito tutti i compiti di matematica prima ancora che tornassi!', 'happy'],
      ['lukas', 'Visto papà? Ho calcolato persino quanti Koroni guadagni se non prendi multe!', 'happy'],
      ['jan', 'Bravo! Allora da domani ti assumo come mio contabile personale.', 'happy'],
      ['zofia', 'Questo ragazzo ha la testa fina come suo padre.', 'happy']
    ],
    [
      ['jan', 'Oggi una signora mi ha quasi commosso allo sportello, ma le mancava il permesso d\'ingresso...', 'neutral'],
      ['anna', 'È la parte più difficile del tuo lavoro, vero Jan? Dire di no guardandoli negli occhi.', 'pleading'],
      ['jan', 'Sì. Ma se lascio passare uno irregolare, la multa la paghiamo noi sull\'affitto.', 'neutral'],
      ['anna', 'Lo so, amore. Fai quello che puoi per proteggere la nostra famiglia.', 'happy']
    ]
  ] : [
    [
      ['anna', 'How was Booth 4 today, Jan? You look exhausted.', 'neutral'],
      ['jan', 'Endless queue, Anna. Half the passports were expired or forged, and the supervisor never blinks.', 'neutral'],
      ['lukas', 'Dad, can you show me how you stamp passports? I carved my own stamp out of a potato at school!', 'happy'],
      ['jan', 'Haha, you\'re already better than half the clerks at the Ministry, Lukas!', 'happy']
    ],
    [
      ['lukas', 'Dad, teacher asked what you do at the border. I told everyone you protect all of Valgravia!', 'happy'],
      ['anna', 'And you spoke well, sweetheart. Even if your father always comes home with red ink on his fingers.', 'happy'],
      ['jan', 'Red and green ink, Anna. Doesn\'t even wash off with soap anymore.', 'neutral'],
      ['zofia', 'All that matters is coming home safe every night, Jan.', 'happy']
    ],
    [
      ['zofia', 'I remember taking the train to Ostrava as a girl without showing a single piece of paper.', 'neutral'],
      ['anna', 'Mother, don\'t say that too loud near the window...', 'nervous'],
      ['lukas', 'Grandma, what was Ostrava like? Is the river really as huge as in the books?', 'happy'],
      ['jan', 'Someday, when all this is over, we\'ll go see it together, Lukas.', 'happy']
    ],
    [
      ['anna', 'Stood two hours at the market for a kilo of potatoes. At least the stove keeps us warm.', 'neutral'],
      ['jan', 'Folks at the border wait six hours in the snow just hoping to cross, Anna.', 'neutral'],
      ['lukas', 'If I were inspector, I\'d let through everyone who brought a dog!', 'happy'],
      ['anna', 'Good thing your father holds the stamps, or we\'d be arrested by breakfast!', 'happy']
    ],
    [
      ['anna', 'Tell me honestly, Jan: how\'s the supervisor? Even his name sounds strict.', 'nervous'],
      ['jan', 'Drops by every morning before the clock starts. Even inspects whatever I hang on the booth wall.', 'neutral'],
      ['zofia', 'Let them think you\'re a flawless cog, Jan. Keeps the big fish off your back.', 'neutral'],
      ['lukas', 'I\'ll draw him a nice picture so he gives you a raise!', 'happy']
    ],
    [
      ['lukas', 'Dad, is it true a funny man tries to cross with a passport drawn in crayon?', 'happy'],
      ['jan', 'Ah, Milo! Yes, swears he\'s from "Valkistan." Invents a brand-new excuse every time.', 'happy'],
      ['anna', 'At least someone gives you a laugh amidst all that paperwork!', 'happy'],
      ['zofia', 'A bit of humor keeps the spirit alive, even in 1982.', 'happy']
    ],
    [
      ['anna', 'Counted our savings before dinner. We\'re holding steady despite the rent.', 'neutral'],
      ['jan', 'Every week the Ministry piles on more rules: vaccines, ID cards, embargoes...', 'neutral'],
      ['lukas', 'I can quiz you on the rulebook, Dad! I\'m top of my class in geography!', 'happy'],
      ['jan', 'Deal: tomorrow you quiz me on every city in Koldaria and Brevia!', 'happy']
    ],
    [
      ['zofia', 'Did you hear the pirate radio tonight, Jan? Whole neighborhood is whispering about the Lanterns.', 'nervous'],
      ['anna', 'Zofia, switch it off if you ever catch it! We don\'t need building informants snooping!', 'nervous'],
      ['jan', 'Plenty of travelers whisper strange things at the window... I just keep my eyes on the dates.', 'neutral'],
      ['lukas', 'What are the Lanterns, Dad? Like paper lanterns that float up?', 'neutral']
    ],
    [
      ['anna', 'Look at Lukas: finished all his math homework before you even got home!', 'happy'],
      ['lukas', 'See Dad? I even calculated how many Koroni you earn when you get zero citations!', 'happy'],
      ['jan', 'Smart kid! Tomorrow I\'m hiring you as my personal accountant.', 'happy'],
      ['zofia', 'This boy has a sharp mind just like his father.', 'happy']
    ],
    [
      ['jan', 'A woman nearly broke my heart at the booth today, yet she had no entry permit...', 'neutral'],
      ['anna', 'That\'s the hardest part of your job, isn\'t it Jan? Saying no to their faces.', 'pleading'],
      ['jan', 'It is. Still, if I let one irregular traveler through, the fine comes out of our rent.', 'neutral'],
      ['anna', 'I know, love. You do what you must to keep our family safe.', 'happy']
    ]
  ];

  const idx = pickGeneralIdx(scenes.length);
  return {
    title: it ? `CASA NOVAK — SERA DEL GIORNO ${state.day}` : `NOVAK HOME — EVENING OF DAY ${state.day}`,
    baseMood: 'neutral',
    lines: filterAlive(scenes[idx])
  };
}

// High-craft retro pixel-art 1982 dining room backdrop (240x120 crisp pixel art, first-person perspective!)
function startRoomBackdropAnimation(canvas, fgCanvas, state, expenses) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const fgCtx = fgCanvas ? fgCanvas.getContext('2d') : null;
  const W = canvas.width;
  const H = canvas.height;
  const apt = state?.apartmentClass || 8;
  const upg = state?.upgrades || {};
  const warm = !!(expenses?.heat || upg.winterGear || apt <= 6);
  const fed = !!(expenses?.food || upg.familyFeast);

  const snow = Array.from({ length: 18 }, () => ({
    x: 11 + Math.random() * 44,
    y: 12 + Math.random() * 42,
    spd: 0.14 + Math.random() * 0.22
  }));

  let t = 0;
  let rafId = null;

  const draw = () => {
    t += 0.06;
    ctx.imageSmoothingEnabled = false;

    // 1. Textured 1982 wallpaper / wood wainscoting
    const wallBase = apt <= 5 ? '#3b2e24' : apt === 6 ? '#322b23' : apt === 7 ? '#2b2a23' : '#232621';
    const wallStripe = apt <= 5 ? '#45362a' : apt === 6 ? '#3a3228' : '#292c25';
    ctx.fillStyle = wallBase;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = wallStripe;
    for (let x = 0; x < W; x += 6) {
      ctx.fillRect(x, 0, 2, 82);
    }
    // Lower wooden wainscoting paneling
    ctx.fillStyle = apt <= 6 ? '#332317' : '#241e18';
    ctx.fillRect(0, 82, W, H - 82);
    ctx.fillStyle = '#181410';
    ctx.fillRect(0, 80, W, 3);
    ctx.fillStyle = '#4f3a27';
    ctx.fillRect(0, 83, W, 1);

    // 2. Snowy night Krasnograd window (left)
    ctx.fillStyle = '#3d3022';
    ctx.fillRect(9, 10, 48, 46);
    ctx.fillStyle = '#101824';
    ctx.fillRect(12, 13, 42, 40);
    // Distant apartment blocks with warm lit windows
    ctx.fillStyle = '#1a2433';
    ctx.fillRect(14, 34, 11, 19);
    ctx.fillRect(27, 28, 12, 25);
    ctx.fillRect(41, 32, 11, 21);
    ctx.fillStyle = '#ebbf60';
    ctx.fillRect(17, 38, 2, 2);
    ctx.fillRect(30, 33, 2, 2);
    ctx.fillRect(34, 40, 2, 2);
    ctx.fillRect(45, 36, 2, 2);
    // Falling snow outside window
    ctx.fillStyle = '#dbe6f0';
    snow.forEach((s) => {
      s.y += s.spd;
      if (s.y > 52) { s.y = 13; s.x = 12 + Math.random() * 41; }
      ctx.fillRect(Math.floor(s.x), Math.floor(s.y), 1, 1);
    });
    // Window mullions + sill
    ctx.fillStyle = '#4d3d2b';
    ctx.fillRect(32, 12, 2, 42);
    ctx.fillRect(11, 32, 44, 2);
    ctx.fillStyle = '#5c4934';
    ctx.fillRect(7, 56, 52, 3);

    // 3. Cast-iron coal stove (far left) with flickering firelight
    ctx.fillStyle = '#1d1f21';
    ctx.fillRect(18, 62, 20, 26);
    ctx.fillStyle = '#2d3033';
    ctx.fillRect(20, 64, 16, 22);
    ctx.fillRect(25, 58, 6, 6); // chimney pipe
    if (warm) {
      const f = Math.sin(t * 3.5) > 0 ? 1 : 0;
      ctx.fillStyle = '#c9491c';
      ctx.fillRect(23, 72, 10, 8);
      ctx.fillStyle = '#f59831';
      ctx.fillRect(24, 73 + f, 8, 6 - f);
      ctx.fillStyle = '#ffe585';
      ctx.fillRect(26, 75, 4, 3);
    } else {
      ctx.fillStyle = '#111314';
      ctx.fillRect(23, 72, 10, 8);
    }

    // 4. Framed wall painting (upgraded apartments)
    if (apt <= 6) {
      ctx.fillStyle = '#6e512d';
      ctx.fillRect(70, 14, 28, 20);
      ctx.fillStyle = '#203245';
      ctx.fillRect(72, 16, 24, 16);
      ctx.fillStyle = '#5a738a';
      ctx.fillRect(74, 24, 20, 8);
      ctx.fillStyle = '#f0dfa8';
      ctx.fillRect(90, 18, 3, 3);
    }

    // 5. Right wooden sideboard with purchased Tube Radio & 1982 B&W Television!
    ctx.fillStyle = '#3b2819';
    ctx.fillRect(178, 58, 54, 28);
    ctx.fillStyle = '#4d3522';
    ctx.fillRect(180, 60, 24, 24);
    ctx.fillRect(206, 60, 24, 24);
    ctx.fillStyle = '#d4aa57';
    ctx.fillRect(200, 71, 2, 2);
    ctx.fillRect(208, 71, 2, 2);

    if (upg.homeRadio) {
      // Vintage wooden tube radio with glowing tuning dial
      ctx.fillStyle = '#5c381c';
      ctx.fillRect(180, 44, 22, 14);
      ctx.fillStyle = '#d6c18f';
      ctx.fillRect(182, 46, 12, 8);
      ctx.fillStyle = '#735a34';
      for (let ry = 47; ry < 54; ry += 2) ctx.fillRect(183, ry, 10, 1);
      ctx.fillStyle = Math.sin(t * 2) > -0.5 ? '#78e06c' : '#3e8a36'; // glowing green magic eye
      ctx.fillRect(196, 47, 3, 2);
      ctx.fillStyle = '#e0b965';
      ctx.fillRect(196, 51, 3, 3);
    }

    if (upg.homeTv) {
      // 1982 Black & White CRT TV with rabbit-ear antennas & flickering broadcast!
      ctx.fillStyle = '#9aa4ab';
      ctx.fillRect(216, 28, 1, 7);
      ctx.fillRect(214, 25, 2, 3);
      ctx.fillRect(219, 25, 2, 3);
      ctx.fillStyle = '#2e2720';
      ctx.fillRect(204, 35, 28, 23);
      const tvFlicker = Math.floor(t * 4) % 3;
      ctx.fillStyle = tvFlicker === 0 ? '#8ba2ad' : tvFlicker === 1 ? '#7d95a1' : '#96adb8';
      ctx.fillRect(207, 38, 18, 15);
      ctx.fillStyle = 'rgba(235, 248, 255, 0.45)';
      ctx.fillRect(208, 39 + (tvFlicker * 3), 16, 2);
      ctx.fillStyle = '#c7a052';
      ctx.fillRect(227, 41, 3, 3);
      ctx.fillRect(227, 47, 3, 3);
    }

    // 6. Overhead hanging dining lamp + warm atmospheric light cone
    ctx.fillStyle = '#171411';
    ctx.fillRect(119, 0, 2, 10);
    ctx.fillStyle = warm ? '#b88c3b' : '#576166';
    ctx.fillRect(108, 10, 24, 5);
    ctx.fillStyle = warm ? '#ffe394' : '#c7d4d9';
    ctx.fillRect(112, 15, 16, 2);
    const grad = ctx.createRadialGradient(120, 18, 8, 120, 68, 115);
    grad.addColorStop(0, warm ? 'rgba(255, 206, 112, 0.24)' : 'rgba(155, 190, 220, 0.14)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 15, W, H - 15);

    // 7. First-person foreground wooden dinner table (drawn on fgCanvas ABOVE the seated family!)
    if (fgCtx) {
      const FW = fgCanvas.width;
      const FH = fgCanvas.height;
      fgCtx.clearRect(0, 0, FW, FH);
      fgCtx.imageSmoothingEnabled = false;

      // Table edge & wood grain planks in first-person foreground
      fgCtx.fillStyle = '#291b0f';
      fgCtx.fillRect(0, 10, FW, 2);
      fgCtx.fillStyle = '#5c3d22';
      fgCtx.fillRect(0, 12, FW, 22);
      fgCtx.fillStyle = '#6e4a2b';
      fgCtx.fillRect(0, 12, FW, 3);
      fgCtx.fillStyle = '#472e18';
      fgCtx.fillRect(0, 20, FW, 1);
      fgCtx.fillRect(0, 27, FW, 1);

      // Jan's own steaming tea mug in bottom-left first-person view!
      fgCtx.fillStyle = '#d4cbb8';
      fgCtx.fillRect(22, 14, 11, 11);
      fgCtx.fillStyle = '#b3a892';
      fgCtx.fillRect(33, 16, 3, 6);
      fgCtx.fillStyle = '#5e351e';
      fgCtx.fillRect(24, 15, 7, 2);
      // Animated steam above mug
      const stY = Math.floor(Math.sin(t * 2.2) * 1.5);
      fgCtx.fillStyle = 'rgba(245, 240, 225, 0.55)';
      fgCtx.fillRect(26, 8 + stY, 1, 5);
      fgCtx.fillRect(29, 6 - stY, 1, 6);

      if (fed) {
        // Steaming family soup tureen & warm loaf in center of table
        fgCtx.fillStyle = '#8c3726';
        fgCtx.fillRect(102, 12, 34, 12);
        fgCtx.fillStyle = '#ab4732';
        fgCtx.fillRect(104, 10, 30, 4);
        fgCtx.fillStyle = '#e8b95b';
        fgCtx.fillRect(107, 11, 24, 2);
        // Rising soup steam
        fgCtx.fillStyle = 'rgba(255, 248, 232, 0.58)';
        fgCtx.fillRect(113, 3 + stY, 1, 6);
        fgCtx.fillRect(119, 1 - stY, 1, 7);
        fgCtx.fillRect(125, 4 + stY, 1, 5);
        // Fresh bread loaf on cutting board
        fgCtx.fillStyle = '#735030';
        fgCtx.fillRect(68, 17, 24, 7);
        fgCtx.fillStyle = '#d6a45c';
        fgCtx.fillRect(71, 13, 18, 7);
        fgCtx.fillStyle = '#b8823c';
        fgCtx.fillRect(75, 14, 2, 4);
        fgCtx.fillRect(81, 14, 2, 4);
      }

      if (upg.lukasToy) {
        // Lukas's hand-painted wooden train resting on the table!
        fgCtx.fillStyle = '#b8322a';
        fgCtx.fillRect(156, 13, 15, 8);
        fgCtx.fillStyle = '#242424';
        fgCtx.fillRect(158, 9, 4, 4); // smokestack
        fgCtx.fillStyle = '#36689c';
        fgCtx.fillRect(173, 14, 12, 7);
        fgCtx.fillStyle = '#e0b965';
        fgCtx.fillRect(158, 20, 3, 2);
        fgCtx.fillRect(166, 20, 3, 2);
        fgCtx.fillRect(176, 20, 3, 2);
      }
    }

    rafId = requestAnimationFrame(draw);
  };

  rafId = requestAnimationFrame(draw);
  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}

export function shouldShowHomeScene(state, daySummary) {
  if (!state || state.mode !== 'campaign') return false;
  const anyAlive = (state.family || []).some((m) => m.alive);
  if (!anyAlive) return false;
  const inc = state?.story?.lastIncident;
  if (inc && inc.day === state.day) return true;
  if (state._justBoughtHomeItem) return true;
  if ((daySummary?.bribes || 0) > 0 && state.day % 2 === 0) return true;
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

  const fam = state?.family || [];
  const annaAlive = fam[0]?.alive !== false;
  const lukasAlive = fam[1]?.alive !== false;
  const zofiaAlive = fam[2]?.alive !== false;
  const faces = getFamilyFaces(state);
  const moods = {
    anna: script.baseMood || 'neutral',
    lukas: script.baseMood === 'nervous' ? 'nervous' : 'happy',
    zofia: script.baseMood || 'neutral'
  };
  const blinks = { anna: false, lukas: false, zofia: false };

  let idx = 0;

  body.innerHTML = `
    <div class="home-scene-head">
      <span class="home-scene-title">🏠 ${script.title}</span>
      <span class="home-scene-apt">${it ? `1ª PERSONA • CL. ${state.apartmentClass || 8}` : `1ST PERSON • CL. ${state.apartmentClass || 8}`}</span>
    </div>
    <div class="home-fp-stage">
      <canvas id="home-room-bg" class="home-room-bg" width="240" height="120"></canvas>
      <div class="home-family-row">
        ${annaAlive ? `
          <div class="home-member-slot anna" data-char="anna">
            <canvas id="home-canvas-anna" class="home-member-canvas" width="72" height="80"></canvas>
            <span class="home-member-tag">ANNA</span>
          </div>` : ''}
        ${lukasAlive ? `
          <div class="home-member-slot lukas" data-char="lukas">
            <canvas id="home-canvas-lukas" class="home-member-canvas" width="72" height="80"></canvas>
            <span class="home-member-tag">LUKAS</span>
          </div>` : ''}
        ${zofiaAlive ? `
          <div class="home-member-slot zofia" data-char="zofia">
            <canvas id="home-canvas-zofia" class="home-member-canvas" width="72" height="80"></canvas>
            <span class="home-member-tag">ZOFIA</span>
          </div>` : ''}
      </div>
      <canvas id="home-table-fg" class="home-table-fg" width="240" height="34"></canvas>
    </div>
    <div id="home-scene-log" class="home-scene-log"></div>
    <div class="home-scene-actions">
      <button id="btn-home-skip" class="btn-chip" type="button">${it ? 'SALTA' : 'SKIP'}</button>
      <button id="btn-home-next" class="btn-primary" type="button">${it ? 'AVANTI ▸' : 'NEXT ▸'}</button>
    </div>
  `;

  const bgCanvas = body.querySelector('#home-room-bg');
  const fgCanvas = body.querySelector('#home-table-fg');
  const memberCanvases = {
    anna: body.querySelector('#home-canvas-anna'),
    lukas: body.querySelector('#home-canvas-lukas'),
    zofia: body.querySelector('#home-canvas-zofia')
  };

  const repaintMember = (key) => {
    const c = memberCanvases[key];
    if (c && faces[key]) {
      paintFamilyPortrait(c, key, faces[key], moods[key], blinks[key]);
    }
  };
  ['anna', 'lukas', 'zofia'].forEach(repaintMember);

  const stopBackdrop = startRoomBackdropAnimation(bgCanvas, fgCanvas, state, expenses);
  const blinkInterval = setInterval(() => {
    const keys = ['anna', 'lukas', 'zofia'].filter((k) => !!memberCanvases[k]);
    if (!keys.length) return;
    const chosen = keys[Math.floor(Math.random() * keys.length)];
    blinks[chosen] = true;
    repaintMember(chosen);
    setTimeout(() => {
      blinks[chosen] = false;
      repaintMember(chosen);
    }, 150);
  }, 2200);

  const logEl = body.querySelector('#home-scene-log');
  const nextBtn = body.querySelector('#btn-home-next');
  const skipBtn = body.querySelector('#btn-home-skip');

  const finish = () => {
    stopBackdrop();
    clearInterval(blinkInterval);
    audio.stopVoice();
    modal.classList.remove('open');
    if (onDone) onDone();
  };

  const revealLine = () => {
    if (idx >= script.lines.length) {
      finish();
      return;
    }
    const [who, text, lineMood] = script.lines[idx];
    const meta = SPEAKER_META[who] || SPEAKER_META.jan;
    const row = document.createElement('div');
    row.className = 'home-dlg-row';
    row.innerHTML = `<span class="home-dlg-who" style="color:${meta.color};">${it ? meta.nameIt : meta.nameEn}:</span> <span>${text}</span>`;
    logEl.appendChild(row);
    logEl.scrollTop = logEl.scrollHeight;

    if (lineMood && memberCanvases[who]) {
      moods[who] = lineMood;
      repaintMember(who);
    }

    body.querySelectorAll('.home-member-slot').forEach((slot) => {
      const isSpk = slot.dataset.char === who;
      slot.classList.toggle('speaking', isSpk);
      slot.classList.toggle('listening', who !== 'jan' && !isSpk);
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
