// Gritty high-density retro pixel-art portrait engine (72x80 crisp pixel art — Papers, Please aesthetic)
// Desaturated, weathered, deeply human faces with heavy brow/eye shading, realistic noses,
// textured dithered stubble/hair, and clear subtle-yet-unmistakable emotions:
// 'neutral' | 'happy' | 'nervous' | 'angry' | 'pleading'

const SKIN_TONES = [
  { base: '#d9b293', shadow: '#b38566', deep: '#78503a', highlight: '#ebcab0', cheek: '#c9897e' },
  { base: '#cfa17e', shadow: '#a67656', deep: '#6e4731', highlight: '#e3ba98', cheek: '#bf7d70' },
  { base: '#bf8b67', shadow: '#946343', deep: '#5e3a24', highlight: '#d4a37f', cheek: '#b06d60' },
  { base: '#a36e4c', shadow: '#7a4c30', deep: '#4c2c19', highlight: '#ba8462', cheek: '#995b4e' },
  { base: '#7d4f35', shadow: '#593420', deep: '#361d10', highlight: '#946247', cheek: '#784237' },
  { base: '#d4b0a2', shadow: '#ad8576', deep: '#735045', highlight: '#e6c7ba', cheek: '#c48382' }
];

const YOUNG_HAIR_COLORS = [
  '#221b17', '#3b281c', '#5c3b24', '#7d532d', '#9e753e',
  '#752d1d', '#292c34'
];
const MID_HAIR_COLORS = [
  '#5c5b56', '#73706a', '#8c8a83', '#3b281c', '#292c34'
];
const SENIOR_HAIR_COLORS = [
  '#8c8a83', '#a6a39a', '#b8b5ab', '#75736d', '#9c998f'
];
const HAIR_COLORS = [...YOUNG_HAIR_COLORS, '#5c5b56', '#8c8a83'];

const COAT_COLORS = [
  '#384237', '#4d362d', '#2b3947', '#542d38', '#4a4633',
  '#323438', '#394a47', '#59422e', '#462c47'
];

const HAT_COLORS = ['#292c27', '#453629', '#253340', '#522828', '#4a4738'];

function randInt(max, rng = Math.random) {
  return Math.floor(rng() * max);
}

function pick(arr, rng = Math.random) {
  return arr[Math.floor(rng() * arr.length)];
}

function shadeHex(hex, delta) {
  if (!hex || hex[0] !== '#' || hex.length < 7) return hex || '#333333';
  const num = parseInt(hex.slice(1, 7), 16);
  const r = Math.max(0, Math.min(255, ((num >> 16) & 255) + delta));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + delta));
  const b = Math.max(0, Math.min(255, (num & 255) + delta));
  return `rgb(${r},${g},${b})`;
}

export function createRandomFace(sex = 'M', rng = Math.random, options = {}) {
  const isMale = sex === 'M';
  const age = typeof options.age === 'number' ? options.age : (22 + randInt(40, rng));
  const isYoung = age < 32;
  const isMid = age >= 48 && age < 58;
  const isSenior = age >= 58;

  const skinIdx = randInt(SKIN_TONES.length, rng);
  const hairColor = isSenior
    ? pick(SENIOR_HAIR_COLORS, rng)
    : isMid
      ? (rng() < 0.72 ? pick(SENIOR_HAIR_COLORS.slice(0, 4), rng) : pick(MID_HAIR_COLORS, rng))
      : isYoung
        ? pick(YOUNG_HAIR_COLORS, rng)
        : (rng() < 0.14 ? '#5c5b56' : pick(YOUNG_HAIR_COLORS, rng));
  const coatColor = pick(COAT_COLORS, rng);
  const hatColor = pick(HAT_COLORS, rng);

  // Male hair styles: 0=short, 1=parted, 2=slick, 3=spiky, 4=bald, 5=receding, 6=curly
  // Female hair styles: 7=bob, 8=long, 9=bun, 10=wavy, 11=pixie, 12=braids
  let hairStyle;
  if (isMale) {
    if (isYoung) hairStyle = pick([0, 1, 2, 3, 6], rng);
    else if (isSenior) hairStyle = pick([4, 5, 5, 1, 0], rng);
    else if (isMid) hairStyle = pick([0, 1, 2, 4, 5, 5], rng);
    else hairStyle = pick([0, 1, 2, 3, 5, 6], rng);
  } else {
    if (options.forceDistinctSex) hairStyle = isSenior ? pick([9, 9, 7, 10], rng) : pick([8, 9, 10, 12], rng);
    else if (isSenior) hairStyle = pick([9, 9, 7, 11, 10], rng);
    else if (isYoung) hairStyle = pick([7, 8, 8, 10, 11, 12], rng);
    else hairStyle = pick([7, 8, 9, 10, 11, 12], rng);
  }

  // Facial hair: 0=none, 1=stubble, 2=mustache, 3=goatee, 4=full beard
  const facialHair = isMale
    ? (options.forceDistinctSex
      ? pick([2, 3, 4], rng)
      : (rng() < (isYoung ? 0.35 : isSenior ? 0.62 : 0.52) ? pick(isYoung ? [1, 2, 3] : [1, 2, 3, 4], rng) : 0))
    : 0;

  // Glasses: 0=none, 1=rect, 2=round, 3=thick dark
  const glassesProb = isSenior ? 0.54 : isMid ? 0.38 : isYoung ? 0.14 : 0.25;
  const glasses = rng() < glassesProb ? pick(isSenior ? [1, 2, 2] : [1, 2, 3], rng) : 0;

  // Hat: 0=none, 1=ushanka, 2=flatcap, 3=beanie, 4=headscarf (F)
  let hat = 0;
  if (rng() < (isSenior ? 0.32 : 0.24)) {
    hat = isMale ? pick(isSenior ? [1, 2, 2] : [1, 2, 3], rng) : pick(isSenior ? [4, 4, 3] : [3, 4], rng);
  }

  const wrinkles = isSenior ? true : isMid ? (rng() < 0.88) : isYoung ? false : (rng() < 0.28);
  const eyeStyle = isSenior ? pick([1, 3, 3, 0], rng) : isYoung ? pick([0, 2, 0, 1], rng) : randInt(4, rng);

  return {
    sex,
    age,
    elderly: isSenior,
    skinIdx,
    faceShape: randInt(4, rng), // 0=oval, 1=square, 2=narrow, 3=wide/heavy
    hairStyle,
    hairColor,
    eyeStyle, // 0=standard, 1=narrow/heavy, 2=alert, 3=tired bags
    browStyle: randInt(4, rng), // 0=normal, 1=thick, 2=angled, 3=arched
    noseStyle: randInt(4, rng), // 0=small, 1=long, 2=wide/bulbous, 3=hooked
    mouthStyle: randInt(4, rng), // 0=neutral, 1=frown, 2=slight smile, 3=stern
    facialHair,
    glasses,
    hat,
    hatColor,
    coatColor,
    scar: rng() < (isYoung ? 0.08 : 0.15) ? randInt(3, rng) + 1 : 0,
    wrinkles,
    lipstick: !isMale && (options.forceDistinctSex || rng() < (isSenior ? 0.25 : 0.48))
  };
}

/**
 * Creates a clearly distinct imposter face for photo mismatch discrepancies.
 */
export function createImposterFace(originalFace, rng = Math.random) {
  let candidate;
  for (let i = 0; i < 8; i++) {
    candidate = createRandomFace(originalFace.sex, rng);
    if (
      candidate.hairStyle !== originalFace.hairStyle &&
      candidate.hairColor !== originalFace.hairColor &&
      candidate.facialHair !== originalFace.facialHair
    ) {
      break;
    }
  }
  if (candidate.glasses === originalFace.glasses) {
    candidate.glasses = originalFace.glasses === 0 ? 2 : 0;
  }
  return candidate;
}

