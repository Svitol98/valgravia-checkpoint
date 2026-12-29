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
      id: 'valgravia_east',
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
    this.heldPrisoner = null;
    this.departing = [];
    this.inspector = null;
    this.boothLit = false;
    this.onInspectorArrived = null;

    // 2 armed border guards stationed by the Valgravia gate
    this.guards = [
      { x: 308, y: 52, homeX: 308, homeY: 52, state: 'idle', down: false },
      { x: 308, y: 104, homeX: 308, homeY: 104, state: 'idle', down: false }
    ];
    this.explosions = [];
    this.eventScene = null;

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
      id: posting.id || 'valgravia_east',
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
      this._startDetainRestraint(p, false);
    }
  }

  /**
   * Phase 1 of an arrest: siren flashes, guards rush to Booth #4 and pin/restrain the citizen
   * right outside the booth while the verbal exchange with the Inspector plays out!
   */
  onDetainRestrain() {
    if (!this.canvas) return;
    const p = this.activePerson;
    this.activePerson = null;
    if (!p) return;
    this._startDetainRestraint(p, true);
  }

  _startDetainRestraint(p, holdUntilDialogueEnds = true) {
    this.sirenTimer = 380;
    this.barrierTarget = 1; // Open gate so both security guards rush cleanly to Booth #4!
    p.waypoints = [{ x: 314, y: 76 }, { x: 366, y: 36 }];
    p.speed = 0.84;
    p.mode = 'detained';
    p.waitingForGuards = true;
    p.heldAtBooth = !!holdUntilDialogueEnds;
    p.walking = false;
    this.heldPrisoner = holdUntilDialogueEnds ? p : null;
    this.departing.push(p);

    this.guards.forEach((g, idx) => {
      if (g.down) return;
      g.state = 'approach';
      g.escortTarget = p;
      g.flankSide = idx === 0 ? -1 : 1; // -1 = left shoulder, +1 = right shoulder
      g.escortOffsetX = idx === 0 ? -8.5 : 8.5;
      g.escortOffsetY = 1.5;
    });
  }

  /**
   * Phase 2 of an arrest: called right as the final arrest dialogue finishes ("Take them away!"),
   * so the guards march the restrained prisoner from Booth #4 into the DETAIN cell!
   */
  releaseDetainedToCell() {
    if (!this.canvas) return;
    const p = this.heldPrisoner;
    this.heldPrisoner = null;
    if (!p) return;
    p.heldAtBooth = false;

    const holdingGuards = this.guards.filter((g) => g.state === 'hold' && g.escortTarget === p);
    if (holdingGuards.length > 0) {
      p.waitingForGuards = false;
      holdingGuards.forEach((g) => { g.state = 'march'; });
    }
  }

  triggerExplosion(x = 278, y = 76) {
    this.sirenTimer = 420;
    this.explosions.push({ x, y, life: 0, maxLife: 160 });
  }

  setGuardDown(index = 0, down = true) {
    const g = this.guards[index % this.guards.length];
    if (!g) return;
    g.down = !!down;
    if (g.down) {
      g.state = 'down';
      g.escortTarget = null;
      g.walking = false;
      this.sirenTimer = Math.max(this.sirenTimer, 360);
    } else {
      g.state = 'return';
    }
  }

  getActiveGuardCount() {
    return this.guards.filter((g) => !g.down).length;
  }

  triggerEventVisual(type, phase = 'start') {
    if (!this.canvas) return;
    if (phase === 'clear') {
      this.eventScene = null;
      return;
    }

    if (type === 'car_ram') {
      if (phase === 'start') {
        this.sirenTimer = 420;
        this.eventScene = { type: 'car_ram', phase: 'charging', x: -48, y: 76, vx: 3.1, timer: 0, spikes: false };
      } else if (phase === 'spikes') {
        if (!this.eventScene || this.eventScene.type !== 'car_ram') {
          this.eventScene = { type: 'car_ram', phase: 'stopped', x: 244, y: 76, vx: 0, timer: 0, spikes: true };
        } else {
          this.eventScene.phase = 'stopped';
          this.eventScene.spikes = true;
          this.eventScene.timer = 0;
        }
      } else if (phase === 'crash') {
        if (!this.eventScene || this.eventScene.type !== 'car_ram') {
          this.eventScene = { type: 'car_ram', phase: 'crash', x: 256, y: 76, vx: 4.2, timer: 0, spikes: false };
        } else {
          this.eventScene.phase = 'crash';
          this.eventScene.vx = 4.5;
          this.eventScene.timer = 0;
        }
      }
      return;
    }

    if (type === 'terror_attack' || type === 'attack') {
      if (phase === 'start') {
        this.sirenTimer = 420;
        this.eventScene = { type: 'bomber', phase: 'run', x: 170, y: 78, targetX: 274, targetY: 74, timer: 0 };
      } else if (phase === 'explode') {
        const bx = this.eventScene?.x || 276;
        const by = this.eventScene?.y || 76;
        this.triggerExplosion(bx, by);
        this.eventScene = null;
      }
      return;
    }

    if (type === 'guard_ambush') {
      if (phase === 'start') {
        this.sirenTimer = 420;
        this.setGuardDown(1, true);
        this.eventScene = { type: 'ambush_shots', timer: 0, maxTimer: 95 };
      } else if (phase === 'medic') {
        this.sirenTimer = 240;
        this.eventScene = { type: 'ambulance', phase: 'arrive', x: 495, y: 108, stopX: 332, targetGuardIdx: 1, timer: 0 };
      }
      return;
    }

    if (type === 'citizen_revolt' || type === 'riot') {
      if (phase === 'start') {
        this.sirenTimer = 360;
        const rioters = Array.from({ length: 7 }, (_, i) => ({
          x: 218 + (i % 3) * 18 + Math.random() * 6,
          y: 65 + (i * 5.2),
          baseX: 256 + (i % 2) * 14,
          coat: randPick(COAT_PALETTE),
          skin: randPick(SKIN_PALETTE),
          hasTorch: i % 2 === 0,
          phase: i * 1.1
        }));
        this.eventScene = { type: 'revolt', phase: 'active', rioters, timer: 0 };
      } else {
        if (this.eventScene?.type === 'revolt') {
          this.eventScene.phase = 'disperse';
          this.eventScene.timer = 0;
        }
      }
      return;
    }

    if (type === 'jumper') {
      if (phase === 'start') {
        this.sirenTimer = 340;
        this.eventScene = { type: 'jumper', phase: 'climb', x: 245, y: 42, timer: 0 };
      } else {
        this.eventScene = null;
      }
      return;
    }

    if (type === 'smuggler_balloon') {
      this.eventScene = { type: 'balloon', x: -30, y: 46, timer: 0 };
      return;
    }

    if (type === 'poison_gas') {
      if (phase === 'start') {
        this.sirenTimer = 340;
        const puffs = Array.from({ length: 18 }, (_, i) => ({
          x: 190 + Math.random() * 95,
          y: 44 + Math.random() * 64,
          r: 10 + Math.random() * 14,
          vx: 0.25 + Math.random() * 0.35,
          phase: i * 0.7
        }));
        this.eventScene = { type: 'gas', puffs, timer: 0, clearing: false };
      } else if (this.eventScene?.type === 'gas') {
        this.eventScene.clearing = true;
        this.eventScene.timer = 0;
      }
      return;
    }

    if (type === 'sniper_scare') {
      if (phase === 'start') {
        this.sirenTimer = 360;
        this.eventScene = { type: 'sniper', timer: 0, shotFlash: 0 };
      } else if (phase === 'shot') {
        if (this.eventScene?.type === 'sniper') {
          this.eventScene.shotFlash = 26;
          this.eventScene.timer = 0;
        }
      } else {
        this.eventScene = null;
      }
      return;
    }

    if (type === 'diplomatic_convoy') {
      this.barrierTarget = 1;
      setTimeout(() => { this.barrierTarget = 0; }, 4400);
      this.eventScene = {
        type: 'convoy',
        cars: [-30, -78, -126].map((x) => ({ x, y: 76 })),
        timer: 0
      };
      return;
    }

    if (type === 'medical_emergency') {
      this.barrierTarget = 1;
      setTimeout(() => { this.barrierTarget = 0; }, 4600);
      this.eventScene = { type: 'ambulance', phase: 'arrive', x: 495, y: 76, stopX: 222, targetGuardIdx: -1, timer: 0 };
      return;
    }

    if (type === 'stray_dog') {
      this.eventScene = { type: 'dog', x: 196, y: 84, vx: 0.9, timer: 0 };
      return;
    }

    if (type === 'lantern_flyers') {
      const flyers = Array.from({ length: 28 }, () => ({
        x: 120 + Math.random() * 240,
        y: -10 - Math.random() * 60,
        vx: (Math.random() - 0.35) * 0.8,
        vy: 0.45 + Math.random() * 0.55,
        rot: Math.random() * Math.PI * 2,
        gold: Math.random() < 0.35
      }));
      this.eventScene = { type: 'flyers', flyers, timer: 0 };
      return;
    }

    if (type === 'tunnel_collapse') {
      this.triggerExplosion(248, 108);
      this.eventScene = { type: 'crack', x: 254, y: 108, timer: 0 };
      return;
    }
  }

  resetToIdle() {
    this.activePerson = null;
    this.heldPrisoner = null;
    this.barrierTarget = 0;
    this.sirenTimer = 0;
    this.inspector = null;
    this.boothLit = false;
    this.explosions = [];
    this.eventScene = null;
    this.guards.forEach((g) => {
      g.down = false;
      g.state = 'idle';
      g.escortTarget = null;
      g.x = g.homeX;
      g.y = g.homeY;
    });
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
      speed: 1.18,
      walking: true,
      openedGate: false,
      closedGate: false,
      waypoints: [
        { x: 312, y: 76 },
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
      // Open the sliding steel gate as Jan Novak approaches from the East, wait for it to retract, then close behind him!
      if (!this.inspector.openedGate && this.inspector.x < 340) {
        this.inspector.openedGate = true;
        this.barrierTarget = 1;
      }
      const waitingForGate = this.inspector.x <= 313 && this.inspector.x > 292 && this.barrierAngle < 0.78;
      if (waitingForGate) {
        this.inspector.walking = false;
      } else {
        const wp = this.inspector.waypoints[0];
        if (wp) {
          const hit = this._moveTowards(this.inspector, wp.x, wp.y, this.inspector.speed);
          this.inspector.walking = true;
          if (hit) this.inspector.waypoints.shift();
        }
      }
      if (!this.inspector.closedGate && this.inspector.x < 276) {
        this.inspector.closedGate = true;
        this.barrierTarget = 0;
      }
      if (!this.inspector.waypoints.length) {
        this.inspector = null;
        this.boothLit = true;
        this.barrierTarget = 0;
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
        if (prisoner.heldAtBooth) {
          // Hold prisoner right in front of Booth #4 until the arrest conversation finishes!
          approaching.forEach((g) => {
            g.state = 'hold';
            g.walking = false;
          });
        } else {
          prisoner.waitingForGuards = false;
          approaching.forEach((g) => { g.state = 'march'; });
        }
      }
    }

    this.guards.forEach((g) => {
      if (g.down || g.state === 'down') {
        g.walking = false;
        return;
      }
      if (g.state === 'hold') {
        const prisoner = g.escortTarget;
        if (!prisoner || prisoner.arrivedDetain) {
          g.escortTarget = null;
          g.state = 'return';
          return;
        }
        g.x = prisoner.x + g.escortOffsetX;
        g.y = prisoner.y + g.escortOffsetY;
        g.walking = false;
      } else if (g.state === 'march') {
        const prisoner = g.escortTarget;
        if (!prisoner || prisoner.arrivedDetain) {
          g.escortTarget = null;
          g.state = 'return';
          this.barrierTarget = 0;
          return;
        }
        // Close checkpoint barrier behind the escort once past the gate
        if (prisoner.x > 304 && !prisoner.closedGateBehind) {
          prisoner.closedGateBehind = true;
          this.barrierTarget = 0;
        }
        // Keep the 2 security guards flanking SIDE-BY-SIDE (perpendicular to prisoner's walk vector!)
        const wp = prisoner.waypoints && prisoner.waypoints[0];
        let ux = 1;
        let uy = 0;
        if (wp) {
          const dx = wp.x - prisoner.x;
          const dy = wp.y - prisoner.y;
          const len = Math.hypot(dx, dy);
          if (len > 0.5) {
            ux = dx / len;
            uy = dy / len;
          }
        }
        const side = g.flankSide || -1;
        const flankDist = 8.2;
        const tx = prisoner.x + (-uy * flankDist * side) - ux * 0.8;
        const ty = prisoner.y + (ux * flankDist * side) - uy * 0.8;
        this._moveTowards(g, tx, ty, Math.max(prisoner.speed + 0.45, 1.35));
        g.walking = prisoner.walking;
      } else if (g.state === 'return') {
        const back = this._moveTowards(g, g.homeX, g.homeY, 0.82);
        g.walking = !back;
        if (back) g.state = 'idle';
      } else if (g.state !== 'approach') {
        g.walking = false;
      }
    });

    this.explosions = this.explosions.filter((ex) => {
      ex.life += 1;
      return ex.life < ex.maxLife;
    });

    this._updateEventScene();

    const biome = this.posting?.id || 'valgravia_east';
    this.snow.forEach((s) => {
      if (biome === 'tarkistan_fort') {
        s.x += s.speed * 2.1 + 0.45;
        s.y += s.drift * 0.5 + 0.08;
      } else if (biome === 'ostrava_drava') {
        s.y += s.speed * 1.9;
        s.x += s.drift - 0.55;
      } else if (biome === 'brevia_bridge') {
        s.y += s.speed * 2.4;
        s.x += -0.18;
      } else if (biome === 'solennya_peace') {
        s.y += s.speed * 0.65;
        s.x += Math.sin(this.time + s.y * 0.04) * 0.25;
      } else {
        s.y += s.speed;
        s.x += s.drift;
      }
      if (s.y > this.H) { s.y = 0; s.x = Math.random() * this.W; }
      if (s.y < 0) s.y = this.H;
      if (s.x < 0) s.x = this.W;
      if (s.x > this.W) s.x = 0;
    });
  }

  _updateEventScene() {
    const sc = this.eventScene;
    if (!sc) return;
    sc.timer = (sc.timer || 0) + 1;

    if (sc.type === 'car_ram') {
      if (sc.phase === 'charging') {
        if (sc.x < 238) {
          sc.x += sc.vx;
        } else {
          // Revving threateningly right at the steel gate!
          sc.x = 238 + Math.sin(sc.timer * 0.9) * 2.5;
        }
      } else if (sc.phase === 'stopped') {
        if (sc.x < 246 && sc.timer < 18) sc.x += 0.9;
        if (sc.timer > 180) {
          sc.x -= 1.8;
          if (sc.x < -60) this.eventScene = null;
        }
      } else if (sc.phase === 'crash') {
        if (sc.x < 284) {
          sc.x += sc.vx;
          if (sc.x >= 284) {
            this.triggerExplosion(288, 76);
          }
        }
        if (sc.timer > 220) this.eventScene = null;
      }
    } else if (sc.type === 'bomber') {
      if (sc.x < sc.targetX) {
        sc.x += 1.25;
      } else {
        sc.x = sc.targetX + Math.sin(sc.timer * 0.6) * 1.5;
      }
    } else if (sc.type === 'ambush_shots') {
      if (sc.timer > sc.maxTimer) this.eventScene = null;
    } else if (sc.type === 'ambulance') {
      if (sc.phase === 'arrive') {
        if (sc.x > sc.stopX) {
          sc.x -= 2.3;
        } else {
          sc.phase = 'treat';
          sc.timer = 0;
        }
      } else if (sc.phase === 'treat') {
        if (sc.timer === 75 && sc.targetGuardIdx >= 0) {
          this.setGuardDown(sc.targetGuardIdx, false);
        }
        if (sc.timer > 110) {
          sc.phase = 'leave';
        }
      } else if (sc.phase === 'leave') {
        sc.x += 2.4;
        if (sc.x > this.W + 60) this.eventScene = null;
      }
    } else if (sc.type === 'revolt') {
      sc.rioters.forEach((r) => {
        if (sc.phase === 'active') {
          r.x += (r.baseX - r.x) * 0.05 + Math.sin(this.time * 6 + r.phase) * 0.55;
        } else {
          r.x -= 1.6;
        }
      });
      if (sc.phase === 'disperse' && sc.timer > 110) this.eventScene = null;
    } else if (sc.type === 'jumper') {
      sc.x += 1.45;
      if (sc.x > 276 && sc.x < 300) sc.y = 38;
      else if (sc.x >= 300) sc.y = Math.min(54, sc.y + 0.8);
      if (sc.x > this.W + 20) this.eventScene = null;
    } else if (sc.type === 'balloon') {
      sc.x += 0.52;
      sc.y = 42 + Math.sin(this.time * 1.3) * 6;
      if (sc.x > this.W + 40) this.eventScene = null;
    } else if (sc.type === 'gas') {
      sc.puffs.forEach((p) => {
        p.x += p.vx;
        if (p.x > 330 && !sc.clearing) p.x = 185;
      });
      if (sc.clearing && sc.timer > 120) this.eventScene = null;
    } else if (sc.type === 'sniper') {
      if (sc.shotFlash > 0) {
        sc.shotFlash--;
        if (sc.shotFlash === 0) this.eventScene = null;
      }
    } else if (sc.type === 'convoy') {
      sc.cars.forEach((c) => { c.x += 2.3; });
      if (sc.cars[sc.cars.length - 1].x > this.W + 50) this.eventScene = null;
    } else if (sc.type === 'dog') {
      sc.x += sc.vx;
      sc.y = 84 + Math.sin(sc.timer * 0.25) * 4;
      if (sc.x > 266 || sc.x < 176) sc.vx *= -1;
      if (sc.timer > 420) this.eventScene = null;
    } else if (sc.type === 'flyers') {
      sc.flyers.forEach((f) => {
        f.x += f.vx + Math.sin(sc.timer * 0.08 + f.rot) * 0.4;
        f.y += f.vy;
        f.rot += 0.07;
        if (f.y > this.H + 10) {
          f.y = -6;
          f.x = 120 + Math.random() * 240;
        }
      });
      if (sc.timer > 360) this.eventScene = null;
    } else if (sc.type === 'crack') {
      if (sc.timer > 480) this.eventScene = null;
    }
  }

  _drawEventScene(ctx) {
    const sc = this.eventScene;
    if (!sc) return;

    if (sc.type === 'crack') {
      ctx.save();
      ctx.strokeStyle = '#0e100d';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(sc.x - 24, sc.y + 4);
      ctx.lineTo(sc.x - 8, sc.y - 5);
      ctx.lineTo(sc.x + 6, sc.y + 2);
      ctx.lineTo(sc.x + 26, sc.y - 6);
      ctx.lineTo(sc.x + 42, sc.y + 4);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(130, 120, 102, 0.5)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (sc.type === 'car_ram') {
      ctx.save();
      // Road spikes strip if activated!
      if (sc.spikes) {
        ctx.fillStyle = '#c8d1d9';
        for (let sy = 64; sy <= 90; sy += 4) {
          ctx.beginPath();
          ctx.moveTo(268, sy);
          ctx.lineTo(273, sy + 1.5);
          ctx.lineTo(268, sy + 3);
          ctx.closePath();
          ctx.fill();
        }
      }
      // Skid marks behind charging truck
      ctx.strokeStyle = 'rgba(15, 15, 15, 0.55)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(Math.max(0, sc.x - 56), sc.y - 6);
      ctx.lineTo(sc.x, sc.y - 6);
      ctx.moveTo(Math.max(0, sc.x - 56), sc.y + 6);
      ctx.lineTo(sc.x, sc.y + 6);
      ctx.stroke();

      // Headlight beams
      ctx.fillStyle = 'rgba(255, 240, 170, 0.28)';
      ctx.beginPath();
      ctx.moveTo(sc.x + 22, sc.y - 7);
      ctx.lineTo(sc.x + 64, sc.y - 16);
      ctx.lineTo(sc.x + 64, sc.y + 16);
      ctx.lineTo(sc.x + 22, sc.y + 7);
      ctx.closePath();
      ctx.fill();

      // Heavy stolen cargo truck
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(sc.x - 20, sc.y - 9, 44, 21);
      ctx.fillStyle = '#6e2c24'; // cargo box
      ctx.fillRect(sc.x - 20, sc.y - 10, 29, 20);
      ctx.fillStyle = '#8c3b30';
      ctx.fillRect(sc.x - 18, sc.y - 8, 25, 16);
      ctx.fillStyle = '#402621'; // cab
      ctx.fillRect(sc.x + 9, sc.y - 9, 13, 18);
      ctx.fillStyle = '#9ec4d9'; // windshield
      ctx.fillRect(sc.x + 15, sc.y - 7, 5, 14);
      ctx.fillStyle = '#fff3b0'; // headlights
      ctx.fillRect(sc.x + 21, sc.y - 7, 2, 3);
      ctx.fillRect(sc.x + 21, sc.y + 4, 2, 3);

      // Braking sparks if stopped on spikes
      if (sc.phase === 'stopped' && sc.timer < 35) {
        ctx.fillStyle = '#ffcf48';
        for (let i = 0; i < 6; i++) {
          ctx.fillRect(sc.x + 18 + Math.random() * 12, sc.y - 8 + Math.random() * 16, 2, 2);
        }
      }
      ctx.restore();
      return;
    }

    if (sc.type === 'bomber') {
      ctx.save();
      this._drawPerson(ctx, { x: sc.x, y: sc.y, coat: '#171717', skin: '#e5b38c', hat: '#111', walking: true, phase: sc.timer * 0.3 }, false, false);
      // Blinking red explosive satchel
      const blink = Math.floor(sc.timer / 4) % 2 === 0;
      ctx.fillStyle = blink ? '#ff2b2b' : '#801010';
      ctx.beginPath();
      ctx.arc(sc.x + 4, sc.y - 1, 2.6, 0, Math.PI * 2);
      ctx.fill();
      if (blink) {
        ctx.strokeStyle = 'rgba(255, 60, 50, 0.7)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(sc.x + 4, sc.y - 1, 7, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (sc.type === 'ambush_shots') {
      if (sc.timer % 12 < 6) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 224, 110, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(222, 114);
        ctx.lineTo(306, 104);
        ctx.stroke();
        ctx.fillStyle = '#fff5b8';
        ctx.beginPath();
        ctx.arc(222, 114, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      return;
    }

    if (sc.type === 'ambulance') {
      ctx.save();
      const x = sc.x;
      const y = sc.y;
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(x - 18, y - 8, 38, 19);
      ctx.fillStyle = '#e8eceb'; // white ambulance body
      ctx.fillRect(x - 18, y - 9, 36, 18);
      ctx.fillStyle = '#24303a'; // cab windshield
      ctx.fillRect(x - 16, y - 7, 6, 14);
      // Red cross on roof
      ctx.fillStyle = '#d92b2b';
      ctx.fillRect(x + 2, y - 5, 3, 10);
      ctx.fillRect(x - 1.5, y - 1.5, 10, 3);
      // Flashing blue/red siren beacon
      const blue = Math.floor(this.time * 10) % 2 === 0;
      ctx.fillStyle = blue ? '#3ba4ff' : '#ff3b30';
      ctx.fillRect(x - 9, y - 2, 4, 4);
      ctx.fillStyle = blue ? 'rgba(59, 164, 255, 0.3)' : 'rgba(255, 59, 48, 0.3)';
      ctx.beginPath();
      ctx.arc(x - 7, y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (sc.type === 'revolt') {
      sc.rioters.forEach((r) => {
        this._drawPerson(ctx, { x: r.x, y: r.y, coat: r.coat, skin: r.skin, hat: null, walking: true, phase: r.phase }, false, false);
        if (r.hasTorch) {
          ctx.fillStyle = '#ff982b';
          ctx.beginPath();
          ctx.arc(r.x + 3.5, r.y - 7.5, 2.2 + Math.sin(this.time * 12 + r.phase) * 0.6, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      return;
    }

    if (sc.type === 'jumper') {
      this._drawPerson(ctx, { x: sc.x, y: sc.y, coat: '#2b2b2b', skin: '#e5b38c', hat: '#1b1b1b', walking: true, phase: sc.timer * 0.4 }, false, false);
      ctx.save();
      ctx.fillStyle = 'rgba(255, 65, 54, 0.16)';
      ctx.beginPath();
      ctx.arc(sc.x, sc.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (sc.type === 'balloon') {
      ctx.save();
      // Ground shadow
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.ellipse(sc.x + 8, sc.y + 42, 14, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      // Basket + ropes
      ctx.strokeStyle = '#5c4b37';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(sc.x - 4, sc.y + 10); ctx.lineTo(sc.x - 3, sc.y + 18);
      ctx.moveTo(sc.x + 4, sc.y + 10); ctx.lineTo(sc.x + 3, sc.y + 18);
      ctx.stroke();
      ctx.fillStyle = '#7d5630';
      ctx.fillRect(sc.x - 4, sc.y + 17, 8, 5);
      // Striped balloon envelope
      ctx.fillStyle = '#c45235';
      ctx.beginPath();
      ctx.arc(sc.x, sc.y, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8d7a9';
      ctx.beginPath();
      ctx.ellipse(sc.x, sc.y, 5, 11.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (sc.type === 'gas') {
      ctx.save();
      const alpha = sc.clearing ? Math.max(0, 0.36 * (1 - sc.timer / 120)) : 0.36;
      sc.puffs.forEach((p) => {
        ctx.fillStyle = `rgba(148, 194, 78, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y + Math.sin(this.time * 2 + p.phase) * 3, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
      return;
    }

    if (sc.type === 'sniper') {
      ctx.save();
      const tx = 269 + Math.sin(sc.timer * 0.08) * 14;
      const ty = 52 + Math.cos(sc.timer * 0.11) * 10;
      ctx.strokeStyle = sc.shotFlash > 0 ? 'rgba(255, 240, 150, 0.95)' : 'rgba(255, 42, 42, 0.55)';
      ctx.lineWidth = sc.shotFlash > 0 ? 2.2 : 1;
      ctx.beginPath();
      ctx.moveTo(40, 6);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.strokeStyle = '#ff2b2b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(tx, ty, 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ff2b2b';
      ctx.beginPath();
      ctx.arc(tx, ty, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (sc.type === 'convoy') {
      ctx.save();
      sc.cars.forEach((c) => {
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(c.x - 14, c.y - 6, 30, 14);
        ctx.fillStyle = '#14171c';
        ctx.fillRect(c.x - 14, c.y - 7, 28, 13);
        ctx.fillStyle = '#2d3b4a';
        ctx.fillRect(c.x - 7, c.y - 5, 13, 9);
        ctx.fillStyle = '#f2c94c'; // diplomatic gold flag
        ctx.fillRect(c.x + 11, c.y - 8, 4, 2.5);
        ctx.fillStyle = '#fff3b0';
        ctx.fillRect(c.x + 13, c.y - 5, 2, 2);
        ctx.fillRect(c.x + 13, c.y + 2, 2, 2);
      });
      ctx.restore();
      return;
    }

    if (sc.type === 'dog') {
      ctx.save();
      const dir = sc.vx >= 0 ? 1 : -1;
      ctx.fillStyle = '#7d5330';
      ctx.fillRect(sc.x - 4, sc.y - 2, 8, 4);
      ctx.fillRect(sc.x + dir * 3, sc.y - 4, 3.5, 3.5);
      ctx.fillStyle = '#52341c';
      ctx.fillRect(sc.x - dir * 5, sc.y - 3, 2, 2); // wagging tail
      ctx.restore();
      return;
    }

    if (sc.type === 'flyers') {
      ctx.save();
      sc.flyers.forEach((f) => {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.fillStyle = f.gold ? '#f5cf72' : '#ebe4d0';
        ctx.fillRect(-2.2, -1.3, 4.4, 2.6);
        ctx.restore();
      });
      ctx.restore();
    }
  }

  _drawPerson(ctx, p, isGuard = false, isInspector = false) {
    const x = p.x;
    const y = p.y;
    if (isGuard && p.down) {
      // Fallen security guard lying horizontally on courtyard concrete
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = 'rgba(128, 22, 18, 0.55)';
      ctx.beginPath();
      ctx.ellipse(0, 2, 7, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#1f3a3d';
      ctx.fillRect(-3.4, -3.5, 6.8, 7.2);
      ctx.fillStyle = '#d93b30';
      ctx.fillRect(-3.2, -3.2, 2.0, 1.4);
      ctx.fillStyle = '#e5b38c';
      ctx.beginPath();
      ctx.arc(0, -5.2, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16292b';
      ctx.fillRect(-2.8, -8.2, 5.6, 2.0);
      ctx.restore();
      return;
    }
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

    // Shaped winter coat (distinct high-contrast slate-teal tunic for armed Security Guards!)
    ctx.fillStyle = isGuard ? '#1f3a3d' : (isInspector ? '#213042' : p.coat);
    ctx.beginPath();
    ctx.roundRect(x - 3.6, y - 3.2 + bob, 7.6, 6.6, 2);
    ctx.fill();

    if (isGuard) {
      // Bright crimson Security shoulder epaulets + armband + Sam Browne belt + diagonal carbine rifle
      ctx.fillStyle = '#d93b30';
      ctx.fillRect(x - 3.4, y - 2.9 + bob, 2.0, 1.2);
      ctx.fillRect(x + 1.6, y - 2.9 + bob, 2.0, 1.2);
      ctx.fillRect(x - 3.5, y - 0.8 + bob, 2.0, 1.8);
      ctx.fillStyle = '#d4aa57';
      ctx.fillRect(x - 0.6, y + 0.7 + bob, 1.4, 1.2);
      // Wood stock + steel rifle barrel
      ctx.fillStyle = '#6e4423';
      ctx.fillRect(x + 3.4, y - 0.4 + bob, 1.5, 3.4);
      ctx.fillStyle = '#111414';
      ctx.fillRect(x + 3.6, y - 5.0 + bob, 1.2, 5.2);

      // Visible escort grip / handcuff link onto prisoner's arm while restraining or marching!
      if ((p.state === 'hold' || p.state === 'march') && p.escortTarget) {
        const pr = p.escortTarget;
        ctx.strokeStyle = 'rgba(215, 226, 232, 0.85)';
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        ctx.moveTo(x + 0.2, y + 0.4 + bob);
        ctx.lineTo(pr.x + 0.2, pr.y + 0.6);
        ctx.stroke();
      }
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
      ctx.fillStyle = '#16292b';
      ctx.beginPath();
      ctx.roundRect(x - 3.3, y - 8.7 + bob, 7.0, 2.5, 1);
      ctx.fill();
      ctx.fillStyle = '#d93b30';
      ctx.fillRect(x - 3.0, y - 6.8 + bob, 6.4, 0.9);
      ctx.fillStyle = '#f5ce62';
      ctx.beginPath();
      ctx.arc(x + 0.2, y - 7.6 + bob, 0.95, 0, Math.PI * 2);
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

    this.explosions = this.explosions.filter((ex) => {
      ex.life += 1;
      return ex.life < ex.maxLife;
    });

    this._updateEventScene();

    const biome = this.posting?.id || 'valgravia_east';
    const biomeGround = {
      valgravia_east: { bg: '#1f231e', apron: '#2a2f28', road: '#282d26', pad: '#242922', wall: '#3d4339', wallHi: '#5d6557' },
      ostrava_drava:  { bg: '#222b33', apron: '#32414f', road: '#2b343d', pad: '#2a343d', wall: '#4a5763', wallHi: '#8598a8' },
      koldaria_port:  { bg: '#18242e', apron: '#153147', road: '#25313a', pad: '#202b33', wall: '#3c4a54', wallHi: '#6d8291' },
      tarkistan_fort: { bg: '#3b2f1f', apron: '#544229', road: '#4a3b25', pad: '#453621', wall: '#705838', wallHi: '#a18258' },
      brevia_bridge:  { bg: '#1f1d28', apron: '#2c2938', road: '#2b2a36', pad: '#262430', wall: '#494557', wallHi: '#746e87' },
      solennya_peace: { bg: '#262f26', apron: '#354534', road: '#363c33', pad: '#31382e', wall: '#556151', wallHi: '#869680' }
    }[biome] || { bg: '#1f231e', apron: '#2a2f28', road: '#282d26', pad: '#242922', wall: '#3d4339', wallHi: '#5d6557' };

    // 1. Courtyard concrete/asphalt backdrop tinted by biome & story mood
    if (biome === 'valgravia_east' && this.mood === 'dawn') ctx.fillStyle = '#1d242d';
    else if (biome === 'valgravia_east' && this.mood === 'tank') ctx.fillStyle = '#26211d';
    else ctx.fillStyle = biomeGround.bg;
    ctx.fillRect(0, 0, W, H);

    // Upper apron / horizon scenery specific to the active regional biome
    ctx.fillStyle = biome === 'valgravia_east' && this.mood === 'dawn' ? '#29323e' : biomeGround.apron;
    ctx.fillRect(0, 0, W, 34);
    ctx.fillStyle = '#141713';
    ctx.fillRect(0, 34, W, 2);

    if (biome === 'ostrava_drava') {
      // Alpine mountain ridge & pine silhouettes along upper pass
      ctx.fillStyle = '#475c6e';
      ctx.beginPath();
      ctx.moveTo(0, 34); ctx.lineTo(38, 8); ctx.lineTo(82, 34);
      ctx.lineTo(136, 4); ctx.lineTo(192, 34); ctx.lineTo(240, 12); ctx.lineTo(284, 34);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(235, 245, 255, 0.55)';
      ctx.beginPath();
      ctx.moveTo(38, 8); ctx.lineTo(26, 17); ctx.lineTo(50, 17); ctx.closePath();
      ctx.moveTo(136, 4); ctx.lineTo(122, 16); ctx.lineTo(150, 16); ctx.closePath();
      ctx.fill();
      for (const px of [16, 62, 108, 176, 224]) {
        ctx.fillStyle = '#1e3329';
        ctx.beginPath();
        ctx.moveTo(px, 16); ctx.lineTo(px - 6, 33); ctx.lineTo(px + 6, 33); ctx.closePath();
        ctx.fill();
      }
    } else if (biome === 'koldaria_port') {
      // Icy Baltic water ripples + wooden dock bollards along the pier
      ctx.fillStyle = '#10273b';
      ctx.fillRect(0, 0, 284, 24);
      ctx.fillStyle = 'rgba(170, 220, 250, 0.22)';
      for (let wx = 6; wx < 276; wx += 26) {
        const shift = Math.sin(this.time * 1.4 + wx * 0.08) * 3;
        ctx.fillRect(wx + shift, 8 + (wx % 11), 14, 1.5);
      }
      ctx.fillStyle = '#5c4631';
      ctx.fillRect(0, 24, 284, 10);
      ctx.fillStyle = '#2d3740';
      for (let bx = 18; bx < 268; bx += 42) {
        ctx.fillRect(bx, 26, 4, 4);
      }
    } else if (biome === 'tarkistan_fort') {
      // Sun-baked adobe fortress crenellations & oasis palms
      ctx.fillStyle = '#6b5333';
      for (let cx = 4; cx < 276; cx += 20) {
        ctx.fillRect(cx, 2, 12, 7);
      }
      for (const px of [36, 178, 412]) {
        ctx.fillStyle = '#4f3820';
        ctx.fillRect(px, 14, 3, 18);
        ctx.fillStyle = '#3d6334';
        ctx.beginPath();
        ctx.ellipse(px - 4, 14, 6, 2.2, -0.3, 0, Math.PI * 2);
        ctx.ellipse(px + 6, 14, 6, 2.2, 0.3, 0, Math.PI * 2);
        ctx.ellipse(px + 1, 11, 5, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (biome === 'brevia_bridge') {
      // Dark river canal flowing under the rail bridge + steel railway sleepers on East side
      ctx.fillStyle = '#142030';
      ctx.fillRect(298, 0, 26, H);
      ctx.fillStyle = 'rgba(130, 175, 220, 0.16)';
      for (let ry = 8; ry < H; ry += 20) {
        const wy = (ry + this.time * 10) % H;
        ctx.fillRect(302, wy, 14, 1.5);
      }
      ctx.fillStyle = '#3c394a';
      ctx.fillRect(294, 58, 34, 38); // stone bridge span over canal
    } else if (biome === 'solennya_peace') {
      // Sunlit cypress & flowering trees along Peace Corridor
      for (const tx of [24, 88, 162, 226]) {
        ctx.fillStyle = '#473628';
        ctx.fillRect(tx, 20, 3, 13);
        ctx.fillStyle = tx % 4 === 0 ? '#5c824c' : '#c9889a';
        ctx.beginPath();
        ctx.arc(tx + 1.5, 16, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Main crossing road (West -> Booth -> Barrier -> East)
    ctx.fillStyle = biomeGround.road;
    ctx.fillRect(0, 62, W, 30);
    // Dashed golden center lane marks on East Avenue
    ctx.fillStyle = biome === 'solennya_peace' ? 'rgba(245, 225, 145, 0.42)' : 'rgba(212, 170, 87, 0.3)';
    for (let x = 310; x < W - 4; x += 16) {
      ctx.fillRect(x, 76, 8, 1.2);
    }

    // Zig-zag concrete queue pad (wide West side: x=8..252)
    ctx.fillStyle = biomeGround.pad;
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

    // 3. Vertical Border Wall dividing West (x<284) & East (x>294)
    ctx.fillStyle = biomeGround.wall;
    ctx.fillRect(284, 0, 10, 60);
    ctx.fillRect(284, 94, 10, H - 94);
    ctx.fillStyle = biomeGround.wallHi;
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

    // 5. Heavy Retractable Steel Border Gate with Coiled Barbed Wire (slides horizontally into wall pocket!)
    const gateTop = 60;
    const gateBot = 94;
    const gateSpan = gateBot - gateTop; // 34px road opening
    const slidePx = this.barrierAngle * gateSpan;

    // Recessed steel floor track across road + wall pocket slot
    ctx.fillStyle = '#181c1a';
    ctx.fillRect(287.5, gateTop, 3, gateSpan);
    ctx.fillStyle = '#525b56';
    ctx.fillRect(288.5, gateTop, 1, gateSpan);

    // Wall pocket housing on lower wall (where the steel gate retracts into!)
    ctx.fillStyle = '#262b28';
    ctx.fillRect(284, gateBot, 10, 36);
    ctx.fillStyle = '#474f4a';
    ctx.fillRect(285, gateBot + 1, 2, 34);
    ctx.fillRect(291, gateBot + 1, 2, 34);
    // Yellow/black hazard chevrons at pocket mouth
    ctx.fillStyle = '#d4aa38';
    ctx.fillRect(284, gateBot, 10, 3);
    ctx.fillStyle = '#191a18';
    ctx.fillRect(286, gateBot, 2, 3);
    ctx.fillRect(290, gateBot, 2, 3);

    // Clipped sliding steel gate leaf (retracts cleanly inside wall pocket when opening!)
    ctx.save();
    ctx.beginPath();
    ctx.rect(280, gateTop - 2, 22, gateSpan + 2);
    ctx.clip();

    const gy = gateTop + slidePx;
    // Tall angled cast shadow on asphalt (conveys tall armored border gate!)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
    ctx.beginPath();
    ctx.moveTo(291, gy);
    ctx.lineTo(300, gy + 4);
    ctx.lineTo(300, gy + gateSpan + 4);
    ctx.lineTo(291, gy + gateSpan);
    ctx.closePath();
    ctx.fill();

    // Heavy armored steel frame & reinforced cross-bars
    ctx.fillStyle = '#2d353a';
    ctx.fillRect(286, gy, 6.2, gateSpan);
    ctx.fillStyle = '#4f5c63';
    ctx.fillRect(286.6, gy + 1, 1.4, gateSpan - 2);
    ctx.fillStyle = '#1a2024';
    for (let by = gy + 3; by < gy + gateSpan - 2; by += 4.5) {
      ctx.fillRect(287.5, by, 3.6, 1.6);
    }
    // Red/white security caution stripe on leading nose of gate
    ctx.fillStyle = '#b8322a';
    ctx.fillRect(286.2, gy, 5.8, 3);

    // Coiled razor/barbed wire loops running along top crest of the steel gate
    ctx.strokeStyle = '#b9c6cc';
    ctx.lineWidth = 0.85;
    for (let wy = gy + 2; wy < gy + gateSpan - 1; wy += 4) {
      ctx.beginPath();
      ctx.ellipse(289.1, wy, 3.3, 1.7, 0.35, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Coiled barbed wire along the top & bottom border concrete wall sections too
    ctx.save();
    ctx.strokeStyle = 'rgba(175, 188, 194, 0.55)';
    ctx.lineWidth = 0.7;
    for (let wy = 4; wy < 58; wy += 5) {
      ctx.beginPath();
      ctx.ellipse(289, wy, 3.1, 1.6, 0.3, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let wy = 132; wy < H - 2; wy += 5) {
      ctx.beginPath();
      ctx.ellipse(289, wy, 3.1, 1.6, 0.3, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Gate motor beacon on pocket pylon (flashes amber while sliding!)
    const gateMoving = Math.abs(this.barrierTarget - this.barrierAngle) > 0.04;
    ctx.fillStyle = gateMoving && Math.floor(this.time * 8) % 2 === 0 ? '#ffbe3b' : '#9c7e38';
    ctx.fillRect(287, gateBot + 5, 4, 3);

    // 5a. Live Event Visuals (charging truck, bomber, ambulance, rioters, balloon, sniper laser, gas, flyers...)
    this._drawEventScene(ctx);

    // 5b. Live Courtyard Explosions & Smoke Plumes (from terrorist attacks / ambushes)
    this.explosions.forEach((ex) => {
      const tNorm = ex.life / ex.maxLife;
      // Initial shockwave flash
      if (ex.life < 26) {
        const flashR = 8 + ex.life * 1.4;
        ctx.fillStyle = `rgba(255, 168, 52, ${(1 - ex.life / 26) * 0.72})`;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, flashR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 245, 200, ${(1 - ex.life / 26) * 0.9})`;
        ctx.beginPath();
        ctx.arc(ex.x, ex.y, flashR * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      // Rising dark smoke clouds
      const smokeAlpha = Math.max(0, (1 - tNorm) * 0.52);
      ctx.fillStyle = `rgba(28, 26, 24, ${smokeAlpha})`;
      for (let i = 0; i < 4; i++) {
        const sx = ex.x + Math.sin(ex.life * 0.08 + i * 2) * (6 + tNorm * 14);
        const sy = ex.y - tNorm * 22 - i * 4;
        const sr = 6 + i * 2.5 + tNorm * 10;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    });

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

    // 7. Biome-specific Weather Particles (snow / blizzard / sea mist / golden desert dust / rain / blossoms)
    if (biome === 'tarkistan_fort') {
      ctx.fillStyle = 'rgba(235, 195, 125, 0.36)';
      this.snow.forEach((s) => {
        ctx.fillRect(s.x, s.y, 2.8, 0.9);
      });
    } else if (biome === 'brevia_bridge') {
      ctx.strokeStyle = 'rgba(175, 205, 235, 0.42)';
      ctx.lineWidth = 0.8;
      this.snow.forEach((s) => {
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - 1.2, s.y + 4.2);
        ctx.stroke();
      });
    } else if (biome === 'solennya_peace') {
      ctx.fillStyle = 'rgba(248, 198, 212, 0.58)';
      this.snow.forEach((s) => {
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, 1.3, 0.75, 0.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (biome === 'ostrava_drava') {
      ctx.fillStyle = 'rgba(238, 247, 255, 0.68)';
      this.snow.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.15, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      ctx.fillStyle = biome === 'koldaria_port' ? 'rgba(205, 230, 245, 0.42)' : 'rgba(235, 240, 232, 0.48)';
      this.snow.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 0.85, 0, Math.PI * 2);
        ctx.fill();
      });
    }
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
