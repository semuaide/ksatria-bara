import "./styles.css";
import { BOOKS, BookEntry } from "./data/books";
import {
  AdaptiveSave,
  applyRunResult,
  difficultyFor,
  loadSave,
  ModeId,
  pickRewardBook,
  RunStats,
  storeSave,
  unlockBook,
} from "./game/adaptive";
import { audio } from "./game/audio";
import { HudSnapshot, KsatriaBaraEngine } from "./game/engine";

const app = document.getElementById("app")!;

app.innerHTML = `
  <div id="game-root">
    <div id="webgl-host"></div>

    <!-- Top HUD -->
    <div id="hud" class="hud hidden">
      <div class="hud-left">
        <div class="hud-card">
          <div class="hp-row">
            <span class="hp-label" id="hp-text">HP 10/10</span>
            <div class="hp-bar-wrap"><div class="hp-bar-fill" id="hp-fill"></div></div>
          </div>
          <div class="hud-stats">
            <span>Ruang <strong id="room-text">1/5</strong></span>
            <span>Skor <strong id="score-text">0</strong></span>
            <span id="combo-pill" class="combo-pill" style="display:none">0x COMBO</span>
          </div>
        </div>
      </div>

      <div class="hud-right">
        <div class="hud-btn-row">
          <button class="icon-btn" id="btn-bgm" title="Musik">♪</button>
          <button class="icon-btn" id="btn-mute" title="Suara">🔊</button>
          <button class="icon-btn" id="btn-menu" title="Menu">☰</button>
        </div>
        <div class="relic-strip" id="relic-strip"></div>
      </div>
    </div>

    <!-- Boss HP Bar -->
    <div id="boss-bar" class="boss-bar-wrap hidden">
      <div class="boss-name">
        <span id="boss-label">Penjaga Bara Obsidian</span>
        <span id="boss-hp-num">0/0</span>
      </div>
      <div class="boss-track"><div class="boss-fill" id="boss-fill"></div></div>
    </div>

    <!-- Non-blocking Toast Banner -->
    <div id="toast-banner" class="toast-banner"></div>

    <!-- Mobile Touch Controls -->
    <div id="mobile-controls" class="mobile-controls hidden">
      <div id="stick-zone" class="stick-zone">
        <div class="stick-ring"></div>
        <div id="stick-knob" class="stick-knob"></div>
      </div>
      <div class="action-pad">
        <button id="btn-dash" class="act-btn btn-dash" type="button">
          DASH
          <span class="act-sub">SHIFT</span>
          <div id="dash-cd" class="cd-overlay"></div>
        </button>
        <button id="btn-slash" class="act-btn btn-slash" type="button">
          TEBAS
          <span class="act-sub">SPASI</span>
        </button>
      </div>
    </div>

    <!-- Title Screen Overlay -->
    <div id="title-overlay" class="overlay title-showcase">
      <div class="card">
        <div class="brand-row">
          <span class="brand-badge">⚔️ SEMUAIDE GITHUB</span>
          <span class="tier-pill" id="title-tier">Tier 2 · Bara Stabil</span>
        </div>
        <h1 class="title-main">KSATRIA BARA</h1>
        <p class="subtitle">
          Aksi dungeon roguelite 3D Third-Person di benteng obsidian. Tebas slime kristal, pemanah tulang, golem magma, dan Penjaga Bara dengan relik otomatis tanpa henti!
        </p>

        <div class="mode-grid" id="mode-grid">
          <button class="mode-btn active" data-mode="ekspedisi" type="button">
            <strong>Ekspedisi</strong>
            <span>5 Ruang · Seimbang</span>
          </button>
          <button class="mode-btn" data-mode="bara" type="button">
            <strong>Bara</strong>
            <span>5 Ruang · Sengit</span>
          </button>
          <button class="mode-btn" data-mode="santai" type="button">
            <strong>Santai</strong>
            <span>4 Ruang · Relaks</span>
          </button>
        </div>

        <button id="btn-start" class="primary-btn" type="button">MULAI EKSPEDISI 3D</button>

        <div class="secondary-row">
          <button id="btn-vault" class="sec-btn" type="button">📚 Pustaka (<span id="vault-count">0</span>/20)</button>
          <button id="btn-title-audio" class="sec-btn" type="button">🔊 Suara: Aktif</button>
        </div>

        <div class="hint-box">
          <strong>Kontrol:</strong> Analog Kiri / WASD untuk bergerak · <strong>TEBAS</strong> (Spasi/J) untuk tebasan pedang bara · <strong>DASH</strong> (Shift/K) lalu Tebas untuk serangan kritis <em>Dash-Slash</em>!
        </div>
      </div>
    </div>

    <!-- Reward / Post-Run Overlay -->
    <div id="reward-overlay" class="overlay hidden">
      <div class="card" id="reward-card"></div>
    </div>

    <!-- Book Vault & 6-Chapter Reader Overlay -->
    <div id="vault-overlay" class="overlay hidden">
      <div class="card" id="vault-card"></div>
    </div>
  </div>
`;

