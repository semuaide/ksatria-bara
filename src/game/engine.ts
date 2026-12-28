import * as THREE from "three";
import { createDungeonArena, DungeonArena } from "./arena";
import { createEnemyRig, createKnightRig, createSlashTexture, EnemyRig, KnightRig } from "./models";
import { DifficultyProfile, ModeId, RunStats } from "./adaptive";
import { audio } from "./audio";

export type RelicId = "orbit" | "frost" | "thunder" | "vampire";

export interface RelicState {
  orbit: number;
  frost: number;
  thunder: number;
  vampire: number;
}

export interface HudSnapshot {
  hp: number;
  maxHp: number;
  room: number;
  totalRooms: number;
  score: number;
  combo: number;
  kills: number;
  dashCooldownRatio: number; // 0 = ready, 1 = full cooldown
  relics: RelicState;
  bossName: string | null;
  bossHp: number;
  bossMaxHp: number;
}

export interface EngineCallbacks {
  onHud: (hud: HudSnapshot) => void;
  onToast: (message: string) => void;
  onRunEnd: (stats: RunStats) => void;
}

interface EnemyEntity {
  id: number;
  kind: "slime" | "archer" | "golem" | "boss";
  rig: EnemyRig;
  x: number;
  z: number;
  vx: number;
  vz: number;
  facing: number;
  radius: number;
  hp: number;
  maxHp: number;
  speed: number;
  attackTimer: number;
  windupTimer: number;
  hitFlash: number;
  chillTimer: number;
  hopPhase: number;
  bossPattern: number;
  telegraph?: THREE.Mesh;
}

interface Projectile {
  mesh: THREE.Mesh;
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  life: number;
  damage: number;
}

interface Pickup {
  mesh: THREE.Mesh;
  x: number;
  z: number;
  kind: "gem" | "heart";
  life: number;
  bobPhase: number;
}

interface SlashVfx {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  startAngle: number;
  sweepDir: number;
}

interface Spark {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
}

interface RingVfx {
  mesh: THREE.Mesh;
  life: number;
  maxLife: number;
  maxScale: number;
}

interface BoltVfx {
  line: THREE.Line;
  life: number;
}

const RELIC_NAMES: Record<RelicId, string> = {
  orbit: "Bara Orbit (Bola Api Berputar)",
  frost: "Nova Es (Gelombang Beku)",
  thunder: "Petir Berantai (Kilat Tebasan)",
  vampire: "Tepi Vampir (Hisap Jiwa)",
};

export class KsatriaBaraEngine {
  private container: HTMLElement;
  private callbacks: EngineCallbacks;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private arena: DungeonArena;
  private knight: KnightRig;
  private slashTex: THREE.CanvasTexture;

  private running = false;
  private paused = false;
  private mode: ModeId = "ekspedisi";
  private profile: DifficultyProfile | null = null;

  // Player state
  private px = 0;
  private pz = 4.6;
  private pFacing = Math.PI; // facing north (-Z)
  private hp = 10;
  private maxHp = 10;
  private invulnTimer = 0;
  private dashTimer = 0;
  private dashCooldown = 0;
  private dashDirX = 0;
  private dashDirZ = -1;
  private postDashWindow = 0;
  private slashTimer = 0;
  private slashCooldown = 0;
  private slashCombo = 0;
  private runCycle = 0;

  // Input state
  private moveX = 0;
  private moveZ = 0;
  private keys = new Set<string>();
  private stickX = 0;
  private stickZ = 0;

  // Run progression
  private room = 1;
  private totalRooms = 5;
  private roomCleared = false;
  private roomTransitionTimer = 0;
  private elapsed = 0;
  private score = 0;
  private combo = 0;
  private comboTimer = 0;
  private kills = 0;
  private damageTaken = 0;
  private dashSlashes = 0;
  private vampireCounter = 0;

  // Auto-triggering Relics
  private relics: RelicState = { orbit: 0, frost: 0, thunder: 0, vampire: 0 };
  private orbitOrbs: THREE.Mesh[] = [];
  private orbitAngle = 0;
  private orbitHitCd = new Map<number, number>();
  private frostTimer = 3.5;

  // Entities & VFX
  private nextEnemyId = 1;
  private enemies: EnemyEntity[] = [];
  private projectiles: Projectile[] = [];
  private pickups: Pickup[] = [];
  private slashVfxs: SlashVfx[] = [];
  private sparks: Spark[] = [];
  private rings: RingVfx[] = [];
  private bolts: BoltVfx[] = [];

  // Camera & Loop
  private shake = 0;
  private time = 0;
  private lastFrame = 0;
  private rafId = 0;
  private hudAccum = 0;
  private camPos = new THREE.Vector3(0, 12.5, 14.5);
  private camLook = new THREE.Vector3(0, 1.0, 2.0);

  constructor(container: HTMLElement, callbacks: EngineCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0c0710);
    this.scene.fog = new THREE.FogExp2(0x120914, 0.022);

    const aspect = (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight);
    this.camera = new THREE.PerspectiveCamera(52, aspect, 0.1, 100);
    this.camera.position.copy(this.camPos);

