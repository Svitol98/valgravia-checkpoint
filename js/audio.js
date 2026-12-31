// Production Audio Engine v2 — Analog & Physical Foley + Booth Ambience + Slavic Folk Theme (Web Audio API)
// Zero external audio files; works 100% offline on PC, macOS, Android, and iPhone.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.reverbSend = null;
    this.muted = false;
    this.volume = 0.85;
    this.reverbEnabled = true;

    this.ambienceOn = false;
    this.ambienceNodes = null;

    this.musicOn = false;
    this.musicTimer = null;
    this.musicStep = 0;

    this.activeVoice = null;
    this.suspended = false;

    this._bindIOSUnlock();
  }

  _bindIOSUnlock() {
    const unlock = () => {
      if (this.muted) return;
      const ctx = this._ensureCtx();
      if (ctx) {
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch {
          // ignore
        }
        if (!this.suspended) {
          if (this.ambienceOn && !this.ambienceNodes) this._startAmbienceNodes();
          if (this.musicOn && !this.musicTimer) this._startMusicLoop();
        }
      }
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('pointerdown', unlock);
    };
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
  }

  setMuted(m) {
    this.muted = !!m;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
    }
    if (this.muted) {
      this.stopVoice();
      this._stopAmbienceNodes();
      this._stopMusicLoop();
    } else if (!this.suspended) {
      if (this.ambienceOn) this._startAmbienceNodes();
      if (this.musicOn) this._startMusicLoop();
    }
  }

  setSuspended(paused) {
    this.suspended = !!paused;
    if (this.suspended) {
      this.stopVoice();
      this._stopAmbienceNodes();
      this._stopMusicLoop();
    } else if (!this.muted) {
      if (this.ambienceOn) this._startAmbienceNodes();
      if (this.musicOn) this._startMusicLoop();
    }
  }

  stopVoice() {
    if (!this.activeVoice || !this.ctx) {
      this.activeVoice = null;
      return;
    }
    const prev = this.activeVoice;
    this.activeVoice = null;
    const now = this.ctx.currentTime;
    try {
      prev.busOut.gain.cancelScheduledValues(now);
      prev.busOut.gain.setValueAtTime(Math.max(0.001, prev.busOut.gain.value || 0.22), now);
      prev.busOut.gain.exponentialRampToValueAtTime(0.0008, now + 0.035);
      setTimeout(() => {
        prev.sources.forEach((s) => {
          try { s.stop(); } catch { /* already stopped */ }
        });
        try { prev.busOut.disconnect(); } catch { /* ignore */ }
      }, 55);
    } catch {
      // ignore cleanup errors
    }
  }

  isMuted() {
    return this.muted;
  }

  setAmbience(on) {
    this.ambienceOn = !!on;
    if (this.ambienceOn && !this.muted && !this.suspended) {
      this._startAmbienceNodes();
    } else {
      this._stopAmbienceNodes();
    }
    return this.ambienceOn;
  }

  isAmbienceOn() {
    return this.ambienceOn;
  }

  setMusic(on) {
    this.musicOn = !!on;
    if (this.musicOn && !this.muted && !this.suspended) {
      this._startMusicLoop();
    } else {
      this._stopMusicLoop();
    }
    return this.musicOn;
  }

  isMusicOn() {
    return this.musicOn;
  }

  _ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 4;

      this.masterGain.connect(comp).connect(this.ctx.destination);

      // Procedural concrete-booth impulse response (0.62s)
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this._makeRoomIR(this.ctx, 0.62, 2.8);
      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = this.reverbEnabled ? 0.32 : 0;
      this.reverbSend.connect(this.reverbNode).connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _makeRoomIR(ctx, seconds, decay) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, decay);
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }
    return buf;
  }

  _noise(ctx, duration, pink = false) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    if (!pink) {
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    } else {
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.12) * 2.2;
      }
    }
    return buf;
  }

  _out(node, wet = 0.28) {
    node.connect(this.masterGain);
    if (wet > 0 && this.reverbSend) {
      const w = this.ctx.createGain();
      w.gain.value = wet;
      node.connect(w).connect(this.reverbSend);
    }
  }

  // 1. Tactile Bakelite mechanical button click
  buttonClick() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this._noise(ctx, 0.04);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2100, t);
    bp.Q.value = 2.0;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.26, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.036);
    src.connect(bp).connect(g);
    this._out(g, 0.12);
    src.start(t);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(290, t);
    osc.frequency.exponentialRampToValueAtTime(95, t + 0.045);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.15, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(og);
    this._out(og, 0.08);
    osc.start(t);
    osc.stop(t + 0.055);
  }

  // 2. Crisp realistic 1982 heavy paper slide & flick on wooden desk
  paperRustle() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const j = 0.94 + Math.random() * 0.12;

    // Micro-pick crisp paper edge snap (0 -> 0.055s)
    const snap = ctx.createBufferSource();
    snap.buffer = this._noise(ctx, 0.07);
    const snapHp = ctx.createBiquadFilter();
    snapHp.type = 'highpass';
    snapHp.frequency.value = 1800 * j;
    const snapBp = ctx.createBiquadFilter();
    snapBp.type = 'bandpass';
    snapBp.frequency.setValueAtTime(3400 * j, t);
    snapBp.frequency.linearRampToValueAtTime(2200 * j, t + 0.055);
    snapBp.Q.value = 1.1;
    const snapG = ctx.createGain();
    snapG.gain.setValueAtTime(0.001, t);
    snapG.gain.linearRampToValueAtTime(0.18, t + 0.012);
    snapG.gain.exponentialRampToValueAtTime(0.001, t + 0.062);
    snap.connect(snapHp).connect(snapBp).connect(snapG);
    this._out(snapG, 0.28);
    snap.start(t);

    // Main paper sheet glide across desk (0.025 -> 0.17s) — dry, bright, zero muddiness
    const glide = ctx.createBufferSource();
    glide.buffer = this._noise(ctx, 0.16);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1100;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2300 * j, t + 0.02);
    bp.frequency.exponentialRampToValueAtTime(4200 * j, t + 0.15);
    bp.Q.value = 0.85;
    const gg = ctx.createGain();
    gg.gain.setValueAtTime(0.001, t + 0.02);
    gg.gain.linearRampToValueAtTime(0.16, t + 0.058);
    gg.gain.exponentialRampToValueAtTime(0.001, t + 0.165);
    glide.connect(hp).connect(bp).connect(gg);
    this._out(gg, 0.26);
    glide.start(t + 0.02);
  }

  // 3. Heavy cast-iron self-inking stamp on wooden desk
  stamp(isApprove = true) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(isApprove ? 118 : 92, t);
    sub.frequency.exponentialRampToValueAtTime(30, t + 0.21);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.58, t);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    sub.connect(sg);
    this._out(sg, 0.42);
    sub.start(t);
    sub.stop(t + 0.27);

    const pad = ctx.createBufferSource();
    pad.buffer = this._noise(ctx, 0.13, true);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(isApprove ? 820 : 580, t);
    const pg = ctx.createGain();
    pg.gain.setValueAtTime(0.4, t);
    pg.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    pad.connect(lp).connect(pg);
    this._out(pg, 0.3);
    pad.start(t);

    const cl = ctx.createBufferSource();
    cl.buffer = this._noise(ctx, 0.05);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(isApprove ? 2750 : 1900, t + 0.13);
    bp.Q.value = 3.2;
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.24, t + 0.13);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    cl.connect(bp).connect(cg);
    this._out(cg, 0.25);
    cl.start(t + 0.13);
  }

  // 4. Authentic Old Electric Steel Rolling Shutter ("vecchia serranda elettrica")
  // Contactor click + 50Hz AC motor/gearbox drone + rhythmic galvanized slat clatter in steel tracks + limit-switch cutoff & heavy iron settle
  shutter() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const runDur = 1.08;

    // 1. Electrical contactor / wall-switch click at start (t = 0.00s)
    const swClick = ctx.createBufferSource();
    swClick.buffer = this._noise(ctx, 0.03);
    const swBp = ctx.createBiquadFilter();
    swBp.type = 'bandpass';
    swBp.frequency.value = 2700;
    swBp.Q.value = 2.2;
    const swG = ctx.createGain();
    swG.gain.setValueAtTime(0.24, t);
    swG.gain.exponentialRampToValueAtTime(0.001, t + 0.026);
    swClick.connect(swBp).connect(swG);
    this._out(swG, 0.2);
    swClick.start(t);

    // 2. Old European 50Hz AC tubular motor hum + mechanical gearbox whine (0.02 -> 1.12s)
    const motorOut = ctx.createGain();
    motorOut.gain.setValueAtTime(0.001, t + 0.015);
    motorOut.gain.linearRampToValueAtTime(0.16, t + 0.07);
    motorOut.gain.setValueAtTime(0.16, t + runDur - 0.04);
    motorOut.gain.exponentialRampToValueAtTime(0.001, t + runDur + 0.06);

    const motorLp = ctx.createBiquadFilter();
    motorLp.type = 'lowpass';
    motorLp.frequency.setValueAtTime(520, t + 0.02);
    motorLp.Q.value = 1.8;

    // Subtle mechanical saturation so the motor sounds gritty & aged
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = Math.tanh(x * 2.4);
    }
    shaper.curve = curve;

    // Drum rotation LFO (~3.3 Hz cyclic strain of an old winding drum)
    const drumLfo = ctx.createOscillator();
    drumLfo.type = 'sine';
    drumLfo.frequency.value = 3.3;
    const drumModG = ctx.createGain();
    drumModG.gain.value = 0.032;
    drumLfo.connect(drumModG).connect(motorOut.gain);
    drumLfo.start(t + 0.02);
    drumLfo.stop(t + runDur + 0.08);

    // AC 50Hz/100Hz/150Hz motor hum + 238Hz reduction gear whine
    [
      { f: 50,  type: 'triangle', vol: 0.42 },
      { f: 100, type: 'sawtooth', vol: 0.34 },
      { f: 150, type: 'sawtooth', vol: 0.22 },
      { f: 238, type: 'sawtooth', vol: 0.16 }
    ].forEach(({ f, type, vol }) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f * 0.92, t + 0.015);
      o.frequency.linearRampToValueAtTime(f, t + 0.08);
      o.frequency.setValueAtTime(f, t + runDur - 0.02);
      // Brief power-off coast-down
      o.frequency.exponentialRampToValueAtTime(f * 0.72, t + runDur + 0.06);
      const og = ctx.createGain();
      og.gain.value = vol;
      o.connect(og).connect(shaper);
      o.start(t + 0.015);
      o.stop(t + runDur + 0.08);
    });

    shaper.connect(motorLp).connect(motorOut);
    this._out(motorOut, 0.35);

    // 3. Procedural galvanized steel curtain rolling buffer (continuous track friction + rhythmic slat clatter)
    const sr = ctx.sampleRate;
    const bufLen = Math.floor(sr * (runDur + 0.04));
    const curtainBuf = ctx.createBuffer(1, bufLen, sr);
    const ch = curtainBuf.getChannelData(0);
    let lpState = 0;
    for (let i = 0; i < bufLen; i++) {
      const sec = i / sr;
      const white = Math.random() * 2 - 1;
      // Slight pink-ish warmth mixed with gritty white
      lpState = lpState * 0.78 + white * 0.22;
      // 19.5 Hz slat-by-slat rolling modulation + 3.3 Hz drum revolution swell
      const slatPhase = (sec * 19.5) % 1;
      const slatPulse = 0.42 + 0.58 * Math.exp(-slatPhase * 6.5);
      const drumSwell = 0.82 + 0.18 * Math.sin(sec * Math.PI * 2 * 3.3);
      // Startup ramp and sharp motor-stop decay
      const env = Math.min(1, sec / 0.06) * (sec > runDur - 0.05 ? Math.max(0, (runDur + 0.02 - sec) / 0.07) : 1);
      ch[i] = (white * 0.55 + lpState * 1.15) * slatPulse * drumSwell * env;
    }

    // Route steel curtain noise through 4 hollow sheet-metal resonant formants (NO square waves!)
    const formants = [
      { f0: 240,  f1: 215,  q: 3.4, vol: 0.30 }, // hollow overhead drum & metal box resonance
      { f0: 640,  f1: 560,  q: 3.8, vol: 0.28 }, // galvanized steel slats clattering
      { f0: 1480, f1: 1320, q: 3.0, vol: 0.24 }, // iron guide rail rattle
      { f0: 3150, f1: 2850, q: 2.6, vol: 0.15 }  // dry metallic scrape & grit
    ];
    formants.forEach(({ f0, f1, q, vol }) => {
      const src = ctx.createBufferSource();
      src.buffer = curtainBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(f0, t + 0.03);
      bp.frequency.linearRampToValueAtTime(f1, t + runDur);
      bp.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = vol;
      src.connect(bp).connect(g);
      this._out(g, 0.44);
      src.start(t + 0.03);
    });

    // 4. Irregular metallic track-knock micro-transients (pure filtered noise bursts for authentic rattling slats)
    const slatCount = 21;
    for (let i = 0; i < slatCount; i++) {
      const jitter = (Math.random() - 0.5) * 0.012;
      const st = t + 0.045 + (i / slatCount) * (runDur - 0.09) + jitter;
      const hit = ctx.createBufferSource();
      hit.buffer = this._noise(ctx, 0.028);
      const hBp = ctx.createBiquadFilter();
      hBp.type = 'bandpass';
      hBp.frequency.value = 1050 + (i % 4) * 340 + Math.random() * 260;
      hBp.Q.value = 4.6;
      const hG = ctx.createGain();
      const peak = 0.13 + (i % 3 === 0 ? 0.07 : 0) + Math.random() * 0.04;
      hG.gain.setValueAtTime(peak, st);
      hG.gain.exponentialRampToValueAtTime(0.001, st + 0.025);
      hit.connect(hBp).connect(hG);
      this._out(hG, 0.36);
      hit.start(st);
    }

    // 5. Subtle aged metallic track squeak (narrow resonant noise, modulated by drum turns)
    const sq = ctx.createBufferSource();
    sq.buffer = this._noise(ctx, runDur - 0.15);
    const sqBp = ctx.createBiquadFilter();
    sqBp.type = 'bandpass';
    sqBp.frequency.setValueAtTime(2220, t + 0.12);
    sqBp.frequency.linearRampToValueAtTime(2040, t + runDur - 0.05);
    sqBp.Q.value = 16;
    const sqG = ctx.createGain();
    sqG.gain.setValueAtTime(0.001, t + 0.12);
    sqG.gain.linearRampToValueAtTime(0.045, t + 0.24);
    sqG.gain.setValueAtTime(0.042, t + runDur - 0.14);
    sqG.gain.exponentialRampToValueAtTime(0.001, t + runDur - 0.03);
    sq.connect(sqBp).connect(sqG);
    this._out(sqG, 0.38);
    sq.start(t + 0.12);

    // 6. Limit-switch stop & heavy steel bottom-bar thud + settling slat rattle (t = 1.09s)
    const stopT = t + runDur + 0.01;
    const thud = ctx.createOscillator();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(98, stopT);
    thud.frequency.exponentialRampToValueAtTime(34, stopT + 0.17);
    const thudG = ctx.createGain();
    thudG.gain.setValueAtTime(0.42, stopT);
    thudG.gain.exponentialRampToValueAtTime(0.001, stopT + 0.20);
    thud.connect(thudG);
    this._out(thudG, 0.52);
    thud.start(stopT);
    thud.stop(stopT + 0.22);

    // Iron bar clunk + 2 small trailing settling rattles as curtain locks into sill
    [
      { dt: 0,     f: 780,  vol: 0.32, dur: 0.13 },
      { dt: 0.055, f: 1420, vol: 0.14, dur: 0.055 },
      { dt: 0.105, f: 1180, vol: 0.08, dur: 0.045 }
    ].forEach(({ dt, f, vol, dur }) => {
      const cl = ctx.createBufferSource();
      cl.buffer = this._noise(ctx, dur + 0.01);
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f;
      bp.Q.value = 3.2;
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(vol, stopT + dt);
      cg.gain.exponentialRampToValueAtTime(0.001, stopT + dt + dur);
      cl.connect(bp).connect(cg);
      this._out(cg, 0.45);
      cl.start(stopT + dt);
    });
  }

  // 5. Realistic 1982 outdoor megaphone / PA loudspeaker voice call ("A-VAN-TI!")
  megaphoneNext() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Build shared 1982 metal bullhorn processing bus:
    // highpass -> resonant horn peak -> waveshaper grit -> lowpass -> dry + outdoor courtyard slapback echo
    const hornIn = ctx.createGain();
    hornIn.gain.value = 1.0;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 420;
    hp.Q.value = 0.8;

    const peak = ctx.createBiquadFilter();
    peak.type = 'peaking';
    peak.frequency.value = 1350;
    peak.Q.value = 2.1;
    peak.gain.value = 8.5;

    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 255 - 1;
      curve[i] = Math.tanh(x * 3.4 + 0.12 * x * x);
    }
    shaper.curve = curve;
    shaper.oversample = '2x';

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2750;
    lp.Q.value = 0.9;

    const hornOut = ctx.createGain();
    hornOut.gain.value = 0.34;

    hornIn.connect(hp).connect(peak).connect(shaper).connect(lp).connect(hornOut);
    this._out(hornOut, 0.36);

    // Outdoor concrete courtyard slapback echo (two fading reflections)
    [
      { delay: 0.145, gain: 0.28, lpFreq: 1650 },
      { delay: 0.30,  gain: 0.13, lpFreq: 1200 }
    ].forEach(({ delay, gain, lpFreq }) => {
      const d = ctx.createDelay(0.5);
      d.delayTime.value = delay;
      const df = ctx.createBiquadFilter();
      df.type = 'lowpass';
      df.frequency.value = lpFreq;
      const dg = ctx.createGain();
      dg.gain.value = gain;
      hornOut.connect(d).connect(df).connect(dg);
      this._out(dg, 0.48);
    });

    // 1) Push-to-talk mechanical mic click (start) + PA speaker static floor + release click (end)
    [0, 0.62].forEach((offset, idx) => {
      const clk = ctx.createBufferSource();
      clk.buffer = this._noise(ctx, 0.025);
      const cf = ctx.createBiquadFilter();
      cf.type = 'bandpass';
      cf.frequency.value = idx === 0 ? 1850 : 1350;
      cf.Q.value = 2.0;
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(idx === 0 ? 0.55 : 0.35, t + offset);
      cg.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.022);
      clk.connect(cf).connect(cg).connect(hornIn);
      clk.start(t + offset);
    });

    const hiss = ctx.createBufferSource();
    hiss.buffer = this._noise(ctx, 0.64);
    const hf = ctx.createBiquadFilter();
    hf.type = 'bandpass';
    hf.frequency.value = 1550;
    hf.Q.value = 1.2;
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(0.001, t);
    hg.gain.linearRampToValueAtTime(0.085, t + 0.03);
    hg.gain.setValueAtTime(0.075, t + 0.58);
    hg.gain.exponentialRampToValueAtTime(0.001, t + 0.63);
    hiss.connect(hf).connect(hg).connect(hornIn);
    hiss.start(t);

    // 2) Formant-synthesized Eastern-Bloc fictional Valgravian loudspeaker calls
    // ("DAL-SHÓ!" / "KRASH-DÓ!" / "ZDA-SHÉV!" — deep Slavic back-vowels + harsh 'sh/kr/zd' consonants!)
    const valgravianCalls = [
      // "DAL-SHÓ!" (heavy 2-syllable Slavic-inspired border call)
      [
        { start: 0.055, dur: 0.145, f0Start: 112, f0Mid: 126, f0End: 118, f1: 540, f2: 1020, f3: 2380, amp: 0.78, cons: 0.30, consFreq: 1900, consDur: 0.024 },
        { start: 0.225, dur: 0.255, f0Start: 148, f0Mid: 156, f0End: 92,  f1: 430, f2: 860,  f3: 2300, amp: 0.96, cons: 0.44, consFreq: 2550, consDur: 0.052 }
      ],
      // "KRASH-DÓ!" (guttural consonant onset + sharp 'sh' + booming low 'o')
      [
        { start: 0.050, dur: 0.165, f0Start: 118, f0Mid: 134, f0End: 124, f1: 620, f2: 1120, f3: 2420, amp: 0.82, cons: 0.38, consFreq: 1550, consDur: 0.036 },
        { start: 0.240, dur: 0.240, f0Start: 144, f0Mid: 152, f0End: 94,  f1: 450, f2: 880,  f3: 2280, amp: 0.95, cons: 0.46, consFreq: 2650, consDur: 0.048 }
      ],
      // "ZDA-SHÉV!" (clipped authoritarian command bark)
      [
        { start: 0.055, dur: 0.130, f0Start: 122, f0Mid: 136, f0End: 128, f1: 580, f2: 1080, f3: 2400, amp: 0.76, cons: 0.34, consFreq: 2200, consDur: 0.032 },
        { start: 0.215, dur: 0.235, f0Start: 146, f0Mid: 150, f0End: 96,  f1: 490, f2: 1560, f3: 2520, amp: 0.94, cons: 0.48, consFreq: 2700, consDur: 0.055 }
      ]
    ];
    this._megaIdx = ((this._megaIdx || 0) + 1) % valgravianCalls.length;
    const syllables = valgravianCalls[this._megaIdx];

    syllables.forEach((syl) => {
      const st = t + syl.start;
      const en = st + syl.dur;

      // Harsh Slavic fricative/plosive onset ("sh" / "kr" / "zd")
      if (syl.cons > 0) {
        const cDur = syl.consDur || 0.036;
        const cb = ctx.createBufferSource();
        cb.buffer = this._noise(ctx, cDur + 0.01);
        const cbp = ctx.createBiquadFilter();
        cbp.type = 'bandpass';
        cbp.frequency.value = syl.consFreq || 2400;
        cbp.Q.value = 1.8;
        const cg = ctx.createGain();
        const cStart = Math.max(t, st - cDur * 0.7);
        cg.gain.setValueAtTime(0.001, cStart);
        cg.gain.linearRampToValueAtTime(syl.cons, cStart + cDur * 0.3);
        cg.gain.exponentialRampToValueAtTime(0.001, cStart + cDur);
        cb.connect(cbp).connect(cg).connect(hornIn);
        cb.start(cStart);
      }

      // Glottal vocal cord source (sawtooth + sub-harmonic chest body + subtle vocal roughness)
      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(syl.f0Start, st);
      if (syl.f0Mid) {
        osc1.frequency.linearRampToValueAtTime(syl.f0Mid, st + syl.dur * 0.42);
      }
      osc1.frequency.exponentialRampToValueAtTime(syl.f0End, en);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(syl.f0Start * 1.008, st);
      if (syl.f0Mid) {
        osc2.frequency.linearRampToValueAtTime(syl.f0Mid * 1.008, st + syl.dur * 0.42);
      }
      osc2.frequency.exponentialRampToValueAtTime(syl.f0End * 1.006, en);

      // Breath aspiration noise mixed into glottal source for human realism
      const asp = ctx.createBufferSource();
      asp.buffer = this._noise(ctx, syl.dur + 0.02);
      const aspG = ctx.createGain();
      aspG.gain.value = 0.22;

      const glottalBus = ctx.createGain();
      glottalBus.gain.setValueAtTime(0.001, st);
      glottalBus.gain.linearRampToValueAtTime(syl.amp, st + 0.022);
      glottalBus.gain.setValueAtTime(syl.amp * 0.88, en - 0.032);
      glottalBus.gain.exponentialRampToValueAtTime(0.001, en + 0.015);

      osc1.connect(glottalBus);
      osc2.connect(glottalBus);
      asp.connect(aspG).connect(glottalBus);

      // Parallel vocal tract formant filters (F1, F2, F3)
      [
        { f: syl.f1, q: 5.5, g: 1.0 },
        { f: syl.f2, q: 7.0, g: 0.72 },
        { f: syl.f3, q: 8.5, g: 0.38 }
      ].forEach(({ f, q, g }) => {
        const fm = ctx.createBiquadFilter();
        fm.type = 'bandpass';
        fm.frequency.setValueAtTime(f, st);
        fm.Q.value = q;
        const fg = ctx.createGain();
        fg.gain.value = g;
        glottalBus.connect(fm).connect(fg).connect(hornIn);
      });

      osc1.start(st);
      osc2.start(st);
      asp.start(st);
      osc1.stop(en + 0.02);
      osc2.stop(en + 0.02);
    });
  }

  // 6. Natural 1982 Eastern-Bloc muffled intercom & booth speech synthesis
  // Dynamically scales duration, word rhythm, vowel formants, and breath pauses to the exact message length!
  // Returns the spoken utterance duration in milliseconds.
  voiceBurst(basePitch = 140, count = 4, speaker = 'citizen', text = '') {
    // Estimate realistic speech duration even when muted so dialogue pacing stays consistent
    const rawStr = typeof text === 'string' ? text : '';
    const cleaned = rawStr.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim() || rawStr.trim();

    // Parse words, vowel groups, and punctuation into natural syllable units
    const vowelMap = {
      a: [565, 1140, 2420],
      o: [455, 920,  2320],
      u: [370, 820,  2260],
      e: [465, 1540, 2500],
      i: [335, 1890, 2650],
      y: [365, 1420, 2410]
    };
    const fallbackVowels = [
      [520, 1020, 2380],
      [430, 900,  2300],
      [465, 1520, 2500],
      [350, 1840, 2620]
    ];
    const normVowel = (grp) => {
      const ch = (grp || 'a')[0].toLowerCase()
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return vowelMap[ch] || vowelMap.a;
    };

    const rawUnits = [];
    if (cleaned.length > 0) {
      const tokens = cleaned.split(/\s+/).filter(Boolean);
      tokens.forEach((tok) => {
        const isEllipsis = /(\.\.\.|…)+["'»)]*$/.test(tok);
        const isQ = /\?+["'»)]*$/.test(tok);
        const isEx = !isQ && /!+["'»)]*$/.test(tok);
        const isDot = !isEllipsis && !isQ && !isEx && /\.+["'»)]*$/.test(tok);
        const isComma = !isEllipsis && !isQ && !isEx && !isDot && /[,;:—–•]+["'»)]*$/.test(tok);

        const bare = tok.replace(/[^a-zA-ZàèéìòóùáíúÀÈÉÌÒÓÙÁÍÚyY0-9]/g, '');
        if (!bare) {
          // Standalone bullet or dash adds a natural clause pause to the preceding syllable
          if (rawUnits.length > 0) {
            rawUnits[rawUnits.length - 1].pauseAfter = Math.max(rawUnits[rawUnits.length - 1].pauseAfter, 0.13);
            rawUnits[rawUnits.length - 1].clauseEnd = 'comma';
          }
          return;
        }

        let vGroups;
        if (/^\d+$/.test(bare)) {
          const n = Math.min(3, Math.max(1, bare.length <= 2 ? 2 : 3));
          vGroups = Array.from({ length: n }, (_, k) => ['o', 'a', 'e'][k % 3]);
        } else {
          const m = bare.match(/[aeiouyàèéìòóùáíú]+/gi);
          vGroups = m && m.length > 0 ? m.slice(0, 4) : ['e'];
        }

        const hasPunct = isEllipsis || isQ || isEx || isDot || isComma;
        const isClitic = bare.length <= 2 && vGroups.length === 1 && !hasPunct;
        const stressIdx = vGroups.length >= 2 ? vGroups.length - 2 : (isClitic ? -1 : 0);

        vGroups.forEach((vg, idx) => {
          const isWordEnd = idx === vGroups.length - 1;
          let pauseAfter = 0.014;
          let clauseEnd = null;
          if (isWordEnd) {
            if (isEllipsis) { pauseAfter = 0.21; clauseEnd = 'ellipsis'; }
            else if (isQ)   { pauseAfter = 0.19; clauseEnd = 'question'; }
            else if (isEx)  { pauseAfter = 0.18; clauseEnd = 'exclaim'; }
            else if (isDot) { pauseAfter = 0.18; clauseEnd = 'period'; }
            else if (isComma) { pauseAfter = 0.125; clauseEnd = 'comma'; }
            else if (isClitic) { pauseAfter = 0.016; }
            else { pauseAfter = 0.046; }
          }

          rawUnits.push({
            vFormant: normVowel(vg),
            stressed: idx === stressIdx,
            clitic: isClitic,
            wordStart: idx === 0,
            pauseAfter,
            clauseEnd
          });
        });
      });
    }

    if (rawUnits.length === 0) {
      const n = Math.max(2, Math.min(8, count));
      for (let i = 0; i < n; i++) {
        rawUnits.push({
          vFormant: fallbackVowels[i % fallbackVowels.length],
          stressed: i % 2 === 0,
          clitic: false,
          wordStart: i % 2 === 0,
          pauseAfter: i % 2 === 1 ? 0.045 : 0.015,
          clauseEnd: i === n - 1 ? 'period' : null
        });
      }
    } else if (rawUnits.length === 1) {
      // Give single-syllable interjections ("Sì!", "No!", "Eh?") a natural 2-part vocal glide
      const only = rawUnits[0];
      rawUnits.unshift({
        vFormant: only.vFormant,
        stressed: true,
        clitic: false,
        wordStart: true,
        pauseAfter: 0.01,
        clauseEnd: null
      });
    }

    // Cap very long paragraphs smoothly at 36 syllables while preserving clause endings & final inflection
    let units = rawUnits;
    const MAX_SYL = 36;
    if (rawUnits.length > MAX_SYL) {
      const sampled = [];
      for (let i = 0; i < MAX_SYL - 1; i++) {
        const srcIdx = Math.min(rawUnits.length - 2, Math.round((i * (rawUnits.length - 1)) / (MAX_SYL - 1)));
        const u = { ...rawUnits[srcIdx] };
        // Carry over any clause pause skipped between samples
        const nextSrcIdx = Math.min(rawUnits.length - 1, Math.round(((i + 1) * (rawUnits.length - 1)) / (MAX_SYL - 1)));
        for (let k = srcIdx; k < nextSrcIdx; k++) {
          if (rawUnits[k].clauseEnd) {
            u.clauseEnd = rawUnits[k].clauseEnd;
            u.pauseAfter = Math.max(u.pauseAfter, rawUnits[k].pauseAfter);
          }
        }
        sampled.push(u);
      }
      sampled.push({ ...rawUnits[rawUnits.length - 1] });
      units = sampled;
    }

    // Natural conversational tempo: short 1-2 word replies are deliberate; long multi-clause stories flow briskly
    const totalSyl = units.length;
    const pace = totalSyl <= 5 ? 1.02 : totalSyl <= 14 ? 0.91 : totalSyl <= 24 ? 0.83 : 0.77;

    // Group units into clauses so pitch resets naturally after each period / question / comma
    let clauseIdx = 0;
    const clauseCounts = [0];
    units.forEach((u) => {
      u.clauseIdx = clauseIdx;
      clauseCounts[clauseIdx] = (clauseCounts[clauseIdx] || 0) + 1;
      if (u.clauseEnd) {
        clauseIdx++;
        clauseCounts[clauseIdx] = 0;
      }
    });

    const isInspector = speaker === 'inspector';
    const isSupervisor = speaker === 'supervisor';
    const isFemale = !isInspector && !isSupervisor && basePitch >= 200;

    let f0Base;
    if (isInspector) {
      f0Base = 104 + Math.random() * 8;
    } else if (isSupervisor) {
      f0Base = 92 + Math.random() * 8;
    } else if (isFemale) {
      f0Base = 188 + ((basePitch - 200) / 120) * 42;
    } else {
      f0Base = 102 + ((Math.max(100, basePitch) - 100) / 100) * 34;
    }

    const formantScale = isFemale ? 1.18 : (isSupervisor ? 0.94 : 1.0);
    const syllables = [];
    let cursor = isInspector ? 0.012 : 0.024;
    const seenInClause = {};

    for (let i = 0; i < totalSyl; i++) {
      const u = units[i];
      const cIdx = u.clauseIdx;
      const posInClause = seenInClause[cIdx] || 0;
      seenInClause[cIdx] = posInClause + 1;
      const cLen = Math.max(1, clauseCounts[cIdx] || 1);
      const clauseProgress = posInClause / Math.max(1, cLen - 1);

      const baseDur = u.clitic ? 0.060 : (u.stressed ? 0.106 : 0.076);
      const dur = (baseDur + Math.random() * 0.018) * pace;
      const v1 = u.vFormant;
      const nextU = units[Math.min(totalSyl - 1, i + 1)];
      const v2 = nextU ? nextU.vFormant : v1;

      // Clause-level pitch declination + word stress + punctuation intonation
      let pStart = f0Base * (1.05 - clauseProgress * 0.13 + (Math.random() - 0.5) * 0.045);
      let pEnd = pStart * 0.95;
      if (u.stressed) {
        pStart *= 1.08;
        pEnd = pStart * 0.96;
      }
      if (u.clauseEnd === 'question') {
        pEnd = pStart * 1.24;
      } else if (u.clauseEnd === 'exclaim') {
        pStart *= 1.12;
        pEnd = pStart * 0.79;
      } else if (u.clauseEnd === 'comma') {
        pEnd = pStart * 1.05; // continuation rise at comma
      } else if (u.clauseEnd === 'period' || u.clauseEnd === 'ellipsis' || i === totalSyl - 1) {
        pEnd = pStart * 0.83;
      }

      syllables.push({
        start: cursor,
        dur,
        pStart,
        pEnd,
        f1Start: v1[0] * formantScale,
        f1End: (v1[0] * 0.72 + v2[0] * 0.28) * formantScale,
        f2Start: v1[1] * formantScale,
        f2End: (v1[1] * 0.72 + v2[1] * 0.28) * formantScale,
        f3: v1[2] * formantScale,
        amp: u.stressed ? 0.92 : (u.clitic ? 0.56 : 0.70),
        hasCons: u.wordStart ? (Math.random() < 0.82) : (Math.random() < 0.38),
        consFreq: [1550, 2100, 2650][Math.floor(Math.random() * 3)] * (isFemale ? 1.12 : 1.0)
      });

      const gap = (i === totalSyl - 1 ? 0.02 : u.pauseAfter) * pace;
      cursor += dur + gap + Math.random() * 0.008;
    }

    const totalDur = cursor + 0.06;
    const estMs = Math.round(totalDur * 1000);

    const ctx = this._ensureCtx();
    if (!ctx) return estMs;

    // Cleanly stop any prior voice line still speaking so two voices never overlap
    this.stopVoice();
    const t = ctx.currentTime;
    const trackedSources = [];

    // Shared acoustic channel per speaker
    const busIn = ctx.createGain();
    busIn.gain.value = 1.0;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = isInspector ? 130 : (isSupervisor ? 310 : 260);
    hp.Q.value = 0.7;

    const grillePeak = ctx.createBiquadFilter();
    grillePeak.type = 'peaking';
    grillePeak.frequency.value = isInspector ? 900 : (isFemale ? 1450 : 1180);
    grillePeak.Q.value = 1.6;
    grillePeak.gain.value = isInspector ? 2.0 : (isSupervisor ? 6.5 : 4.8);

    const shaper = ctx.createWaveShaper();
    const drive = isSupervisor ? 2.4 : (isInspector ? 1.35 : 1.75);
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 255 - 1;
      curve[i] = Math.tanh(x * drive);
    }
    shaper.curve = curve;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = isInspector ? 2250 : (isFemale ? 2750 : 2350);
    lp.Q.value = 0.85;

    const busOut = ctx.createGain();
    busOut.gain.value = isInspector ? 0.24 : (isSupervisor ? 0.28 : 0.25);

    busIn.connect(hp).connect(grillePeak).connect(shaper).connect(lp).connect(busOut);
    this._out(busOut, isInspector ? 0.14 : 0.24);

    // Subtle booth intercom air bed for external speakers (citizens & supervisor behind glass)
    if (!isInspector) {
      const air = ctx.createBufferSource();
      air.buffer = this._noise(ctx, totalDur);
      const abp = ctx.createBiquadFilter();
      abp.type = 'bandpass';
      abp.frequency.value = 1450;
      abp.Q.value = 1.4;
      const ag = ctx.createGain();
      ag.gain.setValueAtTime(0.001, t);
      ag.gain.linearRampToValueAtTime(isSupervisor ? 0.052 : 0.030, t + 0.02);
      ag.gain.setValueAtTime(isSupervisor ? 0.044 : 0.024, t + Math.max(0.03, totalDur - 0.04));
      ag.gain.exponentialRampToValueAtTime(0.001, t + totalDur);
      air.connect(abp).connect(ag).connect(busIn);
      air.start(t);
      trackedSources.push(air);
    }

    syllables.forEach((syl) => {
      const st = t + syl.start;
      const en = st + syl.dur;

      // Soft Slavic consonant onset ('sh'/'v'/'k'/'d')
      if (syl.hasCons) {
        const cDur = 0.022 + Math.random() * 0.012;
        const cb = ctx.createBufferSource();
        cb.buffer = this._noise(ctx, cDur + 0.008);
        const cbp = ctx.createBiquadFilter();
        cbp.type = 'bandpass';
        cbp.frequency.value = syl.consFreq;
        cbp.Q.value = 2.0;
        const cg = ctx.createGain();
        const cStart = Math.max(t, st - cDur * 0.65);
        cg.gain.setValueAtTime(0.001, cStart);
        cg.gain.linearRampToValueAtTime(isSupervisor ? 0.26 : 0.19, cStart + cDur * 0.35);
        cg.gain.exponentialRampToValueAtTime(0.001, cStart + cDur);
        cb.connect(cbp).connect(cg).connect(busIn);
        cb.start(cStart);
        trackedSources.push(cb);
      }

      // Dual detuned glottal oscillators + light breath aspiration
      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(syl.pStart, st);
      osc1.frequency.linearRampToValueAtTime(syl.pEnd, en);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(syl.pStart * 1.007, st);
      osc2.frequency.linearRampToValueAtTime(syl.pEnd * 1.006, en);

      const asp = ctx.createBufferSource();
      asp.buffer = this._noise(ctx, syl.dur + 0.015);
      const aspG = ctx.createGain();
      aspG.gain.value = isFemale ? 0.22 : 0.14;

      const glot = ctx.createGain();
      glot.gain.setValueAtTime(0.001, st);
      glot.gain.linearRampToValueAtTime(syl.amp, st + 0.016);
      glot.gain.setValueAtTime(syl.amp * 0.85, Math.max(st + 0.02, en - 0.022));
      glot.gain.exponentialRampToValueAtTime(0.001, en + 0.012);

      osc1.connect(glot);
      osc2.connect(glot);
      asp.connect(aspG).connect(glot);

      // 3 parallel gliding vocal tract formants (F1, F2, F3)
      const f1 = ctx.createBiquadFilter();
      f1.type = 'bandpass';
      f1.frequency.setValueAtTime(syl.f1Start, st);
      f1.frequency.linearRampToValueAtTime(syl.f1End, en);
      f1.Q.value = 5.2;
      const g1 = ctx.createGain();
      g1.gain.value = 1.0;

      const f2 = ctx.createBiquadFilter();
      f2.type = 'bandpass';
      f2.frequency.setValueAtTime(syl.f2Start, st);
      f2.frequency.linearRampToValueAtTime(syl.f2End, en);
      f2.Q.value = 6.8;
      const g2 = ctx.createGain();
      g2.gain.value = 0.68;

      const f3 = ctx.createBiquadFilter();
      f3.type = 'bandpass';
      f3.frequency.setValueAtTime(syl.f3, st);
      f3.Q.value = 8.5;
      const g3 = ctx.createGain();
      g3.gain.value = 0.3;

      glot.connect(f1).connect(g1).connect(busIn);
      glot.connect(f2).connect(g2).connect(busIn);
      glot.connect(f3).connect(g3).connect(busIn);

      osc1.start(st);
      osc2.start(st);
      asp.start(st);
      osc1.stop(en + 0.018);
      osc2.stop(en + 0.018);
      trackedSources.push(osc1, osc2, asp);
    });

    const voiceSession = { busOut, sources: trackedSources };
    this.activeVoice = voiceSession;
    setTimeout(() => {
      if (this.activeVoice === voiceSession) {
        this.activeVoice = null;
      }
    }, estMs + 80);

    return estMs;
  }

  // 7. Inspect select
  inspectSelect() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, t);
    osc.frequency.exponentialRampToValueAtTime(560, t + 0.075);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.11, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
    osc.connect(g);
    this._out(g, 0.18);
    osc.start(t);
    osc.stop(t + 0.09);
  }

  // 8. Inspect match
  inspectMatch() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    [493.88, 622.25, 739.99].forEach((freq, i) => {
      const st = t + i * 0.095;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, st);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.12, st + 0.018);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.44);
      osc.connect(g);
      this._out(g, 0.5);
      osc.start(st);
      osc.stop(st + 0.46);
    });
  }

  // 9. Inspect mismatch
  inspectMismatch() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    [174.61, 130.81].forEach((freq, i) => {
      const st = t + i * 0.22;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, st);
      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(freq * 1.006, st);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(480, st);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.21, st + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.30);

      osc.connect(lp);
      osc2.connect(lp);
      lp.connect(g);
      this._out(g, 0.42);
      osc.start(st);
      osc2.start(st);
      osc.stop(st + 0.32);
      osc2.stop(st + 0.32);
    });
  }

  // 10. Iconic 1982 Dot-Matrix Citation Printer (two buzzing printhead passes + carriage click + paper rip!)
  printerCitation() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Two crisp dot-matrix print lines (bzz-bzz-bzz-bzz + carriage return clack!)
    [0, 0.36].forEach((lineOffset) => {
      for (let i = 0; i < 8; i++) {
        const st = t + lineOffset + i * 0.032;
        const pin = ctx.createOscillator();
        pin.type = 'square';
        pin.frequency.setValueAtTime(1450 + (i % 3) * 310, st);
        const pBp = ctx.createBiquadFilter();
        pBp.type = 'bandpass';
        pBp.frequency.value = 2300;
        pBp.Q.value = 2.6;
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(0.14, st);
        pg.gain.exponentialRampToValueAtTime(0.001, st + 0.022);
        pin.connect(pBp).connect(pg);
        this._out(pg, 0.30);
        pin.start(st);
        pin.stop(st + 0.024);
      }
      // Mechanical carriage return / line-feed ratcheting click
      const retT = t + lineOffset + 0.27;
      const cl = ctx.createBufferSource();
      cl.buffer = this._noise(ctx, 0.04);
      const cBp = ctx.createBiquadFilter();
      cBp.type = 'bandpass';
      cBp.frequency.value = 1400;
      cBp.Q.value = 3.0;
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.24, retT);
      cg.gain.exponentialRampToValueAtTime(0.001, retT + 0.036);
      cl.connect(cBp).connect(cg);
      this._out(cg, 0.32);
      cl.start(retT);
    });

    // Stepper motor paper feed whir + perforated ticket tear!
    const feedT = t + 0.72;
    const motor = ctx.createOscillator();
    motor.type = 'sawtooth';
    motor.frequency.setValueAtTime(165, feedT);
    motor.frequency.linearRampToValueAtTime(210, feedT + 0.16);
    const mLp = ctx.createBiquadFilter();
    mLp.type = 'lowpass';
    mLp.frequency.value = 650;
    const mg = ctx.createGain();
    mg.gain.setValueAtTime(0.11, feedT);
    mg.gain.exponentialRampToValueAtTime(0.001, feedT + 0.19);
    motor.connect(mLp).connect(mg);
    this._out(mg, 0.26);
    motor.start(feedT);
    motor.stop(feedT + 0.21);

    const tearT = feedT + 0.14;
    const tear = ctx.createBufferSource();
    tear.buffer = this._noise(ctx, 0.14);
    const thp = ctx.createBiquadFilter();
    thp.type = 'highpass';
    thp.frequency.value = 1800;
    const tbp = ctx.createBiquadFilter();
    tbp.type = 'bandpass';
    tbp.frequency.setValueAtTime(2800, tearT);
    tbp.frequency.linearRampToValueAtTime(4400, tearT + 0.12);
    tbp.Q.value = 1.1;
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.001, tearT);
    tg.gain.linearRampToValueAtTime(0.22, tearT + 0.025);
    tg.gain.exponentialRampToValueAtTime(0.001, tearT + 0.135);
    tear.connect(thp).connect(tbp).connect(tg);
    this._out(tg, 0.28);
    tear.start(tearT);
  }

  // 11. Soviet / Russian P-166 Civil Defense Air-Raid Siren ("Внимание всем!" / "Attention to Everyone!")
  // Heavy slow-rising horn wail -> eerie metallic peak -> long haunting fall with outdoor courtyard echo!
  sirenDetain() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Prevent overlapping sirens if two alerts trigger back-to-back
    if (this._activeSirenStop) {
      try { this._activeSirenStop(); } catch {}
      this._activeSirenStop = null;
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, t);
    master.gain.linearRampToValueAtTime(0.24, t + 0.35);
    master.gain.setValueAtTime(0.25, t + 1.95);
    master.gain.exponentialRampToValueAtTime(0.001, t + 3.65);

    // Outdoor metal horn resonance (peaking nasal formant + warm lowpass + subtle drive)
    const hornPeak = ctx.createBiquadFilter();
    hornPeak.type = 'peaking';
    hornPeak.frequency.value = 920;
    hornPeak.Q.value = 2.6;
    hornPeak.gain.value = 6.5;

    const hornLp = ctx.createBiquadFilter();
    hornLp.type = 'lowpass';
    hornLp.frequency.setValueAtTime(750, t);
    hornLp.frequency.linearRampToValueAtTime(1650, t + 1.5);
    hornLp.frequency.linearRampToValueAtTime(820, t + 3.5);

    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = Math.tanh(x * 1.9);
    }
    shaper.curve = curve;

    // Subtle courtyard tower slapback echo (155ms + 320ms)
    const echo1 = ctx.createDelay(0.5);
    echo1.delayTime.value = 0.155;
    const echo1G = ctx.createGain();
    echo1G.gain.value = 0.28;

    const echo2 = ctx.createDelay(0.5);
    echo2.delayTime.value = 0.32;
    const echo2G = ctx.createGain();
    echo2G.gain.value = 0.14;

    const echoLp = ctx.createBiquadFilter();
    echoLp.type = 'lowpass';
    echoLp.frequency.value = 950;

    shaper.connect(hornPeak).connect(hornLp).connect(master);
    hornLp.connect(echo1).connect(echoLp).connect(echo1G).connect(master);
    hornLp.connect(echo2).connect(echoLp).connect(echo2G).connect(master);
    this._out(master, 0.9);

    // 3 detuned layers (fundamental sawtooth horn + slightly detuned 2nd harmonic + deep sub weight)
    const layers = [
      { type: 'sawtooth', mult: 1.0,    detune: 0,  gain: 0.58 },
      { type: 'triangle', mult: 1.005,  detune: 6,  gain: 0.34 },
      { type: 'sine',     mult: 2.003,  detune: -4, gain: 0.18 },
      { type: 'sine',     mult: 0.5,    detune: 0,  gain: 0.20 }
    ];

    const oscs = layers.map((l) => {
      const osc = ctx.createOscillator();
      osc.type = l.type;
      osc.detune.value = l.detune;
      // Classic P-166 slow dramatic rise (180Hz -> 635Hz), brief peak hold, long eerie descent (-> 195Hz)
      osc.frequency.setValueAtTime(180 * l.mult, t);
      osc.frequency.exponentialRampToValueAtTime(635 * l.mult, t + 1.48);
      osc.frequency.exponentialRampToValueAtTime(645 * l.mult, t + 1.82);
      osc.frequency.exponentialRampToValueAtTime(195 * l.mult, t + 3.58);

      const lg = ctx.createGain();
      lg.gain.value = l.gain;
      osc.connect(lg).connect(shaper);
      osc.start(t);
      osc.stop(t + 3.72);
      return osc;
    });

    this._activeSirenStop = () => {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0.0001, now, 0.04);
      oscs.forEach((o) => { try { o.stop(now + 0.15); } catch {} });
    };
  }

  // 12. Iconic Papers, Please-style bottom-to-top backscatter scanner sound
  // Mechanical relay ON -> rising pulsed electromagnetic stepper whir (bottom->top) -> camera snap & beep!
  scannerSweep(fast = false) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    const dur = fast ? 0.42 : 1.08;

    // 1. Heavy mechanical engagement switch click
    this.buttonClick();

    // 2. Pulsed rising electromagnetic scanner carrier (classic bottom-to-top zz-zz-zz-zz whir!)
    const carrier = ctx.createOscillator();
    carrier.type = 'sawtooth';
    carrier.frequency.setValueAtTime(108, t + 0.03);
    carrier.frequency.exponentialRampToValueAtTime(345, t + dur);

    const sub = ctx.createOscillator();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(54, t + 0.03);
    sub.frequency.exponentialRampToValueAtTime(172, t + dur);

    // Bandpass filter sweeping upward alongside the rising beam
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(320, t + 0.03);
    bp.frequency.exponentialRampToValueAtTime(1650, t + dur);
    bp.Q.value = 2.6;

    // 18Hz stepper-motor rhythmic pulsation
    const pulseLfo = ctx.createOscillator();
    pulseLfo.type = 'square';
    pulseLfo.frequency.setValueAtTime(16, t + 0.03);
    pulseLfo.frequency.linearRampToValueAtTime(22, t + dur);
    const pulseDepth = ctx.createGain();
    pulseDepth.gain.value = 0.09;

    const scanGain = ctx.createGain();
    scanGain.gain.setValueAtTime(0.001, t + 0.03);
    scanGain.gain.linearRampToValueAtTime(0.18, t + 0.1);
    scanGain.gain.setValueAtTime(0.18, t + dur - 0.06);
    scanGain.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.02);

    pulseLfo.connect(pulseDepth).connect(scanGain.gain);
    carrier.connect(bp);
    sub.connect(bp);
    bp.connect(scanGain);
    this._out(scanGain, 0.38);

    carrier.start(t + 0.03);
    sub.start(t + 0.03);
    pulseLfo.start(t + 0.03);
    carrier.stop(t + dur + 0.04);
    sub.stop(t + dur + 0.04);
    pulseLfo.stop(t + dur + 0.04);

    // 3. Faint high-voltage backscatter static hiss rising with the scan bar
    const hiss = ctx.createBufferSource();
    hiss.buffer = this._noise(ctx, dur, false);
    const hbp = ctx.createBiquadFilter();
    hbp.type = 'bandpass';
    hbp.frequency.setValueAtTime(1400, t + 0.03);
    hbp.frequency.exponentialRampToValueAtTime(4200, t + dur);
    hbp.Q.value = 3.0;
    const hg = ctx.createGain();
    hg.gain.setValueAtTime(0.045, t + 0.03);
    hg.gain.exponentialRampToValueAtTime(0.001, t + dur);
    hiss.connect(hbp).connect(hg);
    this._out(hg, 0.25);
    hiss.start(t + 0.03);

    // 4. Camera-flash SNAP + crisp completion confirmation beep at the top!
    const snapT = t + dur;
    const snap = ctx.createBufferSource();
    snap.buffer = this._noise(ctx, 0.045);
    const sbp = ctx.createBiquadFilter();
    sbp.type = 'highpass';
    sbp.frequency.value = 2400;
    const sng = ctx.createGain();
    sng.gain.setValueAtTime(0.32, snapT);
    sng.gain.exponentialRampToValueAtTime(0.001, snapT + 0.04);
    snap.connect(sbp).connect(sng);
    this._out(sng, 0.35);
    snap.start(snapT);

    const beep = ctx.createOscillator();
    beep.type = 'sine';
    beep.frequency.setValueAtTime(1320, snapT + 0.02);
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0.11, snapT + 0.02);
    bg.gain.exponentialRampToValueAtTime(0.001, snapT + 0.18);
    beep.connect(bg);
    this._out(bg, 0.45);
    beep.start(snapT + 0.02);
    beep.stop(snapT + 0.2);
  }

  // 12b. Authentic stepped photo/thermal printer feeding the Body Scan card UPWARD out of the desk slot!
  scanPrinter() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    // 5 stepped stepper-motor paper feed pulses (zzzt - zzzt - zzzt - zzzt - zzzt)
    const steps = 5;
    for (let i = 0; i < steps; i++) {
      const st = t + i * 0.20;
      const dur = 0.14;

      // Stepper motor roller hum (low-mid mechanical buzz)
      const motor = ctx.createOscillator();
      motor.type = 'sawtooth';
      motor.frequency.setValueAtTime(168 + (i % 2) * 8, st);
      motor.frequency.linearRampToValueAtTime(192 + (i % 2) * 8, st + dur);

      const mbp = ctx.createBiquadFilter();
      mbp.type = 'bandpass';
      mbp.frequency.value = 620;
      mbp.Q.value = 2.4;

      const mg = ctx.createGain();
      mg.gain.setValueAtTime(0.001, st);
      mg.gain.linearRampToValueAtTime(0.16, st + 0.015);
      mg.gain.setValueAtTime(0.15, st + dur - 0.02);
      mg.gain.exponentialRampToValueAtTime(0.001, st + dur);

      motor.connect(mbp).connect(mg);
      this._out(mg, 0.18);
      motor.start(st);
      motor.stop(st + dur + 0.01);

      // Paper friction sliding upward through metal print slot
      const paper = ctx.createBufferSource();
      paper.buffer = this._noise(ctx, dur, true);
      const pbp = ctx.createBiquadFilter();
      pbp.type = 'bandpass';
      pbp.frequency.value = 2100 + i * 90;
      pbp.Q.value = 1.6;
      const pg = ctx.createGain();
      pg.gain.setValueAtTime(0.001, st);
      pg.gain.linearRampToValueAtTime(0.14, st + 0.02);
      pg.gain.exponentialRampToValueAtTime(0.001, st + dur);
      paper.connect(pbp).connect(pg);
      this._out(pg, 0.14);
      paper.start(st);
    }

    // Final mechanical paper cutter / ejection SNICK at t + 1.04s!
    const cutT = t + 1.04;
    const cut = ctx.createBufferSource();
    cut.buffer = this._noise(ctx, 0.055);
    const cbp = ctx.createBiquadFilter();
    cbp.type = 'bandpass';
    cbp.frequency.value = 3100;
    cbp.Q.value = 3.0;
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.28, cutT);
    cg.gain.exponentialRampToValueAtTime(0.001, cutT + 0.05);
    cut.connect(cbp).connect(cg);
    this._out(cg, 0.25);
    cut.start(cutT);
  }

  // 13. Koroni brass coins clinking on counter
  coinChime() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    [0, 0.105].forEach((offset, idx) => {
      const st = t + offset;
      const base = idx === 0 ? 2080 : 2440;
      [1.0, 1.54, 2.38].forEach((mult, p) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(base * mult, st);
        const g = ctx.createGain();
        g.gain.setValueAtTime(p === 0 ? 0.11 : 0.045, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.34 - p * 0.05);
        osc.connect(g);
        this._out(g, 0.42);
        osc.start(st);
        osc.stop(st + 0.36);
      });
    });
  }

  // 14. Clear, crystalline brass border-station shift-end bell (double bright chime!)
  dayEndBell() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    [0, 0.46].forEach((offset, strike) => {
      const st = t + offset;
      // Bright clear E5 (659.25 Hz) -> C#5 (554.37 Hz) brass bell chime
      const fundamental = strike === 0 ? 659.25 : 554.37;
      // Crisp metal clapper attack transient
      const clapper = ctx.createBufferSource();
      clapper.buffer = this._noise(ctx, 0.018);
      const cBp = ctx.createBiquadFilter();
      cBp.type = 'bandpass';
      cBp.frequency.value = 4200;
      cBp.Q.value = 2.5;
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.22, st);
      cg.gain.exponentialRampToValueAtTime(0.001, st + 0.016);
      clapper.connect(cBp).connect(cg);
      this._out(cg, 0.45);
      clapper.start(st);

      // Authentic clear bronze bell partials (bright shimmer + clean ring)
      [1.0, 2.0, 2.756, 4.07, 5.404].forEach((mult, idx) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(fundamental * mult, st);
        const g = ctx.createGain();
        const amp = [0.22, 0.13, 0.075, 0.04, 0.02][idx];
        const dec = [1.85, 1.35, 0.85, 0.52, 0.30][idx];
        g.gain.setValueAtTime(0.001, st);
        g.gain.linearRampToValueAtTime(amp, st + 0.004);
        g.gain.exponentialRampToValueAtTime(0.001, st + dec);
        osc.connect(g);
        this._out(g, 0.82);
        osc.start(st);
        osc.stop(st + dec + 0.06);
      });
    });
  }

  // ==================== OPTIONAL BOOTH AMBIENCE ====================
  _startAmbienceNodes() {
    const ctx = this._ensureCtx();
    if (!ctx || this.ambienceNodes) return;

    const master = ctx.createGain();
    master.gain.value = 0.001;
    master.connect(this.masterGain);
    master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.5);

    const wind = ctx.createBufferSource();
    wind.buffer = this._noise(ctx, 4.0, true);
    wind.loop = true;
    const wlp = ctx.createBiquadFilter();
    wlp.type = 'lowpass';
    wlp.frequency.value = 300;
    wind.connect(wlp).connect(master);
    wind.start();

    const hum = ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 100;
    const hg = ctx.createGain();
    hg.gain.value = 0.05;
    hum.connect(hg).connect(master);
    hum.start();

    this.ambienceNodes = { wind, hum, gain: master };
  }

  _stopAmbienceNodes() {
    if (!this.ambienceNodes || !this.ctx) {
      this.ambienceNodes = null;
      return;
    }
    const old = this.ambienceNodes;
    this.ambienceNodes = null;
    try {
      old.gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.15);
      setTimeout(() => {
        try { old.wind.stop(); old.hum.stop(); } catch {}
      }, 450);
    } catch {}
  }

  // ==================== DICTATORIAL STATE MARCH SOUNDTRACK (INSPIRED BY PAPERS, PLEASE) ====================
  // Original ominous, stern totalitarian border march in deep C Minor / Phrygian:
  // Heavy low brass ostinato, iron military timpani & snare cadence, grim authoritarian horn theme, and dark organ drone.
  _startMusicLoop() {
    const ctx = this._ensureCtx();
    if (!ctx || this.musicTimer) return;

    const N = {
      G1: 49.00, Ab1: 51.91, Bb1: 58.27, B1: 61.74,
      C2: 65.41, Db2: 69.30, D2: 73.42, Eb2: 77.78, F2: 87.31, G2: 98.00, Ab2: 103.83, Bb2: 116.54, B2: 123.47,
      C3: 130.81, Db3: 138.59, D3: 146.83, Eb3: 155.56, F3: 174.61, G3: 196.00, Ab3: 207.65, Bb3: 233.08, B3: 246.94,
      C4: 261.63, Db4: 277.18, Eb4: 311.13
    };

    // 64 eighth-note steps (8 heavy 4/4 march bars) at ~92 BPM (step = 326ms)
    // Implaccable low-brass marching ostinato (tuba/contrabass trombones)
    const BASS_LINE = [
      // Bar 1–2: Iron Cm stomping motif
      N.C2, 0, N.G1, 0,   N.C2, 0, N.Ab1, N.G1,
      N.C2, 0, N.G1, 0,   N.Bb1, 0, N.G1, 0,
      // Bar 3–4: Grim Phrygian descent (Fm -> G7)
      N.F2, 0, N.C2, 0,   N.Ab1, 0, N.F2, 0,
      N.G1, 0, N.D2, 0,   N.G1, 0, N.B1, N.G1,
      // Bar 5–6: Oppressive climb (Cm -> Ab -> Fm -> G)
      N.C2, 0, N.G1, 0,   N.Eb2, 0, N.C2, 0,
      N.Ab1, 0, N.Eb2, 0, N.F2, 0, N.C2, 0,
      // Bar 7–8: Dread cadence (Db -> G -> Cm)
      N.Db2, 0, N.Ab1, 0, N.G1, 0, N.G1, N.B1,
      N.C2, 0, N.G1, 0,   N.C2, 0, 0, 0
    ];

    // Stern, menacing totalitarian horn & trombone melody (sustained dark intervals)
    const LEAD_LINE = [
      // Bar 1–2: Low ominous statement (enters with heavy gravity)
      N.C3, 0, 0, 0,      N.G3, 0, N.Ab3, 0,
      N.G3, 0, 0, N.F3,   N.Eb3, 0, N.D3, 0,
      // Bar 3–4: Cold bureaucratic warning
      N.F3, 0, 0, 0,      N.Ab3, 0, N.G3, 0,
      N.G3, 0, 0, N.F3,   N.D3, 0, N.B2, 0,
      // Bar 5–6: Authoritarian rising anthem
      N.C3, 0, N.Eb3, 0,  N.G3, 0, 0, N.G3,
      N.Ab3, 0, 0, N.G3,  N.F3, 0, N.Eb3, 0,
      // Bar 7–8: Unforgiving Phrygian climax & final iron slam
      N.Db3, 0, 0, N.F3,  N.G3, 0, N.B3, 0,
      N.C4, 0, 0, 0,      N.C3, 0, 0, 0
    ];

    // Dark subterranean organ/choir fifths per 8 steps (1 bar)
    const DRONE_CHORDS = [
      [N.C2, N.G2, N.C3],
      [N.C2, N.G2, N.Eb3],
      [N.F2, N.C3, N.Ab3],
      [N.G2, N.D3, N.B3],
      [N.C2, N.G2, N.Eb3],
      [N.Ab2, N.Eb3, N.Ab3],
      [N.Db2, N.Ab2, N.G2],
      [N.C2, N.G2, N.C3]
    ];

    const stepMs = 326;
    const playStep = () => {
      if (!this.musicOn || this.muted) return;
      const c = this._ensureCtx();
      if (!c) return;
      const now = c.currentTime + 0.02;

      const idx = this.musicStep % BASS_LINE.length;
      const barIdx = Math.floor(idx / 8) % DRONE_CHORDS.length;
      const stepInBar = idx % 8;

      // 1. Subterranean dark state drone on bar downbeat
      if (stepInBar === 0) {
        this._playRegimeDrone(c, DRONE_CHORDS[barIdx], now, 2.45);
      }

      // 2. Iron military marching drums (heavy timpani on 1 & 3, sharp military snare on 2 & 4 + roll on bar turnarounds)
      if (stepInBar === 0 || stepInBar === 4) {
        this._playMarchKick(c, now, stepInBar === 0 ? 1.0 : 0.78);
      }
      if (stepInBar === 2 || stepInBar === 6) {
        this._playMarchSnare(c, now, 0.72);
      }
      if (barIdx % 2 === 1 && stepInBar === 7) {
        // Tight military double-tap snare roll leading into the next bar!
        this._playMarchSnare(c, now, 0.45);
        this._playMarchSnare(c, now + 0.14, 0.62);
      }

      // 3. Heavy low brass ostinato (tuba + bass trombone)
      const bFreq = BASS_LINE[idx];
      if (bFreq > 0) {
        this._playHeavyBrass(c, bFreq, now, stepInBar === 6 || stepInBar === 7 ? 0.28 : 0.56);
      }

      // 4. Grim authoritarian horn lead melody
      const lFreq = LEAD_LINE[idx];
      if (lFreq > 0) {
        const nextEmpty = LEAD_LINE[(idx + 1) % LEAD_LINE.length] === 0;
        const nextTwoEmpty = nextEmpty && LEAD_LINE[(idx + 2) % LEAD_LINE.length] === 0;
        const dur = nextTwoEmpty ? 1.12 : nextEmpty ? 0.64 : 0.34;
        this._playRegimeLead(c, lFreq, now, dur);
      }

      this.musicStep = (this.musicStep + 1) % BASS_LINE.length;
    };

    playStep();
    this.musicTimer = setInterval(playStep, stepMs);
  }

  _stopMusicLoop() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  _playHeavyBrass(ctx, freq, t, dur) {
    // Low detuned sawtooth brass section filtered dark and weighty
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(160, t);
    lp.frequency.linearRampToValueAtTime(520, t + 0.045);
    lp.frequency.exponentialRampToValueAtTime(210, t + dur);
    lp.Q.value = 1.6;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.15, t + 0.03);
    g.gain.setValueAtTime(0.125, t + dur * 0.72);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);

    lp.connect(g);
    this._out(g, 0.35);

    [0.996, 1.004].forEach((det) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * det, t);
      osc.connect(lp);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    });
  }

  _playRegimeLead(ctx, freq, t, dur) {
    // Stern brass horn / muted trombone lead with authoritative swell
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(340, t);
    lp.frequency.linearRampToValueAtTime(1250, t + 0.07);
    lp.frequency.exponentialRampToValueAtTime(580, t + dur);
    lp.Q.value = 1.8;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.105, t + 0.055);
    g.gain.setValueAtTime(0.088, t + dur * 0.78);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);

    lp.connect(g);
    this._out(g, 0.55);

    [0.997, 1.003].forEach((det) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq * det, t);
      osc.connect(lp);
      osc.start(t);
      osc.stop(t + dur + 0.03);
    });
  }

  _playRegimeDrone(ctx, freqs, t, dur) {
    // Low oppressive organ/pad chord underlining dread & bureaucracy
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 390;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.036, t + 0.25);
    g.gain.setValueAtTime(0.03, t + dur - 0.35);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);

    lp.connect(g);
    this._out(g, 0.5);

    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      osc.connect(lp);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    });
  }

  _playMarchKick(ctx, t, vel = 1.0) {
    // Deep parade timpani / boot stomp
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(102, t);
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.19);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.24 * vel, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
    osc.connect(g);
    this._out(g, 0.32);
    osc.start(t);
    osc.stop(t + 0.28);
  }

  _playMarchSnare(ctx, t, vel = 0.7) {
    // Crisp dry military snare drum hit
    const src = ctx.createBufferSource();
    src.buffer = this._noise(ctx, 0.14);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1650;
    bp.Q.value = 1.1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.11 * vel, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    src.connect(bp).connect(g);
    this._out(g, 0.42);
    src.start(t);
  }

  // Urgent Civil Defense P-166 Double-Pulse Horn Alert (same sonic family as sirenDetain!)
  alertEvent() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    const hornPeak = ctx.createBiquadFilter();
    hornPeak.type = 'peaking';
    hornPeak.frequency.value = 920;
    hornPeak.Q.value = 2.5;
    hornPeak.gain.value = 6.0;

    const hornLp = ctx.createBiquadFilter();
    hornLp.type = 'lowpass';
    hornLp.frequency.value = 1550;

    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = Math.tanh(x * 1.85);
    }
    shaper.curve = curve;

    const outG = ctx.createGain();
    outG.gain.value = 0.24;

    const echo = ctx.createDelay(0.4);
    echo.delayTime.value = 0.16;
    const echoG = ctx.createGain();
    echoG.gain.value = 0.28;

    shaper.connect(hornPeak).connect(hornLp).connect(outG);
    hornLp.connect(echo).connect(echoG).connect(outG);
    this._out(outG, 0.82);

    // Two urgent rising civil-defense horn blasts (220Hz -> 540Hz)
    [0, 0.56].forEach((offset) => {
      const st = t + offset;
      [
        { type: 'sawtooth', mult: 1.0,   gain: 0.58 },
        { type: 'triangle', mult: 1.006, gain: 0.34 },
        { type: 'sine',     mult: 0.5,   gain: 0.22 }
      ].forEach((l) => {
        const osc = ctx.createOscillator();
        osc.type = l.type;
        osc.frequency.setValueAtTime(220 * l.mult, st);
        osc.frequency.exponentialRampToValueAtTime(540 * l.mult, st + 0.34);
        osc.frequency.exponentialRampToValueAtTime(420 * l.mult, st + 0.44);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, st);
        g.gain.linearRampToValueAtTime(l.gain, st + 0.045);
        g.gain.setValueAtTime(l.gain, st + 0.33);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.46);

        osc.connect(g).connect(shaper);
        osc.start(st);
        osc.stop(st + 0.48);
      });
    });
  }

  // Cinematic 4-layer Explosive Detonation (supersonic crack + sub shockwave + rolling thunder + debris!)
  blastThud() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime;

    // Warm saturation for huge punchy detonation
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      const x = (i * 2) / 256 - 1;
      curve[i] = Math.tanh(x * 3.2);
    }
    shaper.curve = curve;
    const master = ctx.createGain();
    master.gain.value = 0.85;
    shaper.connect(master);
    this._out(master, 0.92);

    // 1. Supersonic initial crack transient (0 -> 45ms)
    const crack = ctx.createBufferSource();
    crack.buffer = this._noise(ctx, 0.06);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.95, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.055);
    crack.connect(cg).connect(shaper);
    crack.start(t);

    // 2. Massive sub-bass shockwave punch (145Hz -> 24Hz)
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(145, t);
    sub.frequency.exponentialRampToValueAtTime(42, t + 0.16);
    sub.frequency.exponentialRampToValueAtTime(22, t + 0.95);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.85, t);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 1.05);
    sub.connect(sg).connect(shaper);
    sub.start(t);
    sub.stop(t + 1.1);

    // 3. Rolling thunderous blast roar with courtyard slapback echo (0.02 -> 1.75s)
    const roar = ctx.createBufferSource();
    roar.buffer = this._noise(ctx, 1.8, true);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1850, t);
    lp.frequency.exponentialRampToValueAtTime(420, t + 0.35);
    lp.frequency.exponentialRampToValueAtTime(110, t + 1.65);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(0.01, t);
    rg.gain.linearRampToValueAtTime(0.78, t + 0.025);
    rg.gain.exponentialRampToValueAtTime(0.001, t + 1.75);

    const echo = ctx.createDelay(0.45);
    echo.delayTime.value = 0.21;
    const eg = ctx.createGain();
    eg.gain.value = 0.34;

    roar.connect(lp).connect(rg).connect(shaper);
    rg.connect(echo).connect(eg).connect(master);
    roar.start(t);

    // 4. Falling glass & concrete debris crackles (0.18 -> 1.05s)
    for (let i = 0; i < 6; i++) {
      const dt = t + 0.18 + i * 0.12 + Math.random() * 0.08;
      const deb = ctx.createBufferSource();
      deb.buffer = this._noise(ctx, 0.045);
      const dbp = ctx.createBiquadFilter();
      dbp.type = 'bandpass';
      dbp.frequency.value = 2400 + Math.random() * 2200;
      dbp.Q.value = 2.8;
      const dg = ctx.createGain();
      dg.gain.setValueAtTime(0.14 * (1 - i * 0.12), dt);
      dg.gain.exponentialRampToValueAtTime(0.001, dt + 0.04);
      deb.connect(dbp).connect(dg);
      this._out(dg, 0.42);
      deb.start(dt);
    }
  }
}

export const audio = new SoundEngine();