let save: AdaptiveSave = loadSave();
let selectedMode: ModeId = "ekspedisi";
let toastTimeout: number | null = null;
let lastRewardBook: BookEntry | null = null;

const hudEl = document.getElementById("hud")!;
const mobileControlsEl = document.getElementById("mobile-controls")!;
const titleOverlay = document.getElementById("title-overlay")!;
const rewardOverlay = document.getElementById("reward-overlay")!;
const rewardCard = document.getElementById("reward-card")!;
const vaultOverlay = document.getElementById("vault-overlay")!;
const vaultCard = document.getElementById("vault-card")!;
const bossBarEl = document.getElementById("boss-bar")!;
const toastEl = document.getElementById("toast-banner")!;

const hpText = document.getElementById("hp-text")!;
const hpFill = document.getElementById("hp-fill")!;
const roomText = document.getElementById("room-text")!;
const scoreText = document.getElementById("score-text")!;
const comboPill = document.getElementById("combo-pill")!;
const relicStrip = document.getElementById("relic-strip")!;
const dashCdEl = document.getElementById("dash-cd")!;
const bossLabel = document.getElementById("boss-label")!;
const bossHpNum = document.getElementById("boss-hp-num")!;
const bossFill = document.getElementById("boss-fill")!;
const titleTierEl = document.getElementById("title-tier")!;
const vaultCountEl = document.getElementById("vault-count")!;

