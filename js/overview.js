// Panoramic Widescreen Top-Down / 3/4 Overhead Checkpoint Courtyard Diorama (Papers, Please style!)
// 480x180 logical (960x360 HiDPI) edge-to-edge courtyard: wide zig-zag queue, Booth #4, barrier, guards,
// DETAIN block, patrol jeep, warm barrel fire, waving flag, searchlight & falling snow.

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
    this.W = 480;
    this.H = 180;
    this.dpr = 2; // Crisp 960x360 panoramic edge-to-edge courtyard
    this.canvas.width = this.W * this.dpr;
    this.canvas.height = this.H * this.dpr;

    this.mood = 'normal'; // 'normal' | 'dawn' | 'tank' | 'crowd'
    this.posting = {
      eastLabel: 'VALGRAVIA',
      boothCode: '#4',
      flagPrimary: '#7a2323',
      flagAccent: '#d4aa57'
    };
    this.barrierAngle = 0;
    this.barrierTarget = 0;
    this.sirenTimer = 0;
    this.time = 0;

    // Wide 3-lane zig-zag queue filling the entire West side up to Booth #4 (x=269, y=76)
    this.queueSlots = [
      // Upper lane approaching Booth #4 (left -> right)
      { x: 238, y: 76 },
      { x: 214, y: 76 },
      { x: 190, y: 76 },
      { x: 166, y: 76 },
      { x: 142, y: 76 },
      { x: 118, y: 76 },
      { x: 94,  y: 76 },
      { x: 70,  y: 76 },
      { x: 46,  y: 76 },
      { x: 24,  y: 80 },
      // Switchback to middle lane (left -> right)
      { x: 24,  y: 100 },
      { x: 44,  y: 112 },
      { x: 68,  y: 112 },
      { x: 92,  y: 112 },
      { x: 116, y: 112 },
      { x: 140, y: 112 },
      { x: 164, y: 112 },
      { x: 188, y: 112 },
      { x: 212, y: 112 },
      { x: 234, y: 116 },
      // Switchback to bottom lane (right -> left)
      { x: 234, y: 136 },
      { x: 212, y: 148 },
      { x: 188, y: 148 },
      { x: 164, y: 148 },
      { x: 140, y: 148 },
      { x: 116, y: 148 },
      { x: 92,  y: 148 },
      { x: 68,  y: 148 },
      { x: 44,  y: 148 },
      { x: 20,  y: 148 }
    ];

    this.queue = this.queueSlots.map((slot) => this._makePerson(slot.x, slot.y));
    this.activePerson = null;
    this.departing = [];
    this.inspector = null;
    this.boothLit = false;
    this.onInspectorArrived = null;

    // 2 armed border guards stationed by the Valgravia gate
    this.guards = [
      { x: 308, y: 52, homeX: 308, homeY: 52, state: 'idle' },
      { x: 308, y: 104, homeX: 308, homeY: 104, state: 'idle' }
    ];

    // Winter snowflakes across full 480px width
    this.snow = Array.from({ length: 58 }, () => ({
      x: Math.random() * this.W,
      y: Math.random() * this.H,
      speed: 0.16 + Math.random() * 0.32,
      drift: (Math.random() - 0.5) * 0.22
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
      speed: 0.72
    };
  }

  setMood(mood) {
    this.mood = mood || 'normal';
  }

  setPosting(posting) {
    if (!posting) return;
    this.posting = {
      eastLabel: posting.eastLabel || 'VALGRAVIA',
      boothCode: posting.boothCode || '#4',
      flagPrimary: posting.flagPrimary || '#7a2323',
      flagAccent: posting.flagAccent || '#d4aa57'
    };
  }

  onCallNext(traveler) {
    if (!this.canvas) return;
    const front = this.queue.shift() || this._makePerson(238, 76);
    if (traveler?.trueFace) {
      front.coat = traveler.trueFace.coatColor || front.coat;
      front.skin = SKIN_PALETTE[(traveler.trueFace.skinIdx || 0) % SKIN_PALETTE.length];
      front.hat = traveler.trueFace.hat ? traveler.trueFace.hatColor : null;
    }
    front.targetX = 269;
    front.targetY = 76;
    front.speed = 0.8;
    this.activePerson = front;

    // Add a fresh person entering the bottom-left of the infinite queue
    this.queue.push(this._makePerson(-12, 148));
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
      setTimeout(() => { this.barrierTarget = 0; }, 3800);
      p.targetX = this.W + 22;
      p.targetY = 76;
      p.speed = 0.82;
      p.mode = 'approved';
      this.departing.push(p);
    } else if (decision === 'DENY') {
      p.waypoints = [{ x: 262, y: 94 }, { x: -20, y: 94 }];
      p.speed = 0.76;
      p.mode = 'denied';
      this.departing.push(p);
    } else if (decision === 'DETAIN') {
      this.sirenTimer = 210;
      // Detainee freezes at Booth #4 until the guards run up and grab them, then all 3 march in lockstep!
      p.waypoints = [{ x: 314, y: 76 }, { x: 366, y: 36 }];
      p.speed = 0.92;
      p.mode = 'detained';
      p.waitingForGuards = true;
      p.walking = false;
      this.departing.push(p);

      this.guards.forEach((g, idx) => {
        g.state = 'approach';
        g.escortTarget = p;
        g.escortOffsetX = idx === 0 ? -9 : 9;
        g.escortOffsetY = idx === 0 ? -2 : 2;
      });
    }
  }

  resetToIdle() {
    this.activePerson = null;
    this.barrierTarget = 0;
    this.sirenTimer = 0;
    this.inspector = null;
    this.boothLit = false;
  }

  /**
   * Animates Inspector Jan Novak walking in from the Valgravia side each morning,
   * passing the guards, stepping into the booth, and turning on the warm booth lamp!
   */
  playInspectorArrival(onArrived = null) {
    if (!this.canvas) {
      if (onArrived) onArrived();
      return;
    }
    this.boothLit = false;
    this.onInspectorArrived = onArrived;
    this.inspector = {
      x: this.W + 10,
      y: 76,
      coat: '#222e3e',
      skin: '#f0c7a2',
      hat: '#1a2330',
      phase: 0,
      speed: 1.05,
      walking: true,
      waypoints: [
        { x: 316, y: 76 },
        { x: 269, y: 76 },
        { x: 269, y: 56 }
      ]
    };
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
      const arrived = this._moveTowards(p, p.targetX, p.targetY, 0.56);
      p.walking = !arrived;
    });

    if (this.inspector) {
      const wp = this.inspector.waypoints[0];
      if (wp) {
        const hit = this._moveTowards(this.inspector, wp.x, wp.y, this.inspector.speed);
        this.inspector.walking = true;
        if (hit) this.inspector.waypoints.shift();
      }
      if (!this.inspector.waypoints.length) {
        this.inspector = null;
        this.boothLit = true;
        const cb = this.onInspectorArrived;
        this.onInspectorArrived = null;
        if (cb) cb();
      }
    }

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

    // Synchronized guard escort to DETAIN cell
    const approaching = this.guards.filter((g) => g.state === 'approach' && g.escortTarget);
    if (approaching.length > 0) {
      const prisoner = approaching[0].escortTarget;
      let allGrabbed = true;
      approaching.forEach((g) => {
        const tx = prisoner.x + g.escortOffsetX;
        const ty = prisoner.y + g.escortOffsetY;
        const reached = this._moveTowards(g, tx, ty, 1.45);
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
        const tx = prisoner.x + g.escortOffsetX;
        const ty = prisoner.y + g.escortOffsetY;
        this._moveTowards(g, tx, ty, Math.max(prisoner.speed + 0.15, 1.1));
        g.walking = prisoner.walking;
      } else if (g.state === 'return') {
        const back = this._moveTowards(g, g.homeX, g.homeY, 0.82);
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

  _drawPerson(ctx, p, isGuard = false, isInspector = false) {
    const x = p.x;
    const y = p.y;
    const bob = p.walking ? Math.sin(this.time * 4 + (p.phase || 0)) * 0.9 : 0;

    // Soft elliptical ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(x + 0.5, y + 6.2, 4.4, 2.0, 0, 0, Math.PI * 2);
    ctx.fill();

    // Striding legs
    ctx.fillStyle = '#151814';
    const step = p.walking ? Math.sin(this.time * 5 + (p.phase || 0)) * 1.4 : 0;
    ctx.fillRect(x - 2.1, y + 2.3, 1.8, 3.8 + step);
    ctx.fillRect(x + 0.5, y + 2.3, 1.8, 3.8 - step);

    // Shaped winter coat
    ctx.fillStyle = isGuard ? '#2d3b29' : (isInspector ? '#213042' : p.coat);
    ctx.beginPath();
    ctx.roundRect(x - 3.5, y - 3.2 + bob, 7.4, 6.5, 2);
    ctx.fill();

    if (isGuard) {
      ctx.fillStyle = '#8c2a24';
      ctx.fillRect(x - 3.1, y - 1 + bob, 2.2, 1.8);
      ctx.fillStyle = '#151715';
      ctx.fillRect(x + 3.7, y - 4.2 + bob, 1.1, 7.0);
    } else if (isInspector) {
      // Brass shoulder lapel + brown leather briefcase
      ctx.fillStyle = '#d4aa57';
      ctx.fillRect(x - 2.4, y - 2.4 + bob, 1.6, 1.2);
      ctx.fillRect(x + 1.0, y - 2.4 + bob, 1.6, 1.2);
      ctx.fillStyle = '#6e4523';
      ctx.fillRect(x - 6.0, y + 0.5 + bob, 3.2, 3.4);
      ctx.fillStyle = '#d4aa57';
      ctx.fillRect(x - 4.9, y + 0.2 + bob, 1.0, 0.8);
    }

    // Rounded human head
    ctx.fillStyle = isGuard ? '#e5b38c' : p.skin;
    ctx.beginPath();
    ctx.arc(x + 0.2, y - 5.2 + bob, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Hat / hair crown
    if (isGuard) {
      ctx.fillStyle = '#202b1d';
      ctx.beginPath();
      ctx.roundRect(x - 3.1, y - 8.5 + bob, 6.6, 2.3, 1);
      ctx.fill();
      ctx.fillStyle = '#e0b960';
      ctx.beginPath();
      ctx.arc(x + 0.2, y - 7.5 + bob, 0.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (isInspector) {
      ctx.fillStyle = '#182230';
      ctx.beginPath();
      ctx.roundRect(x - 3.4, y - 8.8 + bob, 7.2, 2.6, 1);
      ctx.fill();
      ctx.fillStyle = '#f2c95c';
      ctx.beginPath();
      ctx.arc(x + 0.2, y - 7.6 + bob, 1.0, 0, Math.PI * 2);
      ctx.fill();
      // Subtle floating nametag while Jan Novak walks into his booth
      ctx.fillStyle = 'rgba(15, 18, 14, 0.82)';
      ctx.fillRect(x - 16, y - 18.5 + bob, 33, 8);
      ctx.fillStyle = '#f2d380';
      ctx.font = 'bold 6px monospace';
      ctx.fillText('NOVAK', x - 11.5, y - 12.6 + bob);
    } else if (p.hat) {
      ctx.fillStyle = p.hat;
      ctx.beginPath();
      ctx.roundRect(x - 2.9, y - 8.3 + bob, 6.2, 2.3, 1.2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#261e19';
      ctx.beginPath();
      ctx.arc(x + 0.2, y - 6.1 + bob, 2.3, Math.PI, Math.PI * 2);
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

    // Upper concrete wall apron stretching edge-to-edge
    ctx.fillStyle = this.mood === 'dawn' ? '#29323e' : '#2a2f28';
    ctx.fillRect(0, 0, W, 34);
    ctx.fillStyle = '#141713';
    ctx.fillRect(0, 34, W, 2);

    // Main crossing road (West -> Booth #4 -> Barrier -> Valgravia East)
    ctx.fillStyle = '#282d26';
    ctx.fillRect(0, 62, W, 30);
    // Dashed golden center lane marks on Valgravia East Avenue
    ctx.fillStyle = 'rgba(212, 170, 87, 0.3)';
    for (let x = 310; x < W - 4; x += 16) {
      ctx.fillRect(x, 76, 8, 1.2);
    }

    // Zig-zag concrete queue pad (wide West side: x=8..252)
    ctx.fillStyle = '#242922';
    ctx.fillRect(8, 98, 244, 64);

    // Warm glowing coal-barrel brazier on West waiting plaza
    const flicker = 0.78 + Math.sin(this.time * 9) * 0.2;
    ctx.fillStyle = `rgba(235, 130, 50, ${0.14 * flicker})`;
    ctx.beginPath();
    ctx.arc(22, 48, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3b3530';
    ctx.fillRect(18, 45, 8, 8);
    ctx.fillStyle = '#e88b35';
    ctx.beginPath();
    ctx.arc(22, 46, 2.4 * flicker, 0, Math.PI * 2);
    ctx.fill();

    // Streetlight pool near center-west queue
    ctx.fillStyle = 'rgba(235, 215, 145, 0.08)';
    ctx.beginPath();
    ctx.arc(134, 48, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6f7768';
    ctx.fillRect(133, 34, 2, 14);
    ctx.fillStyle = '#f2df9b';
    ctx.fillRect(131, 47, 6, 2);

    // Horizontal steel crowd stanchions separating queue rows
    ctx.fillStyle = '#535b4e';
    ctx.fillRect(10, 60, 238, 2);   // top rail
    ctx.fillRect(36, 96, 212, 2);   // divider row 1 & row 2
    ctx.fillRect(10, 129, 210, 2);  // divider row 2 & row 3
    ctx.fillRect(10, 161, 238, 2);  // bottom rail
    ctx.fillStyle = '#757d6e';
    for (let x = 14; x <= 246; x += 28) {
      ctx.fillRect(x, 58, 2, 4);
      ctx.fillRect(x, 159, 2, 4);
    }

    // Painted asphalt zone labels
    ctx.fillStyle = 'rgba(225, 220, 200, 0.34)';
    ctx.font = 'bold 8px monospace';
    ctx.fillText('WEST QUEUE', 14, 174);
    ctx.fillText(`${this.posting.eastLabel} ▶`, 388, 174);

    // 2. Right-side Valgravia Security Courtyard Vehicle (Armored Patrol Jeep, or Battle Tank on crisis days!)
    if (this.mood === 'tank') {
      ctx.fillStyle = '#2d362a';
      ctx.fillRect(334, 124, 52, 20); // hull
      ctx.fillStyle = '#181c17';
      ctx.fillRect(330, 142, 60, 5);  // tracks
      ctx.fillStyle = '#3c4738';
      ctx.fillRect(348, 118, 20, 11); // turret
      ctx.fillRect(318, 122, 30, 3);  // cannon pointing west!
    } else {
      // Parked Ministry Patrol Truck in East security bay
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.fillRect(334, 142, 46, 5);
      ctx.fillStyle = '#2d392b';
      ctx.fillRect(334, 124, 44, 18); // body
      ctx.fillStyle = '#3d4c3a';
      ctx.fillRect(337, 126, 24, 14); // canvas roof
      ctx.fillStyle = '#20262b';
      ctx.fillRect(365, 127, 9, 12);  // windshield
      ctx.fillStyle = '#d4aa57';
      ctx.fillRect(378, 126, 2, 3);   // headlights
      ctx.fillRect(378, 137, 2, 3);
      ctx.fillStyle = '#141713';
      ctx.fillRect(340, 122, 7, 2);   // wheels
      ctx.fillRect(364, 122, 7, 2);
      ctx.fillRect(340, 142, 7, 2);
      ctx.fillRect(364, 142, 7, 2);
    }

    // 3. Vertical Border Wall dividing West (x<284) & Valgravia East (x>294)
    ctx.fillStyle = '#3d4339';
    ctx.fillRect(284, 0, 10, 60);
    ctx.fillRect(284, 94, 10, H - 94);
    ctx.fillStyle = '#5d6557';
    ctx.fillRect(286, 0, 2, 60);
    ctx.fillRect(286, 94, 2, H - 94);

    // Detention Cell Block (upper right)
    ctx.fillStyle = '#2e2926';
    ctx.fillRect(332, 8, 72, 26);
    ctx.fillStyle = '#4a403b';
    ctx.fillRect(332, 8, 72, 4);
    ctx.fillStyle = '#141211';
    ctx.fillRect(359, 22, 14, 12); // cell door
    ctx.fillStyle = '#b5a68c';
    ctx.font = 'bold 7.5px monospace';
    ctx.fillText('DETAIN', 348, 19);

    // Secondary East Ministry Guardhouse (far upper right)
    ctx.fillStyle = '#2c312a';
    ctx.fillRect(422, 8, 48, 24);
    ctx.fillStyle = '#434b40';
    ctx.fillRect(422, 8, 48, 4);
    ctx.fillStyle = '#c4a65e';
    ctx.fillRect(430, 18, 10, 4);
    ctx.fillRect(446, 18, 10, 4);

    // Active Posting Flag waving on East courtyard
    ctx.fillStyle = '#757d6e';
    ctx.fillRect(436, 106, 2, 28);
    const wave = Math.round(Math.sin(this.time * 2) * 1);
    ctx.fillStyle = this.posting.flagPrimary;
    ctx.fillRect(438, 107 + wave, 20, 12);
    ctx.fillStyle = this.posting.flagAccent;
    ctx.fillRect(446, 111 + wave, 4, 4);

    // Inspection Booth building (tucked against border wall — lamp turns ON when Jan Novak arrives!)
    ctx.fillStyle = '#363c31';
    ctx.fillRect(254, 34, 30, 26);
    ctx.fillStyle = this.boothLit ? '#4b5344' : '#32372e';
    ctx.fillRect(256, 36, 26, 16);
    ctx.fillStyle = this.boothLit ? '#d4aa57' : '#262b23'; // booth window light
    ctx.fillRect(261, 57, 16, 3);
    if (this.boothLit) {
      ctx.fillStyle = 'rgba(235, 195, 100, 0.18)';
      ctx.fillRect(256, 60, 26, 18); // warm light spilling on concrete
    }
    ctx.fillStyle = this.boothLit ? '#ebe4cc' : '#858a7b';
    ctx.font = 'bold 8px monospace';
    ctx.fillText(this.posting.boothCode, 263, 47);

    // Roof Siren Beacon (flashes red during detain!)
    const sirenFlash = this.sirenTimer > 0 && Math.floor(this.time * 6) % 2 === 0;
    ctx.fillStyle = sirenFlash ? '#ff3b30' : '#5e2320';
    ctx.fillRect(278, 37, 4, 4);
    if (sirenFlash) {
      ctx.fillStyle = 'rgba(255, 59, 48, 0.28)';
      ctx.beginPath();
      ctx.arc(280, 39, 30, 0, Math.PI * 2);
      ctx.fill();
    }

    // Extra crowd silhouettes on Crowd Surge days
    if (this.mood === 'crowd') {
      for (let i = 0; i < 16; i++) {
        const cx = 14 + i * 15;
        const cy = 166 + (i % 2) * 4 + Math.sin(this.time * 3 + i) * 1;
        ctx.fillStyle = '#151814';
        ctx.fillRect(cx, cy, 6, 7);
        ctx.fillRect(cx + 1, cy - 3, 4, 3);
      }
    }

    // 4. Draw all little pixel people sorted by Y for crisp depth
    const allPeople = [
      ...this.queue.map((p) => ({ p, guard: false, insp: false })),
      ...(this.activePerson ? [{ p: this.activePerson, guard: false, insp: false }] : []),
      ...(this.inspector ? [{ p: this.inspector, guard: false, insp: true }] : []),
      ...this.departing.map((p) => ({ p, guard: false, insp: false })),
      ...this.guards.map((g) => ({ p: g, guard: true, insp: false }))
    ].sort((a, b) => a.p.y - b.p.y);

    allPeople.forEach(({ p, guard, insp }) => this._drawPerson(ctx, p, guard, insp));

    // 5. Red-White Mechanical Barrier Gate across road (x=289, y=60..94)
    ctx.save();
    ctx.translate(289, 60);
    ctx.rotate(-this.barrierAngle * (Math.PI / 2.2));
    for (let seg = 0; seg < 6; seg++) {
      ctx.fillStyle = seg % 2 === 0 ? '#d9483b' : '#ebe6d8';
      ctx.fillRect(-1, seg * 5.6, 3, 5.6);
    }
    ctx.restore();
    ctx.fillStyle = '#d4aa57';
    ctx.fillRect(286, 57, 6, 5);

    // 6. Sweeping Guard Tower Searchlight cone across full panoramic courtyard
    const sweepX = 270 + Math.sin(this.time * 0.4) * 210;
    ctx.fillStyle = this.mood === 'dawn'
      ? 'rgba(155, 210, 240, 0.08)'
      : 'rgba(245, 230, 175, 0.07)';
    ctx.beginPath();
    ctx.moveTo(289, 4);
    ctx.lineTo(sweepX - 42, H);
    ctx.lineTo(sweepX + 42, H);
    ctx.closePath();
    ctx.fill();

    // 7. Falling Winter Snow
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
