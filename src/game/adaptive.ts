export type ModeId = "ekspedisi" | "bara" | "santai";

export interface AdaptiveSave {
  version: "ksatria-bara-adaptive-v1";
  tier: number; // 1..5
  skill: number; // 0..100
  sessions: number;
  wins: number;
  losses: number;
  consecutiveWins: number;
  consecutiveLosses: number;
  bestScore: Record<ModeId, number>;
  bestTime: Record<ModeId, number | null>;
  unlocked: number[];
  lastShift: "up" | "down" | "steady";
}

export interface RunStats {
  mode: ModeId;
  won: boolean;
  elapsed: number;
  score: number;
  roomsCleared: number;
  totalRooms: number;
  damageTaken: number;
  kills: number;
  dashSlashes: number;
}

export interface DifficultyProfile {
  tier: number;
  label: string;
  totalRooms: number;
  enemyHpMult: number;
  enemySpeedMult: number;
  enemyCountDelta: number;
  projectileSpeedMult: number;
  playerMaxHp: number;
  dropHeartChance: number;
  bossHp: number;
}

const KEY = "ksatria-bara-adaptive-v1";

export function defaultSave(): AdaptiveSave {
  return {
    version: "ksatria-bara-adaptive-v1",
    tier: 2,
    skill: 42,
    sessions: 0,
    wins: 0,
    losses: 0,
    consecutiveWins: 0,
    consecutiveLosses: 0,
    bestScore: { ekspedisi: 0, bara: 0, santai: 0 },
    bestTime: { ekspedisi: null, bara: null, santai: null },
    unlocked: [],
    lastShift: "steady",
  };
}

export function loadSave(): AdaptiveSave {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw) as Partial<AdaptiveSave>;
    if (parsed.version !== "ksatria-bara-adaptive-v1") return defaultSave();
    const base = defaultSave();
    return {
      ...base,
      ...parsed,
      bestScore: { ...base.bestScore, ...(parsed.bestScore ?? {}) },
      bestTime: { ...base.bestTime, ...(parsed.bestTime ?? {}) },
      unlocked: Array.isArray(parsed.unlocked) ? parsed.unlocked : [],
    };
  } catch {
    return defaultSave();
  }
}

export function storeSave(save: AdaptiveSave): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    // ignore quota errors
  }
}

export function difficultyFor(tier: number, mode: ModeId): DifficultyProfile {
  const t = Math.max(1, Math.min(5, Math.round(tier)));
  const norm = (t - 1) / 4;

  let totalRooms = 5;
  let enemyHpMult = 0.85 + norm * 0.65;
  let enemySpeedMult = 0.85 + norm * 0.4;
  let enemyCountDelta = Math.round((t - 2) * 0.8);
  let projectileSpeedMult = 0.88 + norm * 0.35;
  let playerMaxHp = 10 - Math.floor(norm * 2); // 10 down to 8 hearts
  let dropHeartChance = 0.24 - norm * 0.1;
  let bossHp = Math.round(210 + norm * 160);

  if (mode === "bara") {
    totalRooms = 5;
    enemyHpMult *= 1.2;
    enemySpeedMult *= 1.14;
    enemyCountDelta += 1;
    projectileSpeedMult *= 1.12;
    playerMaxHp = Math.max(6, playerMaxHp - 1);
    dropHeartChance *= 0.75;
    bossHp = Math.round(bossHp * 1.25);
  } else if (mode === "santai") {
    totalRooms = 4;
    enemyHpMult *= 0.78;
    enemySpeedMult *= 0.86;
    enemyCountDelta = Math.max(-2, enemyCountDelta - 1);
    projectileSpeedMult *= 0.84;
    playerMaxHp = Math.min(12, playerMaxHp + 2);
    dropHeartChance = Math.min(0.36, dropHeartChance + 0.1);
    bossHp = Math.round(bossHp * 0.78);
  }

  const labels = ["", "Bara Redup", "Bara Stabil", "Bara Membara", "Bara Berkobar", "Neraka Obsidian"];
  return {
    tier: t,
    label: labels[t] || "Bara Stabil",
    totalRooms,
    enemyHpMult,
    enemySpeedMult,
    enemyCountDelta,
    projectileSpeedMult,
    playerMaxHp,
    dropHeartChance,
    bossHp,
  };
}

export function applyRunResult(
  save: AdaptiveSave,
  run: RunStats
): { save: AdaptiveSave; shift: "up" | "down" | "steady"; reason: string } {
  const next: AdaptiveSave = {
    ...save,
    bestScore: { ...save.bestScore },
    bestTime: { ...save.bestTime },
    unlocked: [...save.unlocked],
  };

  next.sessions += 1;
  if (run.score > next.bestScore[run.mode]) {
    next.bestScore[run.mode] = Math.round(run.score);
  }

  let shift: "up" | "down" | "steady" = "steady";
  let reason = "Tingkat bara bertahan seimbang";

  if (run.won) {
    next.wins += 1;
    next.consecutiveWins += 1;
    next.consecutiveLosses = 0;
    const prevTime = next.bestTime[run.mode];
    if (prevTime == null || run.elapsed < prevTime) {
      next.bestTime[run.mode] = Math.round(run.elapsed);
    }
    const perfBonus = run.damageTaken <= 3 ? 10 : 5;
    next.skill = Math.min(100, next.skill + perfBonus + Math.min(4, run.dashSlashes));
  } else {
    next.losses += 1;
    next.consecutiveLosses += 1;
    next.consecutiveWins = 0;
    next.skill = Math.max(0, next.skill - 7);
  }

  const dominated = run.won && run.damageTaken <= 3 && run.elapsed < 170;
  const struggled = !run.won && (run.roomsCleared <= 1 || next.consecutiveLosses >= 2);

  if (struggled) {
    if (next.tier > 1) {
      next.tier -= 1;
      shift = "down";
      reason = "Bara mereda agar tebasanmu lebih leluasa";
    }
  } else if (dominated || (run.won && next.consecutiveWins >= 2)) {
    if (next.tier < 5) {
      next.tier += 1;
      shift = "up";
      reason = "Bara dungeon menguat mengikuti ketangguhanmu";
    }
  }

  next.lastShift = shift;
  return { save: next, shift, reason };
}

export function unlockBook(save: AdaptiveSave, bookId: number): AdaptiveSave {
  if (save.unlocked.includes(bookId)) return save;
  return {
    ...save,
    unlocked: [...save.unlocked, bookId].sort((a, b) => a - b),
  };
}

export function pickRewardBook(save: AdaptiveSave, consolation: boolean): number {
  const all = Array.from({ length: 20 }, (_, i) => i + 1);
  const locked = all.filter((id) => !save.unlocked.includes(id));
  const pool = locked.length > 0 ? locked : all;
  if (consolation) {
    const uplifting = [1, 6, 10, 11, 15, 17, 19].filter((id) => pool.includes(id));
    const use = uplifting.length > 0 ? uplifting : pool;
    return use[Math.floor(Math.random() * use.length)];
  }
  return pool[Math.floor(Math.random() * pool.length)];
}