function showToast(msg: string): void {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  if (toastTimeout) window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

function refreshTitleMeta(): void {
  const prof = difficultyFor(save.tier, selectedMode);
  titleTierEl.textContent = `Tier ${prof.tier} · ${prof.label}`;
  vaultCountEl.textContent = String(save.unlocked.length);
}

function updateHud(h: HudSnapshot): void {
  hpText.textContent = `HP ${h.hp}/${h.maxHp}`;
  hpFill.style.width = `${Math.max(0, Math.min(100, (h.hp / Math.max(1, h.maxHp)) * 100))}%`;
  roomText.textContent = `${h.room}/${h.totalRooms}`;
  scoreText.textContent = String(h.score);

  if (h.combo >= 2) {
    comboPill.style.display = "inline-flex";
    comboPill.textContent = `${h.combo}x COMBO`;
  } else {
    comboPill.style.display = "none";
  }

  dashCdEl.style.transform = `scaleY(${h.dashCooldownRatio.toFixed(3)})`;

  const chips: string[] = [];
  if (h.relics.orbit > 0) chips.push(`<span class="relic-chip">🔥 ${h.relics.orbit}</span>`);
  if (h.relics.frost > 0) chips.push(`<span class="relic-chip">❄️ ${h.relics.frost}</span>`);
  if (h.relics.thunder > 0) chips.push(`<span class="relic-chip">⚡ ${h.relics.thunder}</span>`);
  if (h.relics.vampire > 0) chips.push(`<span class="relic-chip">🩸 ${h.relics.vampire}</span>`);
  relicStrip.innerHTML = chips.join("");

  if (h.bossName) {
    bossBarEl.classList.remove("hidden");
    bossLabel.textContent = h.bossName;
    bossHpNum.textContent = `${h.bossHp}/${h.bossMaxHp}`;
    bossFill.style.width = `${Math.max(0, (h.bossHp / Math.max(1, h.bossMaxHp)) * 100)}%`;
  } else {
    bossBarEl.classList.add("hidden");
  }
}

function renderRewardOverlay(stats: RunStats, shiftReason: string, book: BookEntry): void {
  lastRewardBook = book;
  const isWin = stats.won;
  const mins = Math.floor(stats.elapsed / 60);
  const secs = Math.floor(stats.elapsed % 60).toString().padStart(2, "0");

  rewardCard.innerHTML = `
    <div class="brand-row">
      <span class="brand-badge">⚔️ SEMUAIDE GITHUB</span>
      <span class="tier-pill">Tier ${save.tier}</span>
    </div>
    <span class="result-badge ${isWin ? "win" : "loss"}">
      ${isWin ? "🏆 EKSPEDISI MENANG" : "🔥 GUGUR DI DUNGEON · HADIAH HIBURAN"}
    </span>
    <h2 class="title-main" style="font-size:23px">
      ${isWin ? "Penjaga Bara Ditaklukkan!" : "Bangkit Lagi, Ksatria!"}
    </h2>

    <div class="stat-grid">
      <div class="stat-cell"><small>Skor</small><strong>${stats.score}</strong></div>
      <div class="stat-cell"><small>Musuh</small><strong>${stats.kills}</strong></div>
      <div class="stat-cell"><small>Waktu</small><strong>${mins}:${secs}</strong></div>
    </div>

    <div class="shift-note">⚡ Adaptif: ${shiftReason}</div>

    <div class="reward-book-card">
      <img class="book-cover" src="${book.cover}" alt="${book.title}" loading="eager" />
      <div class="book-meta">
        <div class="book-tag">${isWin ? "📖 Buku Terbuka" : "🎁 Kartu Buku Hiburan"} · ${book.category}</div>
        <h3 class="book-title">${book.title}</h3>
        <div class="book-author">${book.author}</div>
        <div class="book-summary">${book.summary}</div>
      </div>
    </div>

    <button id="btn-read-reward" class="primary-btn" type="button">📖 BACA 6 BAB RINGKASAN</button>
    <div class="secondary-row">
      <button id="btn-retry" class="sec-btn" type="button">⚔️ Main Lagi</button>
      <button id="btn-back-title" class="sec-btn" type="button">🏠 Beranda</button>
    </div>
  `;

  hudEl.classList.add("hidden");
  mobileControlsEl.classList.add("hidden");
  bossBarEl.classList.add("hidden");
  rewardOverlay.classList.remove("hidden");

  document.getElementById("btn-read-reward")!.onclick = () => {
    if (lastRewardBook) openBookReader(lastRewardBook, true);
  };
  document.getElementById("btn-retry")!.onclick = () => {
    rewardOverlay.classList.add("hidden");
    startExpedition();
  };
  document.getElementById("btn-back-title")!.onclick = () => {
    rewardOverlay.classList.add("hidden");
    engine.stopToTitle();
    refreshTitleMeta();
    titleOverlay.classList.remove("hidden");
  };
}

function openVault(): void {
  const items = BOOKS.map((b) => {
    const unlocked = save.unlocked.includes(b.id);
    return `
      <button class="vault-item ${unlocked ? "unlocked" : "locked"}" data-book-id="${b.id}" type="button" ${unlocked ? "" : "disabled"}>
        <img class="vault-thumb" src="${b.cover}" alt="${b.title}" loading="lazy" />
        <strong>${unlocked ? b.title : `Buku Terkunci #${b.id}`}</strong>
        <small>${unlocked ? b.author : "Selesaikan atau mainkan ekspedisi"}</small>
      </button>
    `;
  }).join("");

  vaultCard.innerHTML = `
    <div class="vault-header">
      <div>
        <span class="brand-badge">📚 PUSTAKA KSATRIA BARA</span>
        <h2 class="title-main" style="font-size:21px;margin-top:6px">${save.unlocked.length}/20 Buku Terbuka</h2>
      </div>
      <button id="btn-close-vault" class="icon-btn" type="button">✕</button>
    </div>
    <div class="vault-grid">${items}</div>
  `;

  vaultOverlay.classList.remove("hidden");
  document.getElementById("btn-close-vault")!.onclick = () => {
    vaultOverlay.classList.add("hidden");
  };

  vaultCard.querySelectorAll<HTMLButtonElement>(".vault-item.unlocked").forEach((btn) => {
    btn.onclick = () => {
      const id = Number(btn.dataset.bookId);
      const found = BOOKS.find((b) => b.id === id);
      if (found) openBookReader(found, false);
    };
  });
}

function openBookReader(book: BookEntry, returnToReward: boolean): void {
  const chaptersHtml = book.chapters
    .map(
      (ch, idx) => `
      <div class="chapter-card">
        <h4>Bab ${idx + 1}: ${ch.title}</h4>
        <p>${ch.summary}</p>
        <div class="chapter-takeaway">✦ Intisari: ${ch.takeaway}</div>
      </div>
    `
    )
    .join("");

  vaultCard.innerHTML = `
    <div class="vault-header">
      <button id="btn-reader-back" class="sec-btn" type="button" style="padding:6px 10px">← Kembali</button>
      <span class="brand-badge">SEMUAIDE GITHUB</span>
    </div>
    <div class="reward-book-card">
      <img class="book-cover" src="${book.cover}" alt="${book.title}" />
      <div class="book-meta">
        <div class="book-tag">${book.category}</div>
        <h3 class="book-title">${book.title}</h3>
        <div class="book-author">${book.author}</div>
        <div class="book-summary" style="-webkit-line-clamp:unset">${book.summary}</div>
      </div>
    </div>
    <div class="chapter-list">${chaptersHtml}</div>
  `;

  vaultOverlay.classList.remove("hidden");
  document.getElementById("btn-reader-back")!.onclick = () => {
    if (returnToReward) {
      vaultOverlay.classList.add("hidden");
    } else {
      openVault();
    }
  };
}

const engine = new KsatriaBaraEngine(document.getElementById("webgl-host")!, {
  onHud: updateHud,
  onToast: showToast,
  onRunEnd: (stats) => {
    const res = applyRunResult(save, stats);
    save = res.save;
    const rewardId = pickRewardBook(save, !stats.won);
    save = unlockBook(save, rewardId);
    storeSave(save);
    const book = BOOKS.find((b) => b.id === rewardId) ?? BOOKS[0];
    renderRewardOverlay(stats, res.reason, book);
  },
});

function startExpedition(): void {
  audio.unlock();
  titleOverlay.classList.add("hidden");
  rewardOverlay.classList.add("hidden");
  vaultOverlay.classList.add("hidden");
  hudEl.classList.remove("hidden");
  mobileControlsEl.classList.remove("hidden");

  const prof = difficultyFor(save.tier, selectedMode);
  engine.startRun(selectedMode, prof);
}

// Mode selection
document.querySelectorAll<HTMLButtonElement>(".mode-btn").forEach((btn) => {
  btn.onclick = () => {
    selectedMode = btn.dataset.mode as ModeId;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    refreshTitleMeta();
  };
});

document.getElementById("btn-start")!.onclick = startExpedition;
document.getElementById("btn-vault")!.onclick = openVault;

const btnTitleAudio = document.getElementById("btn-title-audio")!;
const btnMute = document.getElementById("btn-mute")!;
const btnBgm = document.getElementById("btn-bgm")!;

function syncAudioLabels(): void {
  const muted = audio.isMuted();
  const bgmOn = audio.isBgmEnabled();
  btnMute.textContent = muted ? "🔇" : "🔊";
  btnTitleAudio.textContent = muted ? "🔇 Suara: Mati" : "🔊 Suara: Aktif";
  btnBgm.style.opacity = bgmOn ? "1" : "0.45";
}

btnTitleAudio.onclick = () => {
  audio.unlock();
  audio.toggleMute();
  syncAudioLabels();
};
btnMute.onclick = () => {
  audio.unlock();
  audio.toggleMute();
  syncAudioLabels();
};
btnBgm.onclick = () => {
  audio.unlock();
  audio.toggleBgm();
  syncAudioLabels();
};
document.getElementById("btn-menu")!.onclick = () => {
  engine.stopToTitle();
  hudEl.classList.add("hidden");
  mobileControlsEl.classList.add("hidden");
  bossBarEl.classList.add("hidden");
  refreshTitleMeta();
  titleOverlay.classList.remove("hidden");
};

// Virtual Thumbstick
const stickZone = document.getElementById("stick-zone")!;
const stickKnob = document.getElementById("stick-knob")!;
let stickPointerId: number | null = null;
let stickCenterX = 0;
let stickCenterY = 0;
const maxStickRadius = 38;

function updateStick(clientX: number, clientY: number): void {
  const dx = clientX - stickCenterX;
  const dy = clientY - stickCenterY;
  const dist = Math.hypot(dx, dy);
  const clamped = Math.min(maxStickRadius, dist);
  const ang = Math.atan2(dy, dx);
  const kx = Math.cos(ang) * clamped;
  const ky = Math.sin(ang) * clamped;
  stickKnob.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px)`;
  engine.setStick(kx / maxStickRadius, ky / maxStickRadius);
}

stickZone.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  stickPointerId = e.pointerId;
  stickZone.setPointerCapture(e.pointerId);
  const rect = stickZone.getBoundingClientRect();
  stickCenterX = rect.left + rect.width / 2;
  stickCenterY = rect.top + rect.height / 2;
  updateStick(e.clientX, e.clientY);
});

stickZone.addEventListener("pointermove", (e) => {
  if (e.pointerId !== stickPointerId) return;
  updateStick(e.clientX, e.clientY);
});

const resetStick = (e: PointerEvent) => {
  if (e.pointerId !== stickPointerId) return;
  stickPointerId = null;
  stickKnob.style.transform = "translate(0px, 0px)";
  engine.setStick(0, 0);
};
stickZone.addEventListener("pointerup", resetStick);
stickZone.addEventListener("pointercancel", resetStick);

// Action buttons (pointerdown for zero-latency mobile response)
const btnSlash = document.getElementById("btn-slash")!;
const btnDash = document.getElementById("btn-dash")!;

btnSlash.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  btnSlash.classList.add("pressed");
  engine.triggerSlash();
});
btnSlash.addEventListener("pointerup", () => btnSlash.classList.remove("pressed"));
btnSlash.addEventListener("pointercancel", () => btnSlash.classList.remove("pressed"));

btnDash.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  btnDash.classList.add("pressed");
  engine.triggerDash();
});
btnDash.addEventListener("pointerup", () => btnDash.classList.remove("pressed"));
btnDash.addEventListener("pointercancel", () => btnDash.classList.remove("pressed"));

// Expose clean hook for automated verification
(window as unknown as { __KSATRIA_BARA__?: unknown }).__KSATRIA_BARA__ = {
  engine,
  triggerSlash: () => engine.triggerSlash(),
  triggerDash: () => engine.triggerDash(),
  finishRun: (won: boolean) => engine.forceFinishForTest(won),
};

refreshTitleMeta();
syncAudioLabels();
