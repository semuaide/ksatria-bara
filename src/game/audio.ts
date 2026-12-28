class ChiptuneAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;
  private bgmEnabled = true;
  private bgmTimer: number | null = null;
  private bgmStep = 0;

  // D minor heroic 16-bit dungeon adventure motif (MIDI notes)
  private readonly leadNotes = [
    62, 0, 65, 69, 74, 0, 72, 69,
    70, 0, 69, 65, 67, 0, 64, 0,
    62, 0, 65, 69, 77, 0, 76, 74,
    72, 0, 70, 69, 69, 0, 0, 0,
  ];
  private readonly bassNotes = [
    38, 38, 45, 38, 38, 38, 45, 38,
    34, 34, 41, 34, 36, 36, 43, 36,
    38, 38, 45, 38, 41, 41, 48, 41,
    36, 36, 43, 36, 45, 45, 43, 40,
  ];

  public unlock(): void {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.32;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public isBgmEnabled(): boolean {
    return this.bgmEnabled;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.32, this.ctx.currentTime);
    }
    return this.muted;
  }

  public toggleBgm(): boolean {
    this.bgmEnabled = !this.bgmEnabled;
    if (!this.bgmEnabled) {
      this.stopBgm();
    } else {
      this.startBgm();
    }
    return this.bgmEnabled;
  }

  public startBgm(): void {
    if (!this.bgmEnabled || this.bgmTimer !== null) return;
    this.unlock();
    const stepMs = 155;
    this.bgmTimer = window.setInterval(() => {
      if (this.muted || !this.ctx || !this.masterGain || this.ctx.state !== "running") return;
      const idx = this.bgmStep % this.leadNotes.length;
      const lead = this.leadNotes[idx];
      const bass = this.bassNotes[idx];
      const now = this.ctx.currentTime;

      if (lead > 0) {
        this.playTone(this.midiToHz(lead), "square", 0.12, 0.08, now);
      }
      if (bass > 0) {
        this.playTone(this.midiToHz(bass), "triangle", 0.14, 0.13, now);
      }
      if (idx % 4 === 2) {
        this.playNoise(0.03, 0.035, 3200, now);
      }
      this.bgmStep += 1;
    }, stepMs);
  }

  public stopBgm(): void {
    if (this.bgmTimer !== null) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private midiToHz(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    volume: number,
    startTime?: number,
    endFreq?: number
  ): void {
    if (this.muted || !this.ctx || !this.masterGain) return;
    const now = startTime ?? this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  private playNoise(duration: number, volume: number, filterHz: number, startTime?: number): void {
    if (this.muted || !this.ctx || !this.masterGain) return;
    const now = startTime ?? this.ctx.currentTime;
    const sampleCount = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterHz, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
  }

  public sfxSlash(isDashSlash = false): void {
    this.unlock();
    if (isDashSlash) {
      this.playTone(540, "sawtooth", 0.14, 0.24, undefined, 160);
      this.playNoise(0.11, 0.2, 1800);
    } else {
      this.playTone(420, "square", 0.09, 0.18, undefined, 150);
      this.playNoise(0.07, 0.14, 2400);
    }
  }

  public sfxDash(): void {
    this.unlock();
    this.playTone(220, "triangle", 0.13, 0.22, undefined, 620);
    this.playNoise(0.12, 0.18, 900);
  }

  public sfxHit(crit = false): void {
    this.unlock();
    if (crit) {
      this.playTone(740, "square", 0.09, 0.24, undefined, 320);
      this.playTone(220, "sawtooth", 0.12, 0.22, undefined, 70);
    } else {
      this.playTone(280, "square", 0.07, 0.18, undefined, 95);
    }
  }

  public sfxHurt(): void {
    this.unlock();
    this.playTone(190, "sawtooth", 0.18, 0.28, undefined, 65);
    this.playNoise(0.14, 0.2, 480);
  }

  public sfxCoin(isGem = false): void {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (isGem) {
      this.playTone(880, "square", 0.07, 0.16, now);
      this.playTone(1174, "square", 0.09, 0.16, now + 0.06);
      this.playTone(1568, "square", 0.12, 0.16, now + 0.12);
    } else {
      this.playTone(987, "square", 0.06, 0.14, now);
      this.playTone(1318, "square", 0.09, 0.14, now + 0.05);
    }
  }

  public sfxRelic(): void {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [523, 659, 784, 1046].forEach((f, i) => {
      this.playTone(f, "square", 0.1, 0.18, now + i * 0.065);
    });
  }

  public sfxChest(): void {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [440, 554, 659, 880, 1108].forEach((f, i) => {
      this.playTone(f, "triangle", 0.12, 0.22, now + i * 0.06);
    });
  }

  public sfxBossRoar(): void {
    this.unlock();
    this.playTone(130, "sawtooth", 0.45, 0.28, undefined, 55);
    this.playNoise(0.38, 0.22, 320);
  }

  public sfxRoomClear(): void {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [587, 740, 880, 1174].forEach((f, i) => {
      this.playTone(f, "square", 0.13, 0.2, now + i * 0.08);
    });
  }

  public sfxVictory(): void {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [523, 659, 784, 1046, 987, 1046, 1318].forEach((f, i) => {
      this.playTone(f, "square", 0.16, 0.2, now + i * 0.1);
    });
  }

  public sfxDefeat(): void {
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [392, 349, 311, 261].forEach((f, i) => {
      this.playTone(f, "sawtooth", 0.2, 0.2, now + i * 0.14);
    });
  }
}

export const audio = new ChiptuneAudio();
