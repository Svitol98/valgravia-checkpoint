// Rectangular Top-Down / 3/4 Overhead Checkpoint Courtyard Diorama (Papers, Please left-column style!)
// 320x210 pixel-art courtyard with zig-zag border queue, Booth #4, barrier arm, guards, searchlight & snow.

const COAT_PALETTE = ['#3c4b59', '#5e3c3c', '#45543e', '#594e38', '#4b3f57', '#384a47', '#614836', '#333840'];
const SKIN_PALETTE = ['#f2c9a5', '#e5b38c', '#d49a6f', '#b87b52', '#e8c4b4'];
const HAT_PALETTE = [null, '#262924', '#4a382c', '#572a2a', '#2c3d4f'];

function randPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export class CheckpointOverview {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.W = 320;
    this.H = 210;
    this.dpr = 2; // Crisp 640x420 smooth illustrated courtyard rendering
    this.canvas.width = this.W * this.dpr;
    this.canvas.height = this.H * this.dpr;

    this.mood = 'normal'; // 'normal' | 'dawn' | 'tank' | 'crowd'
    this.barrierAngle = 0;
    this.barrierTarget = 0;
    this.sirenTimer = 0;
    this.time = 0;

    // Winding zig-zag queue path leading up to Booth #4 (x=172, y=82)
    // Top lane (left -> right towards booth), middle switchback (right -> left), bottom lane (left -> right)
    this.queueSlots = [
      // Upper lane approaching Booth #4
      { x: 142, y: 82 },
      { x: 122, y: 82 },
      { x: 102, y: 82 },
      { x: 82,  y: 82 },
      { x: 62,  y: 82 },
      { x: 42,  y: 82 },
      { x: 24,  y: 86 },
      // Turn down to middle lane
      { x: 24,  y: 108 },
      { x: 38,  y: 124 },
      { x: 58,  y: 124 },
      { x: 78,  y: 124 },
      { x: 98,  y: 124 },
      { x: 118, y: 124 },
      { x: 138, y: 128 },
      // Turn down to bottom lane
      { x: 138, y: 150 },
      { x: 122, y: 164 },
      { x: 102, y: 164 },
      { x: 82,  y: 164 },
      { x: 62,  y: 164 },
      { x: 42,  y: 164 },
      { x: 22,  y: 164 }
    ];

    this.queue = this.queueSlots.map((slot) => this._makePerson(slot.x, slot.y));
    this.activePerson = null;
    this.departing = [];

    // 2 armed border guards stationed by the wall/gate
    this.guards = [
      { x: 208, y: 56, homeX: 208, homeY: 56, state: 'idle' },
      { x: 208, y: 114, homeX: 208, homeY: 114, state: 'idle' }
    ];

    // Winter snowflakes
    this.snow = Array.from({ length: 42 }, () => ({
      x: Math.random() * this.W,
      y: Math.random() * this.H,
      speed: 0.18 + Math.random() * 0.34,
      drift: (Math.random() - 0.5) * 0.2
    }));

    this.running = true;
    this.paused = false;
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  setPaused(p) {
    this.paused = !!p;
  }

  _makePerson(x, y, faceOverride = null) {
    return {
      x,
      y,
      targetX: x,
      targetY: y,
      coat: faceOverride?.coatColor || randPick(COAT_PALETTE),
      skin: faceOverride ? SKIN_PALETTE[(faceOverride.skinIdx || 0) % SKIN_PALETTE.length] : randPick(SKIN_PALETTE),
      hat: faceOverride ? (faceOverride.hat ? faceOverride.hatColor : null) : randPick(HAT_PALETTE),
      phase: Math.random() * Math.PI * 2,
      speed: 0.68
    };
  }

  setMood(mood) {
    this.mood = mood || 'normal';
  }

  onCallNext(traveler) {
    if (!this.canvas) return;
    const front = this.queue.shift() || this._makePerson(142, 82);
    if (traveler?.trueFace) {
      front.coat = traveler.trueFace.coatColor || front.coat;
      front.skin = SKIN_PALETTE[(traveler.trueFace.skinIdx || 0) % SKIN_PALETTE.length];
      front.hat = traveler.trueFace.hat ? traveler.trueFace.hatColor : null;
    }
    front.targetX = 172;
    front.targetY = 82;
    front.speed = 0.76;
    this.activePerson = front;

    // Add a fresh person entering the bottom-left of the infinite queue
    this.queue.push(this._makePerson(-10, 164));
    this.queue.forEach((p, idx) => {
      const slot = this.queueSlots[Math.min(idx, this.queueSlots.length - 1)];
      p.targetX = slot.x;
      p.targetY = slot.y;
    });
  }

  onDecision(decision) {
    if (!this.canvas) return;
    const p = this.activePerson;
    this.activePerson = null;
    if (!p) return;

    if (decision === 'APPROVE') {
      this.barrierTarget = 1;
      setTimeout(() => { this.barrierTarget = 0; }, 3400);
      p.targetX = this.W + 20;
      p.targetY = 82;
      p.speed = 0.7;
      p.mode = 'approved';
      this.departing.push(p);
    } else if (decision === 'DENY') {
      p.waypoints = [{ x: 168, y: 102 }, { x: -18, y: 102 }];
      p.speed = 0.66;
      p.mode = 'denied';
      this.departing.push(p);
    } else if (decision === 'DETAIN') {
      this.sirenTimer = 210;
      // Detainee freezes at Booth #4 until the guards run up and grab them, then all 3 march in lockstep!
      p.waypoints = [{ x: 214, y: 82 }, { x: 256, y: 38 }];
      p.speed = 0.88;
      p.mode = 'detained';
      p.waitingForGuards = true;
      p.walking = false;
      this.departing.push(p);

      this.guards.forEach((g, idx) => {
        g.state = 'approach';
        g.escortTarget = p;
        g.escortOffsetX = idx === 0 ? -8 : 8;
        g.escortOffsetY = idx === 0 ? -2 : 2;
      });
    }
  }

  resetToIdle() {
    this.activePerson = null;
    this.barrierTarget = 0;
    this.sirenTimer = 0;
  }

  _moveTowards(obj, tx, ty, spd) {
    const dx = tx - obj.x;
    const dy = ty - obj.y;
    const dist = Math.hypot(dx, dy);
    if (dist <= spd) {
      obj.x = tx;
      obj.y = ty;
      return true;
    }
    obj.x += (dx / dist) * spd;
    obj.y += (dy / dist) * spd;
    return false;
  }

  _update() {
    this.time += 0.028;
    this.barrierAngle += (this.barrierTarget - this.barrierAngle) * 0.09;
    if (this.sirenTimer > 0) this.sirenTimer--;

    this.queue.forEach((p) => {
      const arrived = this._moveTowards(p, p.targetX, p.targetY, 0.52);
      p.walking = !arrived;
    });

    if (this.activePerson) {
      const arrived = this._moveTowards(
        this.activePerson,
        this.activePerson.targetX,
        this.activePerson.targetY,
        this.activePerson.speed
      );
      this.activePerson.walking = !arrived;
    }

    this.departing = this.departing.filter((p) => {
      if (p.waitingForGuards) {
        p.walking = false;
        return true;
      }
      if (p.waypoints && p.waypoints.length > 0) {
        const wp = p.waypoints[0];
        const hit = this._moveTowards(p, wp.x, wp.y, p.speed);
        p.walking = true;
        if (hit) p.waypoints.shift();
        if (p.waypoints.length === 0) {
          p.arrivedDetain = true;
          return false;
        }
        return true;
      }
      const done = this._moveTowards(p, p.targetX, p.targetY, p.speed);
      p.walking = !done;
      return !done;
    });

    // Check if guards approaching a detainee have arrived to start synchronized escort march
    const approaching = this.guards.filter((g) => g.state === 'approach' && g.escortTarget);
    if (approaching.length > 0) {
      const prisoner = approaching[0].escortTarget;
      let allGrabbed = true;
      approaching.forEach((g) => {
        const tx = prisoner.x + g.escortOffsetX;
        const ty = prisoner.y + g.escortOffsetY;
        const reached = this._moveTowards(g, tx, ty, 1.35);
        g.walking = !reached;
        if (!reached) allGrabbed = false;
      });
      if (allGrabbed) {
        prisoner.waitingForGuards = false;
        approaching.forEach((g) => { g.state = 'march'; });
      }
    }

    this.guards.forEach((g) => {
      if (g.state === 'march') {
        const prisoner = g.escortTarget;
        if (!prisoner || prisoner.arrivedDetain) {
          g.escortTarget = null;
          g.state = 'return';
          return;
        }
        // Stay locked tightly beside the detainee all the way to the DETAIN block!
        const tx = prisoner.x + g.escortOffsetX;
        const ty = prisoner.y + g.escortOffsetY;
        this._moveTowards(g, tx, ty, Math.max(prisoner.speed + 0.15, 1.05));
        g.walking = prisoner.walking;
      } else if (g.state === 'return') {
        const back = this._moveTowards(g, g.homeX, g.homeY, 0.78);
        g.walking = !back;
        if (back) g.state = 'idle';
      } else if (g.state !== 'approach') {
        g.walking = false;
      }
    });

    this.snow.forEach((s) => {
      s.y += s.speed;
      s.x += s.drift;
      if (s.y > this.H) { s.y = 0; s.x = Math.random() * this.W; }
      if (s.x < 0) s.x = this.W;
      if (s.x > this.W) s.x = 0;
    });
  }

  _drawPerson(ctx, p, isGuard = false) {
    const x = p.x;
    const y = p.y;
    const bob = p.walking ? Math.sin(this.time * 4 + (p.phase || 0)) * 0.9 : 0;

    // Soft elliptical ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(x + 0.5, y + 6.5, 4.5, 2.1, 0, 0, Math.PI * 2);
    ctx.fill();

    // Striding legs
    ctx.fillStyle = '#151814';
    const step = p.walking ? Math.sin(this.time * 5 + (p.phase || 0)) * 1.4 : 0;
    ctx.fillRect(x - 2.2, y + 2.5, 1.9, 4 + step);
    ctx.fillRect(x + 0.6, y + 2.5, 1.9, 4 - step);

    // Shaped winter coat
    ctx.fillStyle = isGuard ? '#2d3b29' : p.coat;
    ctx.beginPath();
    ctx.roundRect(x - 3.6, y - 3.2 + bob, 7.6, 6.8, 2);
    ctx.fill();

    if (isGuard) {
      ctx.fillStyle = '#8c2a24';
      ctx.fillRect(x - 3.2, y - 1 + bob, 2.2, 1.8);
      ctx.fillStyle = '#151715';
      ctx.fillRect(x + 3.8, y - 4.2 + bob, 1.1, 7.2);
    }

    // Rounded human head
    ctx.fillStyle = isGuard ? '#e5b38c' : p.skin;
    ctx.beginPath();
    ctx.arc(x + 0.2, y - 5.4 + bob, 2.6, 0, Math.PI * 2);
    ctx.fill();

    // Hat / hair crown
    if (isGuard) {
      ctx.fillStyle = '#202b1d';
      ctx.beginPath();
      ctx.roundRect(x - 3.2, y - 8.8 + bob, 6.8, 2.4, 1);
      ctx.fill();
      ctx.fillStyle = '#e0b960';
      ctx.beginPath();
      ctx.arc(x + 0.2, y - 7.8 + bob, 0.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.hat) {
      ctx.fillStyle = p.hat;
      ctx.beginPath();
      ctx.roundRect(x - 3.0, y - 8.6 + bob, 6.4, 2.4, 1.2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#261e19';
      ctx.beginPath();
      ctx.arc(x + 0.2, y - 6.3 + bob, 2.4, Math.PI, Math.PI * 2);
      ctx.fill();
    }
  }

  _render() {
    const ctx = this.ctx;
    const W = this.W;
    const H = this.H;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.imageSmoothingEnabled = true;

    // 1. Courtyard concrete/asphalt backdrop tinted by story mood
    if (this.mood === 'dawn') ctx.fillStyle = '#1d242d';
    else if (this.mood === 'tank') ctx.fillStyle = '#26211d';
    else ctx.fillStyle = '#1f231e';
    ctx.fillRect(0, 0, W, H);

    // Upper concrete wall apron
    ctx.fillStyle = this.mood === 'dawn' ? '#29323e' : '#2a2f28';
    ctx.fillRect(0, 0, W, 38);
    ctx.fillStyle = '#141713';
    ctx.fillRect(0, 38, W, 2);

    // Main crossing road (West -> Booth #4 -> Barrier -> Valgravia East)
    ctx.fillStyle = '#282d26';
    ctx.fillRect(0, 68, W, 32);
    // Dashed center lane marks on East Valgravia road
    ctx.fillStyle = 'rgba(212, 170, 87, 0.28)';
    for (let x = 212; x < W; x += 16) {
      ctx.fillRect(x, 83, 8, 1);
    }

    // Zig-zag concrete queue pad & metal railings (West side)
    ctx.fillStyle = '#242922';
    ctx.fillRect(8, 108, 152, 74);

    // Horizontal steel crowd stanchions separating queue rows
    ctx.fillStyle = '#535b4e';
    ctx.fillRect(10, 66, 144, 2);   // top rail
    ctx.fillRect(36, 104, 120, 2);  // divider between row 1 & row 2
    ctx.fillRect(10, 142, 118, 2);  // divider between row 2 & row 3
    ctx.fillRect(10, 180, 146, 2);  // bottom rail
    ctx.fillStyle = '#757d6e';
    for (let x = 14; x <= 150; x += 28) {
      ctx.fillRect(x, 64, 2, 4);
      ctx.fillRect(x, 178, 2, 4);
    }

    // Painted asphalt zone labels
    ctx.fillStyle = 'rgba(225, 220, 200, 0.32)';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('WEST QUEUE', 12, 198);
    ctx.fillText('VALGRAVIA ▶', 248, 198);

    // 2. Story mood prop: Tank Standoff (Checkpoint Charlie / crisis days)
    if (this.mood === 'tank') {
      ctx.fillStyle = '#2d362a';
      ctx.fillRect(216, 148, 46, 18); // hull
      ctx.fillStyle = '#181c17';
      ctx.fillRect(213, 164, 52, 5);  // tracks
      ctx.fillStyle = '#3c4738';
      ctx.fillRect(228, 142, 18, 10); // turret
      ctx.fillRect(202, 146, 26, 3);  // cannon pointing west!
    }

    // 3. Vertical Border Wall dividing West (x<186) & Valgravia East (x>196)
    ctx.fillStyle = '#3d4339';
    ctx.fillRect(186, 0, 10, 66);
    ctx.fillRect(186, 102, 10, H - 102);
    ctx.fillStyle = '#5d6557';
    ctx.fillRect(188, 0, 2, 66);
    ctx.fillRect(188, 102, 2, H - 102);

    // Detention Cell Block (upper right)
    ctx.fillStyle = '#2e2926';
    ctx.fillRect(228, 10, 62, 26);
    ctx.fillStyle = '#4a403b';
    ctx.fillRect(228, 10, 62, 4);
    ctx.fillStyle = '#141211';
    ctx.fillRect(250, 24, 14, 12); // cell door
    ctx.fillStyle = '#b5a68c';
    ctx.font = 'bold 7px monospace';
    ctx.fillText('DETAIN', 240, 21);

    // Valgravia Flag waving on East side
    ctx.fillStyle = '#757d6e';
    ctx.fillRect(298, 108, 2, 26);
    const wave = Math.round(Math.sin(this.time * 2) * 1);
    ctx.fillStyle = '#7a2323';
    ctx.fillRect(300, 109 + wave, 16, 10);
    ctx.fillStyle = '#d4aa57';
    ctx.fillRect(306, 112 + wave, 4, 4);

    // Inspection Booth #4 building (tucked against border wall)
    ctx.fillStyle = '#363c31';
    ctx.fillRect(156, 40, 30, 26);
    ctx.fillStyle = '#4b5344';
    ctx.fillRect(158, 42, 26, 16);
    ctx.fillStyle = '#d4aa57'; // warm booth window
    ctx.fillRect(163, 63, 16, 3);
    ctx.fillStyle = 'rgba(235, 195, 100, 0.16)';
    ctx.fillRect(158, 66, 26, 18); // light spilling on concrete
    ctx.fillStyle = '#ebe4cc';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('#4', 166, 53);

    // Roof Siren Beacon (flashes red during detain!)
    const sirenFlash = this.sirenTimer > 0 && Math.floor(this.time * 6) % 2 === 0;
    ctx.fillStyle = sirenFlash ? '#ff3b30' : '#5e2320';
    ctx.fillRect(180, 43, 4, 4);
    if (sirenFlash) {
      ctx.fillStyle = 'rgba(255, 59, 48, 0.28)';
      ctx.beginPath();
      ctx.arc(182, 45, 28, 0, Math.PI * 2);
      ctx.fill();
    }

    // Extra crowd silhouettes on Crowd Surge days (Day 20, 40, 46-50)
    if (this.mood === 'crowd') {
      for (let i = 0; i < 12; i++) {
        const cx = 14 + i * 13;
        const cy = 192 + (i % 2) * 4 + Math.sin(this.time * 3 + i) * 1;
        ctx.fillStyle = '#151814';
        ctx.fillRect(cx, cy, 6, 7);
        ctx.fillRect(cx + 1, cy - 3, 4, 3);
      }
    }

    // 4. Draw all little pixel people sorted by Y for crisp depth
    const allPeople = [
      ...this.queue.map((p) => ({ p, guard: false })),
      ...(this.activePerson ? [{ p: this.activePerson, guard: false }] : []),
      ...this.departing.map((p) => ({ p, guard: false })),
      ...this.guards.map((g) => ({ p: g, guard: true }))
    ].sort((a, b) => a.p.y - b.p.y);

    allPeople.forEach(({ p, guard }) => this._drawPerson(ctx, p, guard));

    // 5. Red-White Mechanical Barrier Gate across road (x=191, y=66..102)
    ctx.save();
    ctx.translate(191, 66);
    ctx.rotate(-this.barrierAngle * (Math.PI / 2.2));
    for (let seg = 0; seg < 6; seg++) {
      ctx.fillStyle = seg % 2 === 0 ? '#d9483b' : '#ebe6d8';
      ctx.fillRect(-1, seg * 6, 3, 6);
    }
    ctx.restore();
    ctx.fillStyle = '#d4aa57';
    ctx.fillRect(188, 63, 6, 5);

    // 6. Sweeping Guard Tower Searchlight cone
    const sweepX = 180 + Math.sin(this.time * 0.42) * 135;
    ctx.fillStyle = this.mood === 'dawn'
      ? 'rgba(155, 210, 240, 0.08)'
      : 'rgba(245, 230, 175, 0.07)';
    ctx.beginPath();
    ctx.moveTo(191, 6);
    ctx.lineTo(sweepX - 36, H);
    ctx.lineTo(sweepX + 36, H);
    ctx.closePath();
    ctx.fill();

    // 7. Falling Winter Snow (soft snowflakes)
    ctx.fillStyle = 'rgba(235, 240, 232, 0.48)';
    this.snow.forEach((s) => {
      ctx.beginPath();
      ctx.arc(s.x, s.y, 0.85, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  _loop() {
    if (!this.running) return;
    if (!this.paused) {
      this._update();
      this._render();
    }
    requestAnimationFrame(this._loop);
  }
}
