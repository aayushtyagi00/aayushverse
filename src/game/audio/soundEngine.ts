'use client';

/**
 * Pure procedural Web Audio API engine.
 * Synthesizes ambient futuristic pad music, gentle wind/water ambience,
 * footsteps, portal chimes, UI sounds, and collectible sparkles locally —
 * zero copyrighted audio files or fragile external URLs.
 */
class AayushverseSoundEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private envGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private started = false;

  private musicVolume = 0.4;
  private envVolume = 0.35;
  private sfxVolume = 0.65;
  private muted = false;
  private padTimer: ReturnType<typeof setInterval> | null = null;
  private chordIdx = 0;

  public unlock() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.envGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.envGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.applyGains();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.started && this.ctx) {
      this.started = true;
      this.startAmbience();
      this.startMusicPad();
    }
  }

  public setVolumes(music: number, env: number, sfx: number, muted: boolean) {
    this.musicVolume = Math.max(0, Math.min(1, music));
    this.envVolume = Math.max(0, Math.min(1, env));
    this.sfxVolume = Math.max(0, Math.min(1, sfx));
    this.muted = muted;
    this.applyGains();
  }

  private applyGains() {
    if (!this.ctx || !this.masterGain || !this.musicGain || !this.envGain || !this.sfxGain) {
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.9, now, 0.08);
    this.musicGain.gain.setTargetAtTime(this.musicVolume * 0.25, now, 0.12);
    this.envGain.gain.setTargetAtTime(this.envVolume * 0.16, now, 0.15);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume * 0.38, now, 0.06);
  }

  private startAmbience() {
    if (!this.ctx || !this.envGain) return;
    // Soft filtered pink-ish noise for airy breeze & distant water
    const bufferSize = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.01) * 0.45;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.7;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    src.connect(filter);
    filter.connect(this.envGain);
    src.start();
  }

  private startMusicPad() {
    const chords = [
      [130.81, 196.0, 246.94, 293.66], // Cmaj9
      [110.0, 164.81, 220.0, 261.63],  // Am7
      [146.83, 220.0, 261.63, 329.63], // Dm9
      [123.47, 196.0, 246.94, 293.66], // G/B
    ];

    const triggerChord = () => {
      if (!this.ctx || !this.musicGain || this.muted || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;
      const freqs = chords[this.chordIdx % chords.length];
      this.chordIdx++;

      freqs.forEach((freq, i) => {
        if (!this.ctx || !this.musicGain) return;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const env = this.ctx.createGain();

        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = (i - 1.5) * 3.5;

        filter.type = 'lowpass';
        filter.frequency.value = 720;

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(i === 0 ? 0.24 : 0.12, now + 2.2);
        env.gain.exponentialRampToValueAtTime(0.0008, now + 7.2);

        osc.connect(filter);
        filter.connect(env);
        env.connect(this.musicGain);

        osc.start(now);
        osc.stop(now + 7.4);
      });
    };

    triggerChord();
    this.padTimer = setInterval(triggerChord, 6800);
  }

  public playFootstep(sprinting: boolean) {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'triangle';
    const base = sprinting ? 115 : 88;
    osc.frequency.setValueAtTime(base + Math.random() * 18, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.06);
    env.gain.setValueAtTime(sprinting ? 0.16 : 0.1, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.075);
  }

  public playUiClick() {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.045);
    env.gain.setValueAtTime(0.16, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  public playPanelOpen() {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    [420, 630].forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      env.gain.setValueAtTime(0.001, now + i * 0.04);
      env.gain.linearRampToValueAtTime(0.14, now + i * 0.04 + 0.02);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.18);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.2);
    });
  }

  public playPortalTravel() {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sawtooth';
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.45);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.9);
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.55);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.25);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
    osc.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.95);
  }

  public playCollectible() {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = freq;
      const t = now + i * 0.055;
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.18, t + 0.015);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  public playMissionComplete() {
    if (!this.ctx || !this.sfxGain || this.muted || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    [392.0, 523.25, 659.25, 783.99].forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t = now + i * 0.07;
      env.gain.setValueAtTime(0.001, t);
      env.gain.linearRampToValueAtTime(0.22, t + 0.03);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  public dispose() {
    if (this.padTimer) clearInterval(this.padTimer);
    this.ctx?.close().catch(() => {});
  }
}

export const soundEngine = new AayushverseSoundEngine();