/**
 * Renders a gritty, realistic 72x80 Papers-Please-style pixel-art portrait with clear emotions.
 * @param {HTMLCanvasElement} canvas
 * @param {object} face
 * @param {object} opts { mode: 'booth'|'photo'|'wanted'|'xray', blink, mood: 'neutral'|'nervous'|'angry'|'happy'|'pleading', hasContraband }
 */
export function renderPortrait(canvas, face, opts = {}) {
  if (!canvas || !face) return;
  const mode = opts.mode || 'booth';
  const W = 72;
  const H = mode === 'booth' ? 108 : 80;
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;

  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  if (mode === 'xray') {
    renderXray(ctx, W, H, !!opts.hasContraband, opts.sex || face.sex, opts.contrabandType);
    return;
  }

  // Crisp integer pixel-art primitives (ZERO blurry antialiasing!)
  const px = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  };

  const pOval = (cx, cy, rx, ry, col, dither = false) => {
    ctx.fillStyle = col;
    const x0 = Math.floor(cx - rx);
    const x1 = Math.ceil(cx + rx);
    const y0 = Math.floor(cy - ry);
    const y1 = Math.ceil(cy + ry);
    for (let y = y0; y <= y1; y++) {
      const dy = (y - cy) / ry;
      const dy2 = dy * dy;
      if (dy2 > 1) continue;
      for (let x = x0; x <= x1; x++) {
        if (dither && ((x + y) & 1) === 1) continue;
        const dx = (x - cx) / rx;
        if (dx * dx + dy2 <= 1) {
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }
  };

  const pLine = (x0, y0, x1, y1, col, thick = 1) => {
    ctx.fillStyle = col;
    x0 = Math.round(x0); y0 = Math.round(y0);
    x1 = Math.round(x1); y1 = Math.round(y1);
    const steps = Math.max(1, Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
    for (let i = 0; i <= steps; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / steps);
      const y = Math.round(y0 + ((y1 - y0) * i) / steps);
      ctx.fillRect(x, y, thick, thick);
    }
  };

  // 1. Background
  if (mode === 'booth') {
    ctx.clearRect(0, 0, W, H);
  } else if (mode === 'photo') {
    px(0, 0, W, H, '#c4beae');
    px(2, 2, W - 4, H - 4, '#b8b1a0');
  } else if (mode === 'wanted') {
    px(0, 0, W, H, '#c7bca3');
    for (let y = 10; y < H; y += 10) {
      px(0, y, W, 1, '#b0a388');
    }
  }

  const skin = SKIN_TONES[(face.skinIdx || 0) % SKIN_TONES.length];
  const hc = face.hairColor || '#3b281c';
  const hcDark = shadeHex(hc, -28);
  const hcLight = shadeHex(hc, 28);
  const coat = face.coatColor || '#384237';
  const coatDark = shadeHex(coat, -24);
  const coatLight = shadeHex(coat, 20);
  const hatCol = face.hatColor || '#292c27';
  const hatDark = shadeHex(hatCol, -22);
  const hatLight = shadeHex(hatCol, 20);
  const mood = opts.mood || 'neutral';
  const isF = face.sex === 'F';
  const cx = 36;

  // 2. Back hair / draped headscarf
  if (face.hat === 4) {
    pOval(cx, 38, 22, 24, hatDark);
    pOval(cx, 38, 20, 22, hatCol);
    px(15, 42, 42, 26, hatCol);
    px(16, 42, 4, 24, hatDark);
    px(52, 42, 4, 24, hatDark);
  } else if (face.hairStyle === 8 || face.hairStyle === 10 || face.hairStyle === 12) {
    // Full weathered long hair silhouette
    pOval(cx, 38, 21, 22, hcDark);
    px(15, 34, 42, 30, hcDark);
    px(17, 32, 38, 29, hc);
    // Textured pixel strands
    for (let sx = 18; sx <= 52; sx += 5) {
      px(sx, 38, 1, 20, hcDark);
      px(sx + 2, 34, 1, 14, hcLight);
    }
    if (face.hairStyle === 12) {
      // Twin braids over shoulders
      [15, 52].forEach((bx) => {
        for (let i = 0; i < 6; i++) {
          px(bx + (i % 2), 45 + i * 5, 4, 4, hc);
          px(bx + ((i + 1) % 2), 45 + i * 5, 2, 2, hcDark);
        }
        px(bx, 74, 5, 2, '#8c312b');
      });
    }
  } else if (face.hairStyle === 7) {
    // Heavy bob cut (classic Eastern European look like reference!)
    pOval(cx, 36, 21, 20, hcDark);
    pOval(cx, 35, 19, 18, hc);
    px(16, 36, 40, 18, hc);
    px(16, 52, 40, 3, hcDark);
    for (let sx = 18; sx <= 52; sx += 6) {
      px(sx, 36, 1, 16, hcDark);
    }
  }

  // 3. Shoulders, Coat & Scarf/Collar (gritty sloped silhouette; extends smoothly to H in booth mode for tall citizens!)
  const shHalf = isF ? 25 : 29;
  const coatRows = H - 58;
  for (let row = 0; row < coatRows; row++) {
    const y = 58 + row;
    const t = Math.min(1, row / 11);
    const half = Math.round(13 + (shHalf - 13) * Math.sqrt(t));
    px(cx - half, y, half * 2, 1, coat);
    // Outer contour dark rim
    px(cx - half, y, 2, 1, coatDark);
    px(cx + half - 2, y, 2, 1, coatDark);
  }
  // Shoulder highlight ridge & fabric folds
  pLine(cx - shHalf + 4, 66, cx - 14, 60, coatLight, 1);
  pLine(cx + 14, 60, cx + shHalf - 4, 66, coatLight, 1);
  pLine(cx - 18, 66, cx - 22, H - 1, coatDark, 2);
  pLine(cx + 17, 66, cx + 21, H - 1, coatDark, 2);

  // Shirt V & lapels / draped scarf
  if (isF && (face.skinIdx % 2 === 1)) {
    // Draped wool collar/shawl (just like reference!)
    pOval(cx, 62, 15, 7, coatDark);
    pOval(cx, 61, 13, 6, coatLight);
    pLine(cx - 11, 61, cx + 8, 67, coatDark, 2);
    pLine(cx + 10, 60, cx - 4, 68, coatLight, 1);
  } else {
    // Shirt V-neck
    for (let r = 0; r < 14; r++) {
      const hw = Math.max(1, 8 - Math.floor(r * 0.55));
      px(cx - hw, 59 + r, hw * 2, 1, '#cfc8b8');
    }
    // Dark tie or collar buttons
    if (!isF) {
      px(cx - 2, 62, 4, H - 62, '#262320');
      px(cx - 1, 63, 1, H - 64, '#3b3530');
    }
    // Lapels
    pLine(cx - 9, 59, cx - 14, 68, coatDark, 2);
    pLine(cx - 14, 68, cx - 4, 78, coatDark, 2);
    pLine(cx + 8, 59, cx + 13, 68, coatDark, 2);
    pLine(cx + 13, 68, cx + 3, 78, coatDark, 2);
  }

  // 4. Neck & heavy under-chin cast shadow
  const neckW = isF ? 11 : 14;
  px(cx - Math.floor(neckW / 2), 51, neckW, 11, skin.shadow);
  px(cx - Math.floor(neckW / 2) + 2, 55, neckW - 4, 6, skin.base);
  px(cx - Math.floor(neckW / 2), 51, neckW, 4, skin.deep); // harsh chin shadow!

  // 5. Head proportions (4 distinct real human builds: oval, square, narrow, heavy/round!)
  const rx = face.faceShape === 1 ? 15 : face.faceShape === 2 ? 12.5 : face.faceShape === 3 ? 16.5 : 14;
  const ry = face.faceShape === 3 ? 17.5 : face.faceShape === 2 ? 19 : 18;
  const headCy = 37;

  // Ears (tucked naturally at sides)
  const earX = Math.round(rx + 1);
  pOval(cx - earX, 38, 2.5, 4.5, skin.deep);
  pOval(cx - earX + 0.5, 38, 1.8, 3.5, skin.shadow);
  pOval(cx + earX, 38, 2.5, 4.5, skin.deep);
  pOval(cx + earX - 0.5, 38, 1.8, 3.5, skin.shadow);

  // Outer dark rim & main face block
  pOval(cx, headCy, rx + 1, ry + 1, skin.deep);
  pOval(cx, headCy, rx, ry, skin.shadow);

  // Square / heavy jaw shaping
  if (face.faceShape === 1) {
    px(cx - 14, 38, 28, 14, skin.shadow);
    px(cx - 13, 39, 26, 12, skin.base);
    px(cx - 14, 52, 28, 2, skin.deep);
  } else if (face.faceShape === 3) {
    // Heavier cheeks & double chin shadow
    pOval(cx, 43, rx + 0.5, 12, skin.deep);
    pOval(cx, 42, rx - 0.5, 11, skin.shadow);
  }

  // Lit inner planes of face (forehead, cheeks, chin) — stepped pixel-art planes!
  pOval(cx, headCy - 1, rx - 2, ry - 2, skin.base);
  if (face.faceShape === 3) {
    pOval(cx, 42, rx - 2.5, 9.5, skin.base);
    // Double chin crease
    pLine(cx - 7, 52, cx + 7, 52, skin.deep, 1);
  }

  // Forehead & cheekbone light patches (classic Papers, Please flat pixel highlights!)
  pOval(cx - 1, 26, rx * 0.52, 3.5, skin.highlight);
  pOval(cx - 9, 41, 3.8, 3.2, skin.highlight);
  pOval(cx + 9, 41, 3.8, 3.2, skin.highlight);
  px(cx - 4, 51, 8, 2, skin.highlight); // chin plane

  // Cheek flush / cold winter cheeks (more intense when angry!)
  if (mood === 'angry') {
    pOval(cx - 9, 41, 4.5, 3.5, '#ba5b52', true);
    pOval(cx + 9, 41, 4.5, 3.5, '#ba5b52', true);
  } else if (isF || face.faceShape === 3) {
    pOval(cx - 9, 42, 3.4, 2.8, skin.cheek);
    pOval(cx + 9, 42, 3.4, 2.8, skin.cheek);
  }

  // Deep cheekbone & temple shadows for weathered realism
  px(cx - Math.floor(rx), 33, 2, 12, skin.shadow);
  px(cx + Math.floor(rx) - 2, 33, 2, 12, skin.shadow);

  // Wrinkles / nasolabial lines / elderly aging cues / scars
  if (face.wrinkles || face.elderly) {
    px(cx - 7, 25, 14, 1, face.elderly ? skin.deep : skin.shadow);
    px(cx - 5, 27, 10, 1, skin.shadow);
    // Nasolabial folds (makes faces look genuinely human & older)
    pLine(cx - 6, 42, cx - 9, 48, face.elderly ? skin.deep : skin.shadow, 1);
    pLine(cx + 6, 42, cx + 9, 48, face.elderly ? skin.deep : skin.shadow, 1);
  }
  if (face.elderly) {
    // Extra forehead crease, crow's feet, cheek hollows & marionette lines for seniors (58+)
    px(cx - 6, 23, 12, 1, skin.shadow);
    px(cx - 12, 34, 2, 1, skin.deep);
    px(cx - 12, 36, 2, 1, skin.shadow);
    px(cx + 10, 34, 2, 1, skin.deep);
    px(cx + 10, 36, 2, 1, skin.shadow);
    // Subtle cheek hollow & lower mouth creases
    pLine(cx - 8, 49, cx - 7, 53, skin.shadow, 1);
    pLine(cx + 8, 49, cx + 7, 53, skin.shadow, 1);
    px(cx - 4, 53, 8, 1, skin.shadow);
  }
  if (face.scar === 1) pLine(cx - 9, 30, cx - 7, 39, '#7a3b36', 1);
  else if (face.scar === 2) pLine(cx + 6, 40, cx + 12, 43, '#7a3b36', 1);
  else if (face.scar === 3) pLine(cx + 9, 28, cx + 7, 36, '#7a3b36', 1);

  // 6. Facial Hair (dithered stubble / rugged beard / mustache)
  if (face.facialHair === 1) {
    pOval(cx, 46, rx - 1.5, 9, skin.deep, true);
  } else if (face.facialHair === 4) {
    pOval(cx, 47, rx - 0.5, 10, hcDark);
    pOval(cx, 46, rx - 1.5, 9, hc);
    // Leave mouth area clear inside beard
    pOval(cx, 47, 7, 3.5, skin.shadow);
    pOval(cx, 47, 5, 2.5, skin.base);
  } else if (face.facialHair === 3) {
    pOval(cx, 51, 6.5, 5, hcDark);
    pOval(cx, 50, 5.5, 4, hc);
  }

  // 7. Heavy Weathered Eye Sockets & Expressive Eyes (small, realistic, NEVER cartoony!)
  const eyeY = 35;
  const eyeOff = 6.5;

  [-1, 1].forEach((dir) => {
    const ex = Math.round(cx + dir * eyeOff);

    // Deep sunken eye socket & tired under-eye bags (core Papers, Please look!)
    pOval(ex, eyeY, 4.5, 3.2, skin.shadow);
    px(ex - 4, eyeY - 2, 8, 2, skin.deep); // upper socket crease
    if (face.eyeStyle === 3 || face.wrinkles || mood === 'nervous' || mood === 'pleading') {
      px(ex - 3, eyeY + 3, 6, 1, skin.deep); // dark lower bag
    }

    if (opts.blink) {
      px(ex - 3, eyeY, 6, 1, '#261b16');
    } else if (mood === 'happy') {
      // Warm human squint-smile eyes (curved lid, crow's feet!)
      px(ex - 3, eyeY - 1, 6, 2, '#d9d3c3');
      px(ex - 1, eyeY - 1, 2, 2, '#211914');
      px(ex - 3, eyeY - 2, 6, 1, '#291e18');
      px(ex - 3, eyeY + 1, 6, 1, skin.base); // raised cheek pushing lower lid up!
      px(ex + dir * 4, eyeY, 1, 1, skin.shadow); // smile crease
    } else if (mood === 'angry') {
      // Narrowed glaring eyes under heavy angry shadow
      px(ex - 3, eyeY, 6, 2, '#d4cebe');
      px(ex - 1, eyeY, 2, 2, '#1a120e');
      // Harsh angled upper eyelid cutting into eye
      if (dir < 0) {
        px(ex - 4, eyeY - 2, 4, 2, skin.deep);
        px(ex, eyeY - 1, 4, 2, skin.deep);
      } else {
        px(ex - 3, eyeY - 1, 4, 2, skin.deep);
        px(ex + 1, eyeY - 2, 4, 2, skin.deep);
      }
    } else if (mood === 'nervous') {
      // Tense wide-open eyes looking slightly sideways!
      px(ex - 3, eyeY - 1, 6, 3, '#ded9ca');
      px(ex, eyeY - 1, 2, 2, '#1c1613'); // shifted pupil
      px(ex - 3, eyeY - 2, 6, 1, '#2b2019');
    } else if (mood === 'pleading') {
      // Moist, downturned pleading eyes with tiny bright tear glint
      px(ex - 3, eyeY - 1, 6, 3, '#dad5c5');
      px(ex - 1, eyeY - 1, 2, 2, '#1f1916');
      px(ex - 1, eyeY - 1, 1, 1, '#eef8ff'); // glistening highlight
      px(ex + dir * 2, eyeY + 1, 1, 1, '#a9d6e8'); // tiny tear sheen at corner
      px(ex - 3, eyeY - 2, 6, 1, '#2b2019');
    } else {
      // Standard gritty tired eyes
      const eh = face.eyeStyle === 1 ? 2 : 3;
      px(ex - 3, eyeY - 1, 6, eh, '#d4cebe');
      px(ex - 1, eyeY - 1, 2, 2, '#1f1814');
      px(ex - 3, eyeY - 2, 6, 1, '#291e18');
      if (isF) {
        px(ex + dir * 3, eyeY - 1, 1, 1, '#241a15');
      }
    }
  });

  // 8. Heavy Expressive Eyebrows
  const browCol = hcDark;
  const browH = face.browStyle === 1 && !isF ? 2 : 1;

  if (mood === 'angry') {
    pLine(cx - 11, 30, cx - 3, 33, browCol, 2);
    pLine(cx + 10, 30, cx + 2, 33, browCol, 2);
    px(cx - 1, 31, 2, 3, skin.deep); // harsh frown crease!
  } else if (mood === 'nervous' || mood === 'pleading') {
    pLine(cx - 11, 33, cx - 3, 30, browCol, browH);
    pLine(cx + 10, 33, cx + 3, 30, browCol, browH);
    px(cx - 2, 29, 4, 1, skin.shadow); // worried forehead tension
  } else if (mood === 'happy') {
    pLine(cx - 11, 31, cx - 3, 30, browCol, browH);
    pLine(cx + 10, 31, cx + 3, 30, browCol, browH);
  } else {
    const by = face.browStyle === 3 ? 30 : 31;
    px(cx - 11, by, 7, browH, browCol);
    px(cx + 4, by, 7, browH, browCol);
    if (face.browStyle === 2) {
      px(cx - 11, by + 1, 2, 1, browCol);
      px(cx + 9, by + 1, 2, 1, browCol);
    }
  }

  // 9. Realistic Pixel-Art Nose (bridge light + rounded tip shadow + nostrils)
  const noseLen = face.noseStyle === 1 ? 10 : face.noseStyle === 0 ? 7 : 8;
  const noseW = face.noseStyle === 2 ? 4 : 3;
  const noseBot = 35 + noseLen;

  // Side shadow & tip mass
  px(cx, 35, 2, noseLen, skin.shadow);
  px(cx - 1, 36, 1, noseLen - 2, skin.highlight);
  pOval(cx, noseBot - 1, noseW, 2, skin.shadow);
  px(cx - noseW + 1, noseBot - 2, noseW * 2 - 2, 2, skin.base);
  px(cx - 1, noseBot - 2, 2, 1, skin.highlight);
  // Crisp nostrils & under-nose shadow
  px(cx - noseW + 1, noseBot, 2, 1, skin.deep);
  px(cx + noseW - 2, noseBot, 2, 1, skin.deep);
  px(cx - 1, noseBot + 1, 2, 1, skin.shadow);

  // 10. Grounded Expressive Mouth (human proportions, clear mood!)
  const my = 48;
  const lipCol = face.lipstick ? '#8f383a' : skin.deep;
  const lipLight = face.lipstick ? '#a84c4e' : skin.shadow;

  if (mood === 'happy') {
    // Natural relieved human smile (upturned corners + slight teeth gleam)
    px(cx - 5, my, 10, 2, '#5c2c28');
    px(cx - 4, my, 8, 1, '#ded8c8');
    px(cx - 6, my - 1, 2, 1, lipCol);
    px(cx + 4, my - 1, 2, 1, lipCol);
    px(cx - 4, my + 2, 8, 1, lipLight);
  } else if (mood === 'angry') {
    // Hard grimacing / shouting frown
    px(cx - 5, my - 1, 10, 2, '#471d1a');
    px(cx - 4, my, 8, 1, '#d6d0c0');
    px(cx - 6, my + 1, 2, 1, lipCol);
    px(cx + 4, my + 1, 2, 1, lipCol);
    px(cx - 4, my - 2, 8, 1, skin.deep);
  } else if (mood === 'nervous') {
    // Tight, slightly crooked tense mouth
    px(cx - 5, my, 4, 1, lipCol);
    px(cx - 1, my + 1, 4, 1, lipCol);
    px(cx + 3, my, 3, 1, lipCol);
    px(cx - 3, my + 2, 6, 1, skin.shadow);
  } else if (mood === 'pleading') {
    // Quivering downturned worried mouth
    px(cx - 4, my - 1, 8, 1, lipCol);
    px(cx - 5, my, 2, 1, lipCol);
    px(cx + 3, my, 2, 1, lipCol);
    px(cx - 3, my + 1, 6, 1, lipLight);
  } else {
    // Realistic weathered mouth
    if (face.mouthStyle === 2) {
      px(cx - 4, my, 8, 1, lipCol);
      px(cx - 5, my - 1, 1, 1, lipCol);
      px(cx + 4, my - 1, 1, 1, lipCol);
    } else if (face.mouthStyle === 1) {
      px(cx - 4, my - 1, 8, 1, lipCol);
      px(cx - 5, my, 1, 1, lipCol);
      px(cx + 4, my, 1, 1, lipCol);
    } else {
      px(cx - 5, my, 10, 1, lipCol);
    }
    px(cx - 3, my + 1, 6, 1, lipLight);
    if (isF || face.lipstick) {
      px(cx - 3, my - 1, 6, 1, lipLight);
    }
  }

  // Mustache over upper lip
  if (face.facialHair === 2 || face.facialHair === 3 || face.facialHair === 4) {
    px(cx - 7, 45, 14, 2, hc);
    px(cx - 8, 46, 16, 2, hcDark);
    px(cx - 5, 45, 10, 1, hcLight);
  }

  // 11. Front Hair (textured pixel locks, natural bangs & parting like reference!)
  if (face.hat !== 4) {
    switch (face.hairStyle) {
      case 0: // Short cropped
        pOval(cx, 22, rx + 0.5, 7, hcDark);
        pOval(cx, 21, rx - 0.5, 6, hc);
        px(cx - Math.floor(rx), 22, 3, 12, hcDark);
        px(cx + Math.floor(rx) - 3, 22, 3, 12, hcDark);
        px(cx - 6, 19, 10, 2, hcLight);
        break;
      case 1: // Side-parted
        pOval(cx, 22, rx + 0.5, 7, hcDark);
        pOval(cx, 21, rx - 0.5, 6, hc);
        px(cx - 12, 22, 16, 4, hc);
        px(cx - 12, 25, 12, 1, hcDark);
        px(cx + 4, 20, 2, 4, skin.shadow); // part line
        px(cx - Math.floor(rx), 22, 3, 13, hcDark);
        px(cx + Math.floor(rx) - 3, 22, 3, 12, hcDark);
        break;
      case 2: // Slicked back
        pOval(cx, 20, rx, 6.5, hcDark);
        pOval(cx, 19, rx - 1, 5.5, hc);
        px(cx - 8, 17, 16, 2, hcLight);
        px(cx - Math.floor(rx), 21, 3, 11, hcDark);
        px(cx + Math.floor(rx) - 3, 21, 3, 11, hcDark);
        break;
      case 3: // Messy/spiky
        pOval(cx, 22, rx, 6, hc);
        pLine(cx - 10, 21, cx - 12, 14, hc, 3);
        pLine(cx - 3, 20, cx - 4, 12, hcDark, 3);
        pLine(cx + 4, 20, cx + 6, 13, hc, 3);
        pLine(cx + 10, 21, cx + 12, 15, hcDark, 3);
        px(cx - Math.floor(rx), 22, 3, 11, hcDark);
        px(cx + Math.floor(rx) - 3, 22, 3, 11, hcDark);
        break;
      case 4: // Bald with realistic scalp sheen & thin side hair
        px(cx - 6, 20, 10, 2, skin.highlight);
        px(cx - Math.floor(rx), 28, 2, 8, hcDark);
        px(cx + Math.floor(rx) - 2, 28, 2, 8, hcDark);
        break;
      case 5: // Receding hairline
        pOval(cx, 20, 10, 4, hc);
        px(cx - Math.floor(rx), 22, 4, 13, hcDark);
        px(cx + Math.floor(rx) - 4, 22, 4, 13, hcDark);
        break;
      case 6: // Thick curly hair
        for (let i = -3; i <= 3; i++) {
          pOval(cx + i * 4.5, 21 + Math.abs(i) * 1.4, 4.5, 4.5, i % 2 === 0 ? hc : hcDark);
        }
        px(cx - 8, 18, 4, 2, hcLight);
        px(cx + 2, 18, 4, 2, hcLight);
        px(cx - Math.floor(rx) - 1, 24, 4, 12, hcDark);
        px(cx + Math.floor(rx) - 3, 24, 4, 12, hcDark);
        break;
      case 9: // High bun + parted front
        pOval(cx, 13, 8, 5, hcDark);
        pOval(cx, 12, 7, 4, hc);
        px(cx - 3, 10, 6, 1, hcLight);
      case 7: // Bob
      case 8: // Long
      case 10: // Wavy
      case 12: // Braids
        // Parted swept bangs framing forehead (just like reference woman!)
        pOval(cx, 21, rx + 1.5, 7, hcDark);
        pOval(cx, 20, rx + 0.5, 6, hc);
        // Swept side locks framing temples
        pLine(cx - 2, 20, cx - Math.floor(rx) - 1, 31, hc, 4);
        pLine(cx + 2, 20, cx + Math.floor(rx) - 1, 30, hc, 4);
        px(cx - Math.floor(rx) - 2, 26, 4, 16, hcDark);
        px(cx + Math.floor(rx) - 2, 26, 4, 16, hcDark);
        // Pixel highlight flecks
        px(cx - 9, 18, 5, 2, hcLight);
        px(cx + 4, 18, 4, 2, hcLight);
        break;
      case 11: // Pixie
        pOval(cx, 21, rx + 0.5, 6.5, hcDark);
        pOval(cx, 20, rx - 0.5, 5.5, hc);
        pLine(cx - 11, 23, cx + 4, 26, hc, 2);
        px(cx - Math.floor(rx), 22, 3, 11, hcDark);
        px(cx + Math.floor(rx) - 3, 22, 3, 11, hcDark);
        break;
    }
  }

  // 12. Glasses (crisp pixel frames)
  if (face.glasses === 1) {
    // Rectangular bureaucratic glasses
    const col = '#1c1a17';
    px(cx - 12, 32, 10, 1, col); px(cx - 12, 38, 10, 1, col);
    px(cx - 12, 32, 1, 7, col);  px(cx - 3, 32, 1, 7, col);
    px(cx + 2, 32, 10, 1, col);  px(cx + 2, 38, 10, 1, col);
    px(cx + 2, 32, 1, 7, col);   px(cx + 11, 32, 1, 7, col);
    px(cx - 2, 34, 4, 1, col);
  } else if (face.glasses === 2) {
    // Round wire-rim glasses
    const col = '#3b3326';
    px(cx - 10, 32, 6, 1, col); px(cx - 10, 38, 6, 1, col);
    px(cx - 11, 33, 1, 5, col); px(cx - 4, 33, 1, 5, col);
    px(cx + 4, 32, 6, 1, col);  px(cx + 4, 38, 6, 1, col);
    px(cx + 3, 33, 1, 5, col);  px(cx + 10, 33, 1, 5, col);
    px(cx - 3, 34, 6, 1, col);
  } else if (face.glasses === 3) {
    // Dark shades
    px(cx - 12, 32, 10, 6, '#171717');
    px(cx + 2, 32, 10, 6, '#171717');
    px(cx - 2, 34, 4, 2, '#171717');
    px(cx - 10, 33, 2, 2, '#475057');
    px(cx + 4, 33, 2, 2, '#475057');
  }

  // 13. Hats & Headscarf front wrap
  if (face.hat === 1) {
    // Ushanka with fur texture & badge
    px(cx - 19, 19, 6, 20, hatDark);
    px(cx + 13, 19, 6, 20, hatDark);
    px(cx - 18, 10, 36, 13, hatCol);
    px(cx - 16, 9, 32, 3, hatLight);
    px(cx - 12, 13, 24, 9, '#57524a');
    pOval(cx, 17, 11, 4, '#6b655b', true);
    px(cx - 2, 15, 4, 4, '#a83c36');
    px(cx - 1, 16, 2, 2, '#e3be62');
  } else if (face.hat === 2) {
    // Flatcap
    pOval(cx, 18, 18, 6, hatCol);
    px(cx - 16, 13, 32, 4, hatLight);
    px(cx - 19, 20, 38, 3, '#1b1d19');
  } else if (face.hat === 3) {
    // Wool beanie
    pOval(cx, 20, 16, 10, hatCol);
    px(cx - 17, 19, 34, 5, hatDark);
    for (let x = cx - 14; x <= cx + 14; x += 4) {
      px(x, 19, 1, 5, hatLight);
    }
  } else if (face.hat === 4) {
    // Headscarf forehead wrap & chin fold
    pOval(cx, 20, 17, 6, hatCol);
    px(cx - 16, 18, 32, 4, hatLight);
    px(cx - 13, 52, 26, 7, hatDark);
    px(cx - 11, 53, 22, 4, hatCol);
  }

  // 14. Crisp pixel-art nervous sweat droplet (only when nervous in booth)
  if (mode === 'booth' && mood === 'nervous') {
    px(cx + 11, 26, 2, 5, '#7ac6e3');
    px(cx + 12, 28, 2, 3, '#bfeaff');
    px(cx + 12, 29, 1, 1, '#ffffff');
  }

  // 15. Authentic archival photo / mugshot treatment
  if (mode === 'photo' || mode === 'wanted') {
    const img = ctx.getImageData(0, 0, W, H);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const gray = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
      if (mode === 'photo') {
        // Quantized sepia ID photo (authentic Papers, Please grayscale-sepia look!)
        const q = Math.round(gray / 20) * 20;
        d[i] = Math.min(255, q * 1.03 + 6);
        d[i + 1] = Math.min(255, q * 0.99 + 2);
        d[i + 2] = Math.min(255, q * 0.88);
      } else {
        // High-contrast printed wanted mugshot
        const c = (gray - 128) * 1.3 + 128;
        d[i] = Math.max(20, Math.min(238, c + 10));
        d[i + 1] = Math.max(18, Math.min(230, c + 4));
        d[i + 2] = Math.max(15, Math.min(208, c - 12));
      }
    }
    ctx.putImageData(img, 0, 0);
  }
}