    // Rich Dungeon Lighting
    const hemi = new THREE.HemisphereLight(0x6d4c7d, 0x26100c, 1.05);
    this.scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffdcb0, 1.45);
    dir.position.set(10, 18, 12);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.near = 2;
    dir.shadow.camera.far = 48;
    const d = 16;
    dir.shadow.camera.left = -d;
    dir.shadow.camera.right = d;
    dir.shadow.camera.top = d;
    dir.shadow.camera.bottom = -d;
    dir.shadow.bias = -0.001;
    this.scene.add(dir);

    const rim = new THREE.DirectionalLight(0xff5a1f, 0.7);
    rim.position.set(-10, 7, -12);
    this.scene.add(rim);

    this.arena = createDungeonArena();
    this.scene.add(this.arena.group);

    this.knight = createKnightRig();
    this.knight.root.position.set(this.px, 0, this.pz);
    this.knight.root.rotation.y = this.pFacing;
    this.scene.add(this.knight.root);

    this.slashTex = createSlashTexture();

    window.addEventListener("resize", this.handleResize);
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);

    this.lastFrame = performance.now();
    this.loop(this.lastFrame);
  }

  private handleResize = () => {
    const w = this.container.clientWidth || window.innerWidth;
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    const code = e.code;
    this.keys.add(code);
    if (!this.running || this.paused) return;
    if (code === "Space" || code === "KeyJ") {
      e.preventDefault();
      this.triggerSlash();
    } else if (code === "ShiftLeft" || code === "ShiftRight" || code === "KeyK") {
      e.preventDefault();
      this.triggerDash();
    }
  };

  private handleKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
  };

  public setStick(x: number, z: number): void {
    this.stickX = x;
    this.stickZ = z;
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public isRunning(): boolean {
    return this.running;
  }

  public startRun(mode: ModeId, profile: DifficultyProfile): void {
    this.clearEntities();
    this.mode = mode;
    this.profile = profile;
    this.running = true;
    this.paused = false;

    this.room = 1;
    this.totalRooms = profile.totalRooms;
    this.roomCleared = false;
    this.roomTransitionTimer = 0;
    this.elapsed = 0;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.kills = 0;
    this.damageTaken = 0;
    this.dashSlashes = 0;
    this.vampireCounter = 0;

    this.maxHp = profile.playerMaxHp;
    this.hp = this.maxHp;
    this.invulnTimer = 0.8;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.slashTimer = 0;
    this.slashCooldown = 0;
    this.postDashWindow = 0;

    // Start with 1 Flame Orbital relic on Bara/Ekspedisi or earn quickly
    this.relics = { orbit: 1, frost: 0, thunder: 0, vampire: 0 };
    this.rebuildOrbitals();
    this.frostTimer = 4.0;

    this.px = 0;
    this.pz = 6.2;
    this.pFacing = Math.PI;
    this.knight.root.position.set(this.px, 0, this.pz);
    this.knight.root.rotation.y = this.pFacing;
    this.knight.root.visible = true;

    this.spawnRoom(1);
    audio.startBgm();
    this.callbacks.onToast("Ruang 1 — Relik Aktif: Bara Orbit Lv.1");
    this.emitHud();
  }

  public stopToTitle(): void {
    this.running = false;
    this.paused = false;
    this.clearEntities();
    this.px = 0;
    this.pz = 1.5;
    this.pFacing = 0;
    this.knight.root.position.set(this.px, 0, this.pz);
    this.knight.root.rotation.y = 0;
    this.arena.setRoomCleared(false, false);
    audio.stopBgm();
  }

  public forceFinishForTest(won: boolean): void {
    if (!this.running) return;
    this.finishRun(won);
  }

  private clearEntities(): void {
    for (const e of this.enemies) {
      this.scene.remove(e.rig.root);
      if (e.telegraph) this.scene.remove(e.telegraph);
    }
    this.enemies = [];

    for (const p of this.projectiles) this.scene.remove(p.mesh);
    this.projectiles = [];

    for (const pk of this.pickups) this.scene.remove(pk.mesh);
    this.pickups = [];

    for (const s of this.slashVfxs) this.scene.remove(s.mesh);
    this.slashVfxs = [];

    for (const sp of this.sparks) this.scene.remove(sp.mesh);
    this.sparks = [];

    for (const r of this.rings) this.scene.remove(r.mesh);
    this.rings = [];

    for (const b of this.bolts) this.scene.remove(b.line);
    this.bolts = [];

    this.orbitHitCd.clear();
  }

  private rebuildOrbitals(): void {
    for (const o of this.orbitOrbs) this.knight.orbitRoot.remove(o);
    this.orbitOrbs = [];
    const count = this.relics.orbit > 0 ? this.relics.orbit + 1 : 0;
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffbe0b,
      emissive: 0xff5a12,
      emissiveIntensity: 2.4,
      roughness: 0.2,
    });
    for (let i = 0; i < count; i++) {
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 1), mat);
      this.knight.orbitRoot.add(orb);
      this.orbitOrbs.push(orb);
    }
  }

  private grantAutoRelic(): void {
    const order: RelicId[] = ["frost", "thunder", "vampire", "orbit"];
    // Pick lowest level relic so player builds an exciting toolkit without interrupting modals
    const sorted = [...order].sort((a, b) => this.relics[a] - this.relics[b]);
    const pick = sorted[0];
    if (this.relics[pick] < 3) {
      this.relics[pick] += 1;
      if (pick === "orbit") this.rebuildOrbitals();
      audio.sfxRelic();
      this.callbacks.onToast(`+ Relik Otomatis: ${RELIC_NAMES[pick]} Lv.${this.relics[pick]}`);
      this.spawnRing(this.px, this.pz, 0xffd166, 3.6);
    }
  }

  private spawnRoom(roomNum: number): void {
    this.room = roomNum;
    this.roomCleared = false;
    this.roomTransitionTimer = 0;
    const isBoss = roomNum >= this.totalRooms;
    this.arena.setRoomCleared(false, isBoss);

    const prof = this.profile!;
    if (isBoss) {
      audio.sfxBossRoar();
      this.callbacks.onToast("BOSS: Penjaga Bara Obsidian!");
      this.spawnEnemy("boss", 0, -4.6);
      this.spawnEnemy("slime", -6.5, -2.5);
      this.spawnEnemy("slime", 6.5, -2.5);
      return;
    }

    const baseCount = Math.max(3, 3 + roomNum + prof.enemyCountDelta);
    const spots: [number, number][] = [
      [-2.1, 0.2], [2.2, -0.4], [0, -1.8],
      [-3.0, -3.2], [3.0, -3.2], [-1.2, -4.6],
      [1.6, -4.8], [-5.2, 0.8], [5.2, 0.8],
    ];

    for (let i = 0; i < baseCount; i++) {
      const [sx, sz] = spots[i % spots.length];
      const jitterX = (Math.random() - 0.5) * 0.7;
      const jitterZ = (Math.random() - 0.5) * 0.7;
      let kind: "slime" | "archer" | "golem" = "slime";
      if (i % 3 === 1) kind = "archer";
      if ((roomNum >= 2 || i === 2) && i % 4 === 2) kind = "golem";
      this.spawnEnemy(kind, sx + jitterX, sz + jitterZ);
    }
  }

  private spawnEnemy(kind: "slime" | "archer" | "golem" | "boss", x: number, z: number): void {
    const prof = this.profile!;
    const rig = createEnemyRig(kind);
    rig.root.position.set(x, 0, z);
    this.scene.add(rig.root);

    let hp = 42 * prof.enemyHpMult;
    let speed = 3.1 * prof.enemySpeedMult;
    let radius = 0.72;
    if (kind === "archer") {
      hp = 36 * prof.enemyHpMult;
      speed = 2.6 * prof.enemySpeedMult;
      radius = 0.65;
    } else if (kind === "golem") {
      hp = 96 * prof.enemyHpMult;
      speed = 1.95 * prof.enemySpeedMult;
      radius = 1.1;
    } else if (kind === "boss") {
      hp = prof.bossHp;
      speed = 2.65 * prof.enemySpeedMult;
      radius = 1.45;
    }

    this.enemies.push({
      id: this.nextEnemyId++,
      kind,
      rig,
      x,
      z,
      vx: 0,
      vz: 0,
      facing: 0,
      radius,
      hp,
      maxHp: hp,
      speed,
      attackTimer: 1.0 + Math.random() * 1.2,
      windupTimer: 0,
      hitFlash: 0,
      chillTimer: 0,
      hopPhase: Math.random() * Math.PI * 2,
      bossPattern: 0,
    });
  }

  public triggerSlash(): void {
    if (!this.running || this.paused) return;
    if (this.slashCooldown > 0) return;

    const isDashSlash = this.postDashWindow > 0;
    this.slashTimer = 0.24;
    this.slashCooldown = 0.27;
    this.slashCombo = (this.slashCombo + 1) % 2;
    this.postDashWindow = 0;

    // Auto-face nearest enemy within 5.5 units if player isn't actively steering away
    let nearest: EnemyEntity | null = null;
    let bestD = 5.5;
    for (const e of this.enemies) {
      const d = Math.hypot(e.x - this.px, e.z - this.pz);
      if (d < bestD) {
        bestD = d;
        nearest = e;
      }
    }
    if (nearest && Math.hypot(this.moveX, this.moveZ) < 0.25) {
      this.pFacing = Math.atan2(nearest.x - this.px, nearest.z - this.pz);
    }

    audio.sfxSlash(isDashSlash);

    // Wide 3D Fiery Slash Arc VFX
    const arcRadius = 2.55 + this.relics.vampire * 0.28 + (isDashSlash ? 0.55 : 0);
    const geo = new THREE.RingGeometry(arcRadius * 0.42, arcRadius, 24, 1, -Math.PI * 0.58, Math.PI * 1.16);
    const mat = new THREE.MeshBasicMaterial({
      map: this.slashTex,
      color: isDashSlash ? 0xffe066 : this.relics.vampire > 0 ? 0xff4d6d : 0xff8c2b,
      transparent: true,
      opacity: 0.96,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const arcMesh = new THREE.Mesh(geo, mat);
    arcMesh.rotation.x = -Math.PI / 2;
    arcMesh.position.set(this.px, 1.15, this.pz);
    const dirSign = this.slashCombo === 0 ? 1 : -1;
    arcMesh.rotation.z = this.pFacing - Math.PI / 2 - dirSign * 0.5;
    this.scene.add(arcMesh);
    this.slashVfxs.push({
      mesh: arcMesh,
      life: 0.2,
      maxLife: 0.2,
      startAngle: arcMesh.rotation.z,
      sweepDir: dirSign,
    });

    // Hit detection in wide front cone
    const baseDmg = (isDashSlash ? 44 : 26) + this.relics.vampire * 4;
    const fx = Math.sin(this.pFacing);
    const fz = Math.cos(this.pFacing);
    let hitAny = false;
    const hitTargets: EnemyEntity[] = [];

    for (const e of [...this.enemies]) {
      const dx = e.x - this.px;
      const dz = e.z - this.pz;
      const dist = Math.hypot(dx, dz);
      if (dist <= arcRadius + e.radius + 0.35) {
        const dot = dist > 0.01 ? (dx * fx + dz * fz) / dist : 1;
        if (dot > -0.25 || dist < e.radius + 1.1) {
          this.damageEnemy(e, baseDmg, isDashSlash, dx, dz);
          hitAny = true;
          hitTargets.push(e);
        }
      }
    }

    if (hitAny) {
      if (isDashSlash) this.dashSlashes += 1;
      this.shake = Math.max(this.shake, isDashSlash ? 0.34 : 0.16);
      // Chain Thunder relic auto-trigger
      if (this.relics.thunder > 0 && hitTargets.length > 0) {
        this.triggerChainThunder(hitTargets[0], this.relics.thunder);
      }
    }
  }

  public triggerDash(): void {
    if (!this.running || this.paused) return;
    if (this.dashCooldown > 0 || this.dashTimer > 0) return;

    const len = Math.hypot(this.moveX, this.moveZ);
    if (len > 0.15) {
      this.dashDirX = this.moveX / len;
      this.dashDirZ = this.moveZ / len;
      this.pFacing = Math.atan2(this.dashDirX, this.dashDirZ);
    } else {
      this.dashDirX = Math.sin(this.pFacing);
      this.dashDirZ = Math.cos(this.pFacing);
    }

    this.dashTimer = 0.2;
    this.dashCooldown = 1.05;
    this.invulnTimer = Math.max(this.invulnTimer, 0.32);
    this.postDashWindow = 0.42;
    audio.sfxDash();
    this.spawnSparks(this.px, 0.9, this.pz, 0xff9f1c, 10);
  }

  private triggerChainThunder(source: EnemyEntity, level: number): void {
    const maxJumps = level + 1;
    const visited = new Set<number>([source.id]);
    let prevX = source.x;
    let prevZ = source.z;

    for (let j = 0; j < maxJumps; j++) {
      let next: EnemyEntity | null = null;
      let best = 6.2;
      for (const e of this.enemies) {
        if (visited.has(e.id) || e.hp <= 0) continue;
        const d = Math.hypot(e.x - prevX, e.z - prevZ);
        if (d < best) {
          best = d;
          next = e;
        }
      }
      if (!next) break;
      visited.add(next.id);

      // Jagged 3D lightning bolt
      const pts = [
        new THREE.Vector3(prevX, 1.1, prevZ),
        new THREE.Vector3((prevX + next.x) * 0.5 + (Math.random() - 0.5) * 0.7, 1.55, (prevZ + next.z) * 0.5 + (Math.random() - 0.5) * 0.7),
        new THREE.Vector3(next.x, 1.1, next.z),
      ];
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x72efdd, transparent: true, opacity: 1 })
      );
      this.scene.add(line);
      this.bolts.push({ line, life: 0.18 });

      this.damageEnemy(next, 12 + level * 6, false, next.x - prevX, next.z - prevZ);
      prevX = next.x;
      prevZ = next.z;
    }
  }

  private damageEnemy(e: EnemyEntity, dmg: number, crit: boolean, kx: number, kz: number): void {
    if (e.hp <= 0) return;
    e.hp -= dmg;
    e.hitFlash = 0.14;
    const kLen = Math.max(0.01, Math.hypot(kx, kz));
    const push = e.kind === "boss" ? 0.45 : e.kind === "golem" ? 1.1 : 2.8;
    e.vx += (kx / kLen) * push;
    e.vz += (kz / kLen) * push;

    audio.sfxHit(crit);
    this.spawnSparks(e.x, 1.0, e.z, crit ? 0xffe066 : 0xff6b2b, crit ? 12 : 6);

    if (e.hp <= 0) {
      this.killEnemy(e);
    }
  }

  private killEnemy(e: EnemyEntity): void {
    const idx = this.enemies.indexOf(e);
    if (idx !== -1) this.enemies.splice(idx, 1);
    this.scene.remove(e.rig.root);
    if (e.telegraph) this.scene.remove(e.telegraph);

    this.kills += 1;
    this.combo += 1;
    this.comboTimer = 3.2;
    const pts = (e.kind === "boss" ? 500 : e.kind === "golem" ? 120 : 65) * (1 + Math.min(2, this.combo * 0.1));
    this.score += Math.round(pts);

    this.spawnSparks(e.x, 1.0, e.z, 0xff9f1c, e.kind === "boss" ? 28 : 14);
    this.spawnRing(e.x, e.z, e.kind === "boss" ? 0xffbe0b : 0xff5a12, e.kind === "boss" ? 5.2 : 2.1);

    // Vampire Edge relic lifesteal
    if (this.relics.vampire > 0) {
      this.vampireCounter += 1;
      const needed = Math.max(2, 5 - this.relics.vampire);
      if (this.vampireCounter >= needed) {
        this.vampireCounter = 0;
        if (this.hp < this.maxHp) {
          this.hp = Math.min(this.maxHp, this.hp + 1);
          this.spawnSparks(this.px, 1.2, this.pz, 0xff4d6d, 8);
        }
      }
    }

    // Drop Ember Gem or Heart
    const dropHeart = Math.random() < (this.profile?.dropHeartChance ?? 0.2) && this.hp < this.maxHp;
    this.spawnPickup(e.x, e.z, dropHeart ? "heart" : "gem");

    // Check room clear
    if (this.enemies.length === 0 && !this.roomCleared) {
      this.roomCleared = true;
      const isFinal = this.room >= this.totalRooms;
      this.arena.setRoomCleared(true, isFinal);
      audio.sfxRoomClear();

      if (isFinal) {
        this.callbacks.onToast("PENJAGA BARA TUMBANG! Ekspedisi Menang!");
        this.roomTransitionTimer = 1.4;
      } else {
        audio.sfxChest();
        this.grantAutoRelic();
        this.roomTransitionTimer = 1.85;
      }
    }
  }

  private hurtPlayer(amount: number): void {
    if (this.invulnTimer > 0 || !this.running) return;
    this.hp = Math.max(0, this.hp - amount);
    this.damageTaken += amount;
    this.invulnTimer = 0.85;
    this.combo = 0;
    this.shake = 0.42;
    audio.sfxHurt();
    this.spawnSparks(this.px, 1.1, this.pz, 0xe63946, 14);
    this.emitHud();

    if (this.hp <= 0) {
      this.finishRun(false);
    }
  }

  private finishRun(won: boolean): void {
    this.running = false;
    audio.stopBgm();
    if (won) audio.sfxVictory();
    else audio.sfxDefeat();

    this.callbacks.onRunEnd({
      mode: this.mode,
      won,
      elapsed: this.elapsed,
      score: Math.round(this.score),
      roomsCleared: won ? this.totalRooms : Math.max(0, this.room - 1),
      totalRooms: this.totalRooms,
      damageTaken: this.damageTaken,
      kills: this.kills,
      dashSlashes: this.dashSlashes,
    });
  }

  private spawnPickup(x: number, z: number, kind: "gem" | "heart"): void {
    const mat = new THREE.MeshStandardMaterial({
      color: kind === "heart" ? 0xff4d6d : 0xffbe0b,
      emissive: kind === "heart" ? 0xc9184a : 0xf77f00,
      emissiveIntensity: 1.8,
      roughness: 0.2,
    });
    const mesh = new THREE.Mesh(
      kind === "heart" ? new THREE.SphereGeometry(0.24, 10, 10) : new THREE.OctahedronGeometry(0.24, 0),
      mat
    );
    mesh.position.set(x, 0.55, z);
    this.scene.add(mesh);
    this.pickups.push({ mesh, x, z, kind, life: 14, bobPhase: Math.random() * Math.PI * 2 });
  }

  private spawnSparks(x: number, y: number, z: number, color: number, count: number): void {
    const mat = new THREE.MeshBasicMaterial({ color });
    const geo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.2 + Math.random() * 4.2;
      this.scene.add(m);
      this.sparks.push({
        mesh: m,
        vx: Math.cos(ang) * spd,
        vy: 2.5 + Math.random() * 3.5,
        vz: Math.sin(ang) * spd,
        life: 0.36 + Math.random() * 0.2,
        maxLife: 0.56,
      });
    }
  }

  private spawnRing(x: number, z: number, color: number, maxScale: number): void {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.85, 28),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.08, z);
    this.scene.add(mesh);
    this.rings.push({ mesh, life: 0.36, maxLife: 0.36, maxScale });
  }

  private resolveArenaCollision(x: number, z: number, radius: number): [number, number] {
    let nx = Math.max(-this.arena.halfW + radius, Math.min(this.arena.halfW - radius, x));
    let nz = Math.max(-this.arena.halfH + radius, Math.min(this.arena.halfH - radius, z));

    for (const p of this.arena.pillars) {
      const dx = nx - p.x;
      const dz = nz - p.z;
      const minD = p.radius + radius;
      const d = Math.hypot(dx, dz);
      if (d < minD && d > 0.0001) {
        nx = p.x + (dx / d) * minD;
        nz = p.z + (dz / d) * minD;
      }
    }
    return [nx, nz];
  }

  private loop = (now: number) => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
    this.lastFrame = now;
    this.time += dt;

    this.arena.update(this.time, dt);

    if (this.running && !this.paused) {
      this.updateGameplay(dt);
    } else if (!this.running) {
      this.updateTitleShowcase(dt);
    }

    this.renderer.render(this.scene, this.camera);
  };

  private updateTitleShowcase(dt: number): void {
    // Heroic 3/4 portrait showcase placing Ksatria Bara cleanly in the upper half above the title card
    const angle = Math.sin(this.time * 0.45) * 0.42;
    this.knight.root.position.set(0, 0, 1.4);
    this.knight.root.rotation.y = 0.38 + Math.sin(this.time * 0.7) * 0.25;
    this.knight.torso.position.y = 0.9 + Math.sin(this.time * 2.6) * 0.035;
    this.knight.cape.rotation.x = 0.18 + Math.sin(this.time * 3.4) * 0.09;
    this.knight.rightArm.rotation.x = -0.52 + Math.sin(this.time * 2.2) * 0.08;
    this.knight.rightArm.rotation.z = 0.16;
    this.knight.leftArm.rotation.x = 0.18;
    this.knight.leftLeg.rotation.x = -0.1;
    this.knight.rightLeg.rotation.x = 0.1;

    this.camera.position.set(Math.sin(angle) * 3.2 + 1.1, 2.9, 6.2);
    // Look slightly below the knight so the knight renders in the upper 38% of the screen!
    this.camera.lookAt(0, 0.35, 1.4);
    void dt;
  }

  private updateGameplay(dt: number): void {
    this.elapsed += dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    if (this.slashCooldown > 0) this.slashCooldown = Math.max(0, this.slashCooldown - dt);
    if (this.slashTimer > 0) this.slashTimer = Math.max(0, this.slashTimer - dt);
    if (this.postDashWindow > 0) this.postDashWindow = Math.max(0, this.postDashWindow - dt);
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }

    // Room transition countdown
    if (this.roomCleared && this.roomTransitionTimer > 0) {
      this.roomTransitionTimer -= dt;
      if (this.roomTransitionTimer <= 0) {
        if (this.room >= this.totalRooms) {
          this.finishRun(true);
          return;
        }
        this.px = 0;
        this.pz = 6.2;
        this.pFacing = Math.PI;
        this.spawnRoom(this.room + 1);
        this.callbacks.onToast(`Memasuki Ruang ${this.room}/${this.totalRooms}`);
      }
    }

    // Combine keyboard + mobile thumbstick
    let kx = 0;
    let kz = 0;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) kx -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) kx += 1;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) kz -= 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) kz += 1;

    this.moveX = Math.abs(this.stickX) > 0.08 ? this.stickX : kx;
    this.moveZ = Math.abs(this.stickZ) > 0.08 ? this.stickZ : kz;
    const mLen = Math.hypot(this.moveX, this.moveZ);
    if (mLen > 1) {
      this.moveX /= mLen;
      this.moveZ /= mLen;
    }

    // Player movement / dash
    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      const dashSpeed = 16.5;
      const [nx, nz] = this.resolveArenaCollision(this.px + this.dashDirX * dashSpeed * dt, this.pz + this.dashDirZ * dashSpeed * dt, 0.6);
      this.px = nx;
      this.pz = nz;
      if (Math.random() < 0.65) this.spawnSparks(this.px, 0.8, this.pz, 0xff7b29, 1);
    } else if (mLen > 0.08) {
      const moveSpeed = 6.6;
      const [nx, nz] = this.resolveArenaCollision(this.px + this.moveX * moveSpeed * dt, this.pz + this.moveZ * moveSpeed * dt, 0.6);
      this.px = nx;
      this.pz = nz;
      const targetAngle = Math.atan2(this.moveX, this.moveZ);
      let diff = targetAngle - this.pFacing;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.pFacing += diff * Math.min(1, dt * 15);
      this.runCycle += dt * 12.5;
    }

    // Animate Knight Rig
    this.knight.root.position.set(this.px, 0, this.pz);
    this.knight.root.rotation.y = this.pFacing;
    this.knight.root.visible = true;

    const moving = mLen > 0.08 || this.dashTimer > 0;
    this.knight.leftLeg.rotation.x = moving ? Math.sin(this.runCycle) * 0.68 : 0;
    this.knight.rightLeg.rotation.x = moving ? -Math.sin(this.runCycle) * 0.68 : 0;
    this.knight.torso.position.y = 0.9 + (moving ? Math.abs(Math.sin(this.runCycle)) * 0.09 : Math.sin(this.time * 3) * 0.025);
    this.knight.torso.rotation.x = this.dashTimer > 0 ? 0.32 : moving ? 0.12 : 0;
    this.knight.cape.rotation.x = (this.dashTimer > 0 ? 0.65 : moving ? 0.35 : 0.1) + Math.sin(this.time * 8) * 0.08;

    if (this.slashTimer > 0) {
      const p = 1 - this.slashTimer / 0.24;
      const swing = this.slashCombo === 0 ? -1.4 + p * 2.8 : 1.4 - p * 2.8;
      this.knight.rightArm.rotation.x = -1.15;
      this.knight.rightArm.rotation.y = swing;
      this.knight.weaponPivot.rotation.y = swing * 0.45;
      this.knight.leftArm.rotation.x = 0.4;
    } else {
      this.knight.rightArm.rotation.x = moving ? -0.45 - Math.sin(this.runCycle) * 0.32 : -0.42;
      this.knight.rightArm.rotation.y = 0;
      this.knight.weaponPivot.rotation.y = 0;
      this.knight.leftArm.rotation.x = moving ? Math.sin(this.runCycle) * 0.55 : 0.12;
    }

    // Update Auto-Triggering Relics
    this.updateRelics(dt);

    // Update Enemies
    this.updateEnemies(dt);

    // Update Projectiles
    this.updateProjectiles(dt);

    // Update Pickups
    this.updatePickups(dt);

    // Update VFX
    this.updateVfx(dt);

    // Smooth 3D Third-Person Angled Camera (clear character silhouette + arena depth)
    const targetCamX = this.px * 0.68;
    const targetCamZ = this.pz + 9.2;
    const targetCamY = 8.4;
    this.camPos.x += (targetCamX - this.camPos.x) * Math.min(1, dt * 6);
    this.camPos.y += (targetCamY - this.camPos.y) * Math.min(1, dt * 6);
    this.camPos.z += (targetCamZ - this.camPos.z) * Math.min(1, dt * 6);

    this.camLook.x += (this.px * 0.85 - this.camLook.x) * Math.min(1, dt * 8);
    this.camLook.z += (this.pz * 0.85 - 0.5 - this.camLook.z) * Math.min(1, dt * 8);

    let sx = 0;
    let sy = 0;
    if (this.shake > 0) {
      sx = (Math.random() - 0.5) * this.shake;
      sy = (Math.random() - 0.5) * this.shake;
      this.shake = Math.max(0, this.shake - dt * 1.8);
    }

    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    this.camera.lookAt(this.camLook.x, 1.15, this.camLook.z);

    this.hudAccum += dt;
    if (this.hudAccum >= 0.08) {
      this.hudAccum = 0;
      this.emitHud();
    }
  }

  private updateRelics(dt: number): void {
    // 1. Flame Orbitals
    if (this.orbitOrbs.length > 0) {
      this.orbitAngle += dt * (2.8 + this.relics.orbit * 0.45);
      const rad = 2.05;
      for (const [eid, cd] of [...this.orbitHitCd.entries()]) {
        if (cd - dt <= 0) this.orbitHitCd.delete(eid);
        else this.orbitHitCd.set(eid, cd - dt);
      }

      this.orbitOrbs.forEach((orb, i) => {
        const ang = this.orbitAngle + (i / this.orbitOrbs.length) * Math.PI * 2;
        const ox = Math.cos(ang) * rad;
        const oz = Math.sin(ang) * rad;
        orb.position.set(ox, Math.sin(this.time * 5 + i) * 0.14, oz);
        orb.rotation.y += dt * 4;

        const wx = this.px + ox;
        const wz = this.pz + oz;
        for (const e of [...this.enemies]) {
          if (this.orbitHitCd.has(e.id)) continue;
          if (Math.hypot(e.x - wx, e.z - wz) < e.radius + 0.45) {
            this.orbitHitCd.set(e.id, 0.55);
            this.damageEnemy(e, 10 + this.relics.orbit * 4, false, e.x - this.px, e.z - this.pz);
          }
        }
      });
    }

    // 2. Frost Nova auto-pulse
    if (this.relics.frost > 0) {
      this.frostTimer -= dt;
      if (this.frostTimer <= 0 && this.enemies.length > 0) {
        this.frostTimer = Math.max(2.6, 5.2 - this.relics.frost * 0.7);
        const novaRadius = 4.2 + this.relics.frost * 0.8;
        this.spawnRing(this.px, this.pz, 0x5ce1e6, novaRadius);
        for (const e of [...this.enemies]) {
          const d = Math.hypot(e.x - this.px, e.z - this.pz);
          if (d <= novaRadius + e.radius) {
            e.chillTimer = 2.6;
            this.damageEnemy(e, 14 + this.relics.frost * 6, false, e.x - this.px, e.z - this.pz);
          }
        }
      }
    }
  }

  private updateEnemies(dt: number): void {
    const prof = this.profile!;
    for (const e of [...this.enemies]) {
      if (e.chillTimer > 0) e.chillTimer -= dt;
      const slow = e.chillTimer > 0 ? 0.52 : 1.0;

      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        const flashVal = e.hitFlash > 0 ? 0xffffff : 0x000000;
        for (const m of e.rig.hitMaterials) {
          if (e.hitFlash > 0) {
            m.emissiveIntensity = 3.2;
          } else {
            m.emissiveIntensity = m.emissive.getHex() === 0 ? 0 : 1.6;
          }
          void flashVal;
        }
      }

      const dx = this.px - e.x;
      const dz = this.pz - e.z;
      const dist = Math.max(0.01, Math.hypot(dx, dz));
      e.facing = Math.atan2(dx, dz);

      let moveX = 0;
      let moveZ = 0;

      if (e.kind === "slime") {
        e.hopPhase += dt * 5.2 * slow;
        const hop = Math.max(0, Math.sin(e.hopPhase));
        e.rig.body.position.y = hop * 0.68;
        e.rig.body.scale.set(1 + (1 - hop) * 0.14, 0.85 + hop * 0.28, 1 + (1 - hop) * 0.14);
        moveX = (dx / dist) * e.speed * slow;
        moveZ = (dz / dist) * e.speed * slow;
      } else if (e.kind === "archer") {
        // Maintain tactical distance and fire glowing arrows
        if (dist > 7.2) {
          moveX = (dx / dist) * e.speed * slow;
          moveZ = (dz / dist) * e.speed * slow;
        } else if (dist < 4.2) {
          moveX = -(dx / dist) * e.speed * 0.8 * slow;
          moveZ = -(dz / dist) * e.speed * 0.8 * slow;
        }
        e.attackTimer -= dt * slow;
        if (e.attackTimer <= 0) {
          e.attackTimer = 2.05;
          const pSpeed = 8.4 * prof.projectileSpeedMult;
          this.fireProjectile(e.x, e.z, (dx / dist) * pSpeed, (dz / dist) * pSpeed, 0xc77dff, 0.22, 1);
        }
        if (e.rig.leftLeg && e.rig.rightLeg) {
          const moving = Math.hypot(moveX, moveZ) > 0.2;
          e.rig.leftLeg.rotation.x = moving ? Math.sin(this.time * 9 + e.id) * 0.5 : 0;
          e.rig.rightLeg.rotation.x = moving ? -Math.sin(this.time * 9 + e.id) * 0.5 : 0;
        }
      } else if (e.kind === "golem") {
        if (e.windupTimer > 0) {
          e.windupTimer -= dt;
          if (e.rig.leftArm && e.rig.rightArm) {
            e.rig.leftArm.rotation.x = -2.2;
            e.rig.rightArm.rotation.x = -2.2;
          }
          if (e.windupTimer <= 0) {
            if (e.telegraph) {
              this.scene.remove(e.telegraph);
              e.telegraph = undefined;
            }
            this.spawnRing(e.x, e.z, 0xff4500, 3.3);
            this.shake = Math.max(this.shake, 0.28);
            if (dist < 3.4) this.hurtPlayer(2);
          }
        } else {
          moveX = (dx / dist) * e.speed * slow;
          moveZ = (dz / dist) * e.speed * slow;
          e.attackTimer -= dt * slow;
          if (dist < 3.2 && e.attackTimer <= 0) {
            e.attackTimer = 2.6;
            e.windupTimer = 0.65;
            const tele = new THREE.Mesh(
              new THREE.RingGeometry(0.4, 3.2, 24),
              new THREE.MeshBasicMaterial({ color: 0xff3b00, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })
            );
            tele.rotation.x = -Math.PI / 2;
            tele.position.set(e.x, 0.06, e.z);
            this.scene.add(tele);
            e.telegraph = tele;
          }
          if (e.rig.leftArm && e.rig.rightArm && e.rig.leftLeg && e.rig.rightLeg) {
            const s = Math.sin(this.time * 5 + e.id);
            e.rig.leftLeg.rotation.x = s * 0.45;
            e.rig.rightLeg.rotation.x = -s * 0.45;
            e.rig.leftArm.rotation.x = -s * 0.4;
            e.rig.rightArm.rotation.x = s * 0.4;
          }
        }
      } else if (e.kind === "boss") {
        if (e.rig.halo) e.rig.halo.rotation.z += dt * 1.4;
        if (e.rig.core) e.rig.core.rotation.y += dt * 2.5;

        moveX = (dx / dist) * e.speed * slow;
        moveZ = (dz / dist) * e.speed * slow;
        if (e.rig.leftLeg && e.rig.rightLeg) {
          const s = Math.sin(this.time * 6);
          e.rig.leftLeg.rotation.x = s * 0.45;
          e.rig.rightLeg.rotation.x = -s * 0.45;
        }

        e.attackTimer -= dt * slow;
        if (e.attackTimer <= 0) {
          e.bossPattern = (e.bossPattern + 1) % 3;
          e.attackTimer = 2.15;
          if (e.bossPattern === 0) {
            // Radial 8-way magma fireball volley
            const count = 8;
            const spd = 7.2 * prof.projectileSpeedMult;
            for (let i = 0; i < count; i++) {
              const a = (i / count) * Math.PI * 2 + this.time;
              this.fireProjectile(e.x, e.z, Math.cos(a) * spd, Math.sin(a) * spd, 0xff5a12, 0.3, 1);
            }
            this.spawnRing(e.x, e.z, 0xff7b29, 3.6);
          } else if (e.bossPattern === 1) {
            // Targeted 3-spread molten burst
            const baseA = Math.atan2(dz, dx);
            const spd = 9.0 * prof.projectileSpeedMult;
            for (const off of [-0.28, 0, 0.28]) {
              this.fireProjectile(e.x, e.z, Math.cos(baseA + off) * spd, Math.sin(baseA + off) * spd, 0xffbe0b, 0.28, 1);
            }
          } else {
            // Boss magma slam shockwave
            this.spawnRing(e.x, e.z, 0xe63946, 4.4);
            this.shake = Math.max(this.shake, 0.35);
            if (dist < 4.5) this.hurtPlayer(2);
          }
        }
      }

      // Apply velocity & knockback decay
      e.vx *= Math.pow(0.05, dt);
      e.vz *= Math.pow(0.05, dt);
      const [nx, nz] = this.resolveArenaCollision(e.x + (moveX + e.vx) * dt, e.z + (moveZ + e.vz) * dt, e.radius);
      e.x = nx;
      e.z = nz;
      e.rig.root.position.set(e.x, 0, e.z);
      e.rig.root.rotation.y = e.facing;

      // Contact damage
      if (Math.hypot(this.px - e.x, this.pz - e.z) < e.radius + 0.56) {
        this.hurtPlayer(e.kind === "boss" ? 2 : 1);
      }
    }
  }

  private fireProjectile(x: number, z: number, vx: number, vz: number, color: number, radius: number, damage: number): void {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 10, 10),
      new THREE.MeshBasicMaterial({ color })
    );
    mesh.position.set(x, 1.15, z);
    this.scene.add(mesh);
    this.projectiles.push({ mesh, x, z, vx, vz, radius, life: 3.4, damage });
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.mesh.position.set(p.x, 1.15, p.z);

      let remove = p.life <= 0 || Math.abs(p.x) > this.arena.halfW || Math.abs(p.z) > this.arena.halfH;
      if (!remove) {
        for (const pil of this.arena.pillars) {
          if (Math.hypot(p.x - pil.x, p.z - pil.z) < pil.radius + p.radius) {
            remove = true;
            this.spawnSparks(p.x, 1.1, p.z, 0xff9f1c, 4);
            break;
          }
        }
      }
      if (!remove && Math.hypot(p.x - this.px, p.z - this.pz) < 0.62 + p.radius) {
        remove = true;
        this.hurtPlayer(p.damage);
      }

      if (remove) {
        this.scene.remove(p.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }

  private updatePickups(dt: number): void {
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const pk = this.pickups[i];
      pk.life -= dt;
      pk.bobPhase += dt * 4.5;
      pk.mesh.rotation.y += dt * 3;
      pk.mesh.position.y = 0.52 + Math.sin(pk.bobPhase) * 0.14;

      const d = Math.hypot(this.px - pk.x, this.pz - pk.z);
      if (d < 2.6) {
        pk.x += ((this.px - pk.x) / Math.max(0.1, d)) * 7.5 * dt;
        pk.z += ((this.pz - pk.z) / Math.max(0.1, d)) * 7.5 * dt;
        pk.mesh.position.x = pk.x;
        pk.mesh.position.z = pk.z;
      }

      if (d < 0.85) {
        if (pk.kind === "heart") {
          this.hp = Math.min(this.maxHp, this.hp + 2);
          audio.sfxCoin(true);
        } else {
          this.score += 35;
          audio.sfxCoin(false);
        }
        this.scene.remove(pk.mesh);
        this.pickups.splice(i, 1);
      } else if (pk.life <= 0) {
        this.scene.remove(pk.mesh);
        this.pickups.splice(i, 1);
      }
    }
  }

  private updateVfx(dt: number): void {
    for (let i = this.slashVfxs.length - 1; i >= 0; i--) {
      const s = this.slashVfxs[i];
      s.life -= dt;
      const p = 1 - Math.max(0, s.life) / s.maxLife;
      s.mesh.position.set(this.px, 1.15, this.pz);
      s.mesh.rotation.z = s.startAngle + s.sweepDir * p * 1.15;
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.95;
      if (s.life <= 0) {
        this.scene.remove(s.mesh);
        this.slashVfxs.splice(i, 1);
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const sp = this.sparks[i];
      sp.life -= dt;
      sp.vy -= 11 * dt;
      sp.mesh.position.x += sp.vx * dt;
      sp.mesh.position.y = Math.max(0.05, sp.mesh.position.y + sp.vy * dt);
      sp.mesh.position.z += sp.vz * dt;
      const scale = Math.max(0.01, sp.life / sp.maxLife);
      sp.mesh.scale.setScalar(scale);
      if (sp.life <= 0) {
        this.scene.remove(sp.mesh);
        this.sparks.splice(i, 1);
      }
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      const p = 1 - Math.max(0, r.life) / r.maxLife;
      const sc = 0.5 + p * r.maxScale;
      r.mesh.scale.set(sc, sc, 1);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - p) * 0.85;
      if (r.life <= 0) {
        this.scene.remove(r.mesh);
        this.rings.splice(i, 1);
      }
    }

    for (let i = this.bolts.length - 1; i >= 0; i--) {
      const b = this.bolts[i];
      b.life -= dt;
      (b.line.material as THREE.LineBasicMaterial).opacity = Math.max(0, b.life / 0.18);
      if (b.life <= 0) {
        this.scene.remove(b.line);
        this.bolts.splice(i, 1);
      }
    }
  }

  private emitHud(): void {
    const boss = this.enemies.find((e) => e.kind === "boss");
    this.callbacks.onHud({
      hp: this.hp,
      maxHp: this.maxHp,
      room: this.room,
      totalRooms: this.totalRooms,
      score: Math.round(this.score),
      combo: this.combo,
      kills: this.kills,
      dashCooldownRatio: Math.min(1, this.dashCooldown / 1.05),
      relics: { ...this.relics },
      bossName: boss ? "Penjaga Bara Obsidian" : null,
      bossHp: boss ? Math.max(0, Math.round(boss.hp)) : 0,
      bossMaxHp: boss ? Math.round(boss.maxHp) : 1,
    });
  }
}