function renderXray(ctx, W, H, hasContraband, sex = 'M', contrabandType = 'drugs') {
  ctx.fillStyle = '#071c22';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#0c2b33';
  for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);

  drawBackscatterFigure(ctx, 36, 4, sex, 'front', hasContraband ? contrabandType : null, 1.32, null, 'xray');
}

/**
 * Renders a gritty, realistic Papers-Please-style backscatter full-body scan (FRONT & BACK views)
 * in olive-sepia archival scan tones on a crisp 96x64 pixel-art card!
 */
export function renderBodyScanCard(canvas, opts = {}) {
  if (!canvas) return;
  const W = 96;
  const H = 64;
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;

  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;

  // Deep archival dark olive-charcoal scan backdrop (inspired by Papers, Please scanner!)
  ctx.fillStyle = '#1b1a14';
  ctx.fillRect(0, 0, W, H);

  // Subtle horizontal scanlines + center divider
  ctx.fillStyle = '#222119';
  for (let y = 0; y < H; y += 2) {
    ctx.fillRect(0, y, W, 1);
  }
  ctx.fillStyle = '#474334';
  ctx.fillRect(47, 2, 2, H - 4);

  // Corner measurement ticks
  ctx.fillStyle = '#5c5742';
  for (let y = 8; y < H - 4; y += 8) {
    ctx.fillRect(1, y, 3, 1);
    ctx.fillRect(W - 4, y, 3, 1);
  }

  const sex = opts.sex === 'F' ? 'F' : 'M';
  const contraband = opts.hasContraband ? (opts.contrabandType || 'drugs') : null;
  const benignItem = opts.benignItem || null;

  // Left: FRONT view (center x=24), Right: BACK view (center x=72)
  drawBackscatterFigure(ctx, 24, 7, sex, 'front', contraband, 1.0, benignItem, 'sepia');
  drawBackscatterFigure(ctx, 72, 7, sex, 'back', contraband, 1.0, benignItem, 'sepia');

  ctx.fillStyle = '#b5ab8a';
  ctx.font = 'bold 5px monospace';
  ctx.fillText('FRONT', 14, 6);
  ctx.fillText('BACK', 64, 6);
}

function drawBackscatterFigure(ctx, cx, topY, sex, side, contrabandType, scale = 1.0, benignItem = null, palette = 'sepia') {
  const px = (dx, dy, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(
      Math.round(cx + dx * scale),
      Math.round(topY + dy * scale),
      Math.max(1, Math.round(w * scale)),
      Math.max(1, Math.round(h * scale))
    );
  };

  const isSepia = palette === 'sepia';
  const bodyOuter = isSepia ? '#635c47' : '#2f6c73';
  const bodyMid   = isSepia ? '#9c9273' : '#4c9aa3';
  const bodyHi    = isSepia ? '#cfc5a3' : '#7fd0d9';
  const bodyShade = isSepia ? '#403b2c' : '#204d54';
  const bodyDeep  = isSepia ? '#29261c' : '#16353b';
  const isF = sex === 'F';

  // Head & neck
  px(-4, 0, 8, 9, bodyOuter);
  px(-3, 1, 6, 7, bodyMid);
  px(-2, 2, 4, 4, bodyHi);
  px(-2, 9, 4, 3, bodyOuter);
  px(-1, 9, 2, 3, bodyMid);

  if (isF) {
    // Female anatomical backscatter silhouette
    px(-8, 12, 16, 4, bodyOuter);
    px(-7, 13, 14, 3, bodyMid);
    px(-7, 16, 14, 6, bodyOuter);
    px(-6, 16, 12, 5, bodyMid);
    if (side === 'front') {
      px(-5, 17, 4, 4, bodyHi);
      px(1, 17, 4, 4, bodyHi);
      px(-1, 18, 2, 3, bodyShade);
      px(-5, 21, 10, 1, bodyShade);
    } else {
      px(-5, 15, 3, 5, bodyHi);
      px(2, 15, 3, 5, bodyHi);
      px(-1, 14, 2, 14, bodyShade);
    }
    px(-5, 22, 10, 5, bodyOuter);
    px(-4, 22, 8, 5, bodyMid);
    if (side === 'front') px(-1, 24, 2, 1, bodyShade);
    px(-7, 27, 14, 7, bodyOuter);
    px(-6, 27, 12, 6, bodyMid);
    if (side === 'front') {
      px(-3, 29, 6, 2, bodyHi);
      px(-2, 31, 4, 2, bodyShade);
      px(-1, 32, 2, 2, bodyDeep);
    } else {
      px(-6, 28, 5, 5, bodyHi);
      px(1, 28, 5, 5, bodyHi);
      px(-1, 28, 2, 6, bodyShade);
    }
    px(-11, 13, 3, 18, bodyOuter);
    px(-10, 14, 2, 16, bodyMid);
    px(8, 13, 3, 18, bodyOuter);
    px(8, 14, 2, 16, bodyMid);
    px(-6, 34, 5, 19, bodyOuter);
    px(-5, 34, 3, 18, bodyMid);
    px(1, 34, 5, 19, bodyOuter);
    px(2, 34, 3, 18, bodyMid);
    px(-7, 53, 6, 2, bodyOuter);
    px(1, 53, 6, 2, bodyOuter);
  } else {
    // Male anatomical backscatter silhouette
    px(-10, 12, 20, 5, bodyOuter);
    px(-9, 13, 18, 4, bodyMid);
    px(-8, 17, 16, 6, bodyOuter);
    px(-7, 17, 14, 5, bodyMid);
    if (side === 'front') {
      px(-6, 17, 5, 3, bodyHi);
      px(1, 17, 5, 3, bodyHi);
      px(-1, 17, 2, 4, bodyShade);
    } else {
      px(-6, 15, 4, 6, bodyHi);
      px(2, 15, 4, 6, bodyHi);
      px(-1, 14, 2, 15, bodyShade);
    }
    px(-7, 23, 14, 6, bodyOuter);
    px(-6, 23, 12, 6, bodyMid);
    if (side === 'front') {
      px(-4, 24, 3, 4, bodyHi);
      px(1, 24, 3, 4, bodyHi);
    }
    px(-7, 29, 14, 5, bodyOuter);
    px(-6, 29, 12, 4, bodyMid);
    if (side === 'front') {
      px(-2, 31, 4, 3, bodyShade);
      px(-1, 32, 2, 4, bodyHi);
      px(-2, 33, 4, 2, bodyMid);
    } else {
      px(-5, 29, 4, 5, bodyHi);
      px(1, 29, 4, 5, bodyHi);
      px(-1, 29, 2, 5, bodyShade);
    }
    px(-13, 13, 3, 19, bodyOuter);
    px(-12, 14, 2, 17, bodyMid);
    px(10, 13, 3, 19, bodyOuter);
    px(10, 14, 2, 17, bodyMid);
    px(-6, 34, 5, 19, bodyOuter);
    px(-5, 34, 3, 18, bodyMid);
    px(1, 34, 5, 19, bodyOuter);
    px(2, 34, 3, 18, bodyMid);
    px(-7, 53, 6, 2, bodyOuter);
    px(1, 53, 6, 2, bodyOuter);
  }

  // Harmless everyday carried items
  if (!contrabandType && benignItem) {
    if (benignItem === 'watch' && side === 'front') px(-12, 28, 3, 2, '#ece7d5');
    else if (benignItem === 'buckle' && side === 'front') px(-2, 28, 4, 2, '#ece7d5');
    else if (benignItem === 'keys' && side === 'front') px(3, 31, 2, 3, '#ded9c8');
  }

  if (!contrabandType) return;

  // High-contrast taped contraband (dark metal/red alert silhouette clearly strapped to body!)
  const alertOuter = isSepia ? '#14120e' : '#ff3b30';
  const alertCore  = isSepia ? '#e34234' : '#ffe066';
  const tape       = isSepia ? '#e8e0c8' : '#ff9f43';

  if (contrabandType === 'pistol' && side === 'back') {
    px(-6, 24, 12, 5, tape);
    px(-5, 25, 10, 3, alertOuter);
    px(-4, 26, 8, 1, alertCore);
    px(-5, 28, 3, 4, alertOuter);
    px(-4, 28, 1, 3, alertCore);
  } else if (contrabandType === 'drugs') {
    if (side === 'front') {
      px(-6, 21, 12, 7, tape);
      px(-5, 22, 10, 5, alertOuter);
      px(-4, 23, 8, 3, alertCore);
    } else {
      px(-5, 37, 4, 6, alertOuter);
      px(-4, 38, 2, 4, alertCore);
      px(1, 37, 4, 6, alertOuter);
      px(2, 38, 2, 4, alertCore);
    }
  } else if (contrabandType === 'knife' && side === 'front') {
    px(1, 42, 5, 7, tape);
    px(2, 41, 3, 10, alertOuter);
    px(3, 42, 1, 8, alertCore);
  } else if (contrabandType === 'explosive' && side === 'front') {
    px(-7, 18, 14, 7, tape);
    px(-6, 18, 12, 7, alertOuter);
    px(-4, 19, 3, 5, alertCore);
    px(1, 19, 3, 5, alertCore);
    px(-1, 16, 2, 2, '#ffffff');
  } else if (contrabandType === 'vials' && side === 'front') {
    px(-6, 22, 12, 3, tape);
    for (let i = -5; i <= 3; i += 3) {
      px(i, 21, 2, 6, alertOuter);
      px(i, 22, 1, 4, alertCore);
    }
  } else if (contrabandType === 'microfilm' && side === 'back') {
    px(0, 16, 7, 4, tape);
    px(1, 15, 5, 6, alertOuter);
    px(2, 16, 3, 4, alertCore);
  } else if (side === 'front' && (contrabandType === 'pistol' || contrabandType === 'microfilm')) {
    px(-3, 25, 6, 3, 'rgba(180, 50, 40, 0.35)');
  }
}

/**
 * Renders a 72x80 high-density pixel-art Valgravian State Security Guard matching the exact
 * gritty shading, proportions, and texture density of citizens — with a unique elite uniform.
 * @param {HTMLCanvasElement} canvas
 * @param {'left'|'right'} side  'left' = Veteran Sergeant (iron mustache), 'right' = Tactical Officer (dark shades & scar)
 */
export function renderSecurityGuard(canvas, side = 'left') {
  if (!canvas) return;
  const W = 72;
  const H = 80;
  if (canvas.width !== W) canvas.width = W;
  if (canvas.height !== H) canvas.height = H;

  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, W, H);

  const px = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  };

  const pOval = (cx, cy, rx, ry, col, dither = false) => {
    ctx.fillStyle = col;
    const x0 = Math.floor(cx - rx);
    const x1 = Math.ceil(cx + rx);
    const y0 = Math.floor(cy - ry);
    const y1 = Math.ceil(cy + ry);
    for (let y = y0; y <= y1; y++) {
      const dy = (y - cy) / ry;
      const dy2 = dy * dy;
      if (dy2 > 1) continue;
      for (let x = x0; x <= x1; x++) {
        if (dither && ((x + y) & 1) === 1) continue;
        const dx = (x - cx) / rx;
        if (dx * dx + dy2 <= 1) ctx.fillRect(x, y, 1, 1);
      }
    }
  };

  const pLine = (x0, y0, x1, y1, col, thick = 1) => {
    ctx.fillStyle = col;
    x0 = Math.round(x0); y0 = Math.round(y0);
    x1 = Math.round(x1); y1 = Math.round(y1);
    const steps = Math.max(1, Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
    for (let i = 0; i <= steps; i++) {
      const x = Math.round(x0 + ((x1 - x0) * i) / steps);
      const y = Math.round(y0 + ((y1 - y0) * i) / steps);
      ctx.fillRect(x, y, thick, thick);
    }
  };

  const isLeft = side === 'left';
  const cx = 36;
  const skin = isLeft ? SKIN_TONES[1] : SKIN_TONES[0];

  // Elite Valgravian Security palette (deep slate-petrol wool, crimson insignia, weathered brass, dark leather)
  const uniBase = '#223336';
  const uniDark = '#152022';
  const uniDeep = '#0e1617';
  const uniLight = '#32484c';
  const crimBase = '#9e2620';
  const crimDark = '#6b1713';
  const crimHi = '#c73a32';
  const brass = '#cfa64c';
  const brassHi = '#f0d27d';
  const brassDark = '#7d5f24';
  const leather = '#1b1715';
  const leatherHi = '#38312d';

  // 1. Slung border carbine behind outer shoulder (detailed steel barrel, front sight, wood forend)
  const gunX = isLeft ? 10 : 58;
  px(gunX, 11, 3, 46, '#141718');
  px(gunX + 1, 11, 1, 42, '#3b4347'); // steel highlight
  px(gunX - (isLeft ? 1 : 0), 13, 4, 2, '#1c2124'); // front sight hood
  px(gunX - 1, 22, 5, 3, '#282e30'); // gas block
  px(gunX - 1, 34, 5, 14, '#59371e'); // wooden handguard
  px(gunX, 35, 2, 12, '#784d2c'); // wood grain highlight

  // 2. Heavy Military Greatcoat Shoulders (same 72x80 sloped anatomy as citizens + wool dither texture)
  const shHalf = 29;
  for (let row = 0; row < 23; row++) {
    const y = 57 + row;
    const t = Math.min(1, row / 10);
    const half = Math.round(14 + (shHalf - 14) * Math.sqrt(t));
    px(cx - half, y, half * 2, 1, uniBase);
    // Subtle wool weave texture
    for (let x = cx - half + 3; x < cx + half - 3; x += 4) {
      if (((x + y) & 3) === 0) px(x, y, 1, 1, uniDark);
    }
    px(cx - half, y, 2, 1, uniDeep);
    px(cx + half - 2, y, 2, 1, uniDeep);
  }
  // Shoulder folds & double-breasted storm flap
  pLine(cx - shHalf + 4, 65, cx - 15, 59, uniLight, 1);
  pLine(cx + 15, 59, cx + shHalf - 4, 65, uniLight, 1);
  px(cx - 1, 61, 2, 19, uniDeep);
  px(cx + 1, 61, 1, 19, uniLight);

  // Rigid crimson & gold Officer Shoulder Epaulets
  [-1, 1].forEach((dir) => {
    const ex = dir < 0 ? cx - 25 : cx + 13;
    px(ex, 57, 12, 4, crimDark);
    px(ex + 1, 57, 10, 3, crimBase);
    px(ex + 2, 57, 8, 1, crimHi);
    // Gold rank stripes + button
    px(ex + (dir < 0 ? 8 : 2), 58, 2, 2, brassHi);
    px(ex + (dir < 0 ? 4 : 6), 58, 1, 2, brass);
  });

  // High Standing Military Collar with crimson State Security tabs
  px(cx - 11, 55, 22, 8, uniDark);
  px(cx - 10, 56, 20, 6, uniBase);
  px(cx - 9, 57, 6, 3, crimBase);
  px(cx + 3, 57, 6, 3, crimBase);
  px(cx - 8, 58, 2, 1, brassHi);
  px(cx + 6, 58, 2, 1, brassHi);
  // Inner crisp shirt & dark tie peek
  px(cx - 3, 58, 6, 5, '#c7c1b2');
  px(cx - 1, 59, 2, 5, '#191a1c');

  // Diagonal Leather Sam Browne Cross-Belt + Brass Buckle & Double-Breasted Buttons
  if (isLeft) {
    pLine(cx - 21, 59, cx + 16, 79, leather, 4);
    pLine(cx - 20, 59, cx + 17, 79, leatherHi, 1);
  } else {
    pLine(cx + 21, 59, cx - 16, 79, leather, 4);
    pLine(cx + 20, 59, cx - 17, 79, leatherHi, 1);
  }
  // Double-breasted weathered brass buttons
  [65, 72].forEach((by) => {
    [-7, 6].forEach((dx) => {
      px(cx + dx, by, 3, 3, brassDark);
      px(cx + dx, by, 2, 2, brass);
      px(cx + dx, by, 1, 1, brassHi);
    });
  });

  // Security Armband on outer sleeve
  const armX = isLeft ? cx - 26 : cx + 19;
  px(armX, 68, 7, 5, crimDark);
  px(armX, 69, 7, 3, crimBase);
  px(armX + 2, 70, 3, 1, brassHi);

  // 3. Neck & chin shadow (identical anatomy to citizens!)
  px(cx - 7, 50, 14, 9, skin.shadow);
  px(cx - 5, 53, 10, 5, skin.base);
  px(cx - 7, 50, 14, 4, skin.deep);

  // 4. Head & Jaw (matching citizen 72x80 proportions & stepped planes)
  const rx = isLeft ? 15 : 14;
  const ry = 17.5;
  const headCy = 37;
  const earX = Math.round(rx + 1);
  pOval(cx - earX, 38, 2.5, 4.5, skin.deep);
  pOval(cx - earX + 0.5, 38, 1.8, 3.5, skin.shadow);
  pOval(cx + earX, 38, 2.5, 4.5, skin.deep);
  pOval(cx + earX - 0.5, 38, 1.8, 3.5, skin.shadow);

  pOval(cx, headCy, rx + 1, ry + 1, skin.deep);
  pOval(cx, headCy, rx, ry, skin.shadow);
  // Firm squared military jaw
  px(cx - 13, 39, 26, 12, skin.shadow);
  px(cx - 12, 40, 24, 10, skin.base);
  px(cx - 13, 51, 26, 2, skin.deep);
  pOval(cx, headCy - 1, rx - 2, ry - 2, skin.base);

  // Cheekbone & chin planes + visor cast shadow across upper forehead
  pOval(cx - 9, 41, 3.6, 3.0, skin.highlight);
  pOval(cx + 9, 41, 3.6, 3.0, skin.highlight);
  px(cx - 4, 50, 8, 2, skin.highlight);
  px(cx - Math.floor(rx), 33, 2, 12, skin.shadow);
  px(cx + Math.floor(rx) - 2, 33, 2, 12, skin.shadow);
  px(cx - 14, 24, 28, 6, skin.deep); // deep shadow cast by peaked officer visor!
  px(cx - 13, 29, 26, 2, skin.shadow);

  // Subtle sideburns under cap
  const hairCol = isLeft ? '#54534f' : '#261e1a';
  px(cx - Math.floor(rx), 27, 3, 9, hairCol);
  px(cx + Math.floor(rx) - 3, 27, 3, 9, hairCol);

  // Distinct character details between Left Sergeant & Right Tactical Officer
  if (!isLeft) {
    // Rugged dithered stubble + small cheek scar on right officer
    pOval(cx, 46, rx - 1.5, 8.5, skin.deep, true);
    pLine(cx + 6, 40, cx + 11, 44, '#7a3b36', 1);
  } else {
    // Weathered nasolabial creases on veteran sergeant
    pLine(cx - 6, 42, cx - 9, 47, skin.shadow, 1);
    pLine(cx + 6, 42, cx + 9, 47, skin.shadow, 1);
  }

  // 5. Eyes & Heavy Stern Brows (glancing slightly inward toward the detained citizen!)
  const eyeY = 35;
  const gaze = isLeft ? 1 : -1;
  [-1, 1].forEach((dir) => {
    const ex = Math.round(cx + dir * 6.5);
    pOval(ex, eyeY, 4.5, 3.0, skin.shadow);
    px(ex - 4, eyeY - 2, 8, 2, skin.deep);
    px(ex - 3, eyeY, 6, 2, '#d4cebe');
    px(ex - 1 + gaze, eyeY, 2, 2, '#18120f');
    px(ex - 3, eyeY - 1, 6, 1, '#261b16');
  });

  // Heavy angled military brows
  pLine(cx - 11, 31, cx - 3, 33, isLeft ? '#3d3c38' : '#1b1512', 2);
  pLine(cx + 10, 31, cx + 2, 33, isLeft ? '#3d3c38' : '#1b1512', 2);
  px(cx - 1, 31, 2, 3, skin.deep);

  // Right Officer wears iconic dark 1982 State Security tactical shades with pixel sheen!
  if (!isLeft) {
    px(cx - 12, 32, 10, 6, '#14171a');
    px(cx + 2, 32, 10, 6, '#14171a');
    px(cx - 2, 33, 4, 2, '#222629'); // nose bridge
    px(cx - 11, 33, 8, 4, '#212b33'); // smoked lens tint
    px(cx + 3, 33, 8, 4, '#212b33');
    // Crisp diagonal glass glare
    pLine(cx - 10, 36, cx - 6, 33, '#586d7d', 1);
    pLine(cx + 4, 36, cx + 8, 33, '#586d7d', 1);
  }

  // 6. Nose (matching citizen pixel-art nose structure)
  px(cx, 35, 2, 8, skin.shadow);
  px(cx - 1, 36, 1, 6, skin.highlight);
  pOval(cx, 42, 3, 2, skin.shadow);
  px(cx - 2, 41, 4, 2, skin.base);
  px(cx - 1, 41, 2, 1, skin.highlight);
  px(cx - 2, 43, 2, 1, skin.deep);
  px(cx + 1, 43, 2, 1, skin.deep);

  // 7. Stern Mouth + Veteran Iron Mustache (on Left Sergeant)
  px(cx - 5, 48, 10, 1, skin.deep);
  px(cx - 6, 49, 2, 1, skin.deep);
  px(cx + 4, 49, 2, 1, skin.deep);
  px(cx - 3, 49, 6, 1, skin.shadow);

  if (isLeft) {
    px(cx - 8, 45, 16, 2, '#5e5d58');
    px(cx - 9, 46, 18, 2, '#3d3c38');
    px(cx - 6, 45, 12, 1, '#82807a');
  }

  // 8. Iconic High-Crown Valgravian State Security Peaked Cap (72x80 detailed shading!)
  // Flared upper crown
  for (let row = 0; row < 10; row++) {
    const y = 10 + row;
    const half = Math.round(16 + (10 - row) * 0.55);
    px(cx - half, y, half * 2, 1, uniBase);
    px(cx - half, y, 2, 1, uniDeep);
    px(cx + half - 2, y, 2, 1, uniDeep);
  }
  // Crown top rim & piped crimson edging
  px(cx - 21, 9, 42, 2, uniDeep);
  px(cx - 20, 10, 40, 1, crimHi); // thin crimson crown piping!
  px(cx - 14, 12, 16, 2, uniLight); // fabric sheen on crown

  // Crimson Officer Cap Band + Gold Chin Cord
  px(cx - 17, 19, 34, 5, crimDark);
  px(cx - 16, 20, 32, 3, crimBase);
  px(cx - 14, 20, 28, 1, crimHi);
  px(cx - 16, 23, 32, 1, brass); // braided gold cord
  for (let gx = cx - 14; gx <= cx + 14; gx += 4) {
    px(gx, 23, 2, 1, brassHi);
  }

  // Valgravian Gold Star & Winged Crest Cockade
  px(cx - 4, 13, 8, 6, brassDark);
  px(cx - 3, 14, 6, 4, brass);
  px(cx - 1, 13, 2, 5, brassHi);
  px(cx - 3, 15, 6, 2, brassHi);
  px(cx - 1, 15, 2, 2, crimHi); // tiny crimson center jewel

  // Glossy Black Leather Visor Peak
  pOval(cx, 25, 17, 2.6, '#0d1012');
  px(cx - 15, 24, 30, 2, '#1c2124');
  px(cx - 10, 24, 12, 1, '#58646b'); // crisp specular glare on polished visor!
}
