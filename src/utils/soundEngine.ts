// Zero-dependency Web Audio API procedural tactile sound synthesizer
// Full-scale normalized paper foley + async AudioContext unlock so every flip sounds crisp & immediate.

class TactileSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private masterGain: GainNode | null = null;
  private muted: boolean = false;

  private initContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Master compressor + gain to keep tactile foley clear, punchy, and clip-free
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -10;
      compressor.knee.value = 12;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.12;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.85;

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }

    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 1.4);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);

      // Warm pink-tinted paper noise normalized to full [-0.85, +0.85] headroom
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      let peak = 0.001;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        const val = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        b6 = white * 0.115926;
        data[i] = val;
        const abs = Math.abs(val);
        if (abs > peak) peak = abs;
      }
      const norm = 0.85 / peak;
      for (let i = 0; i < length; i++) {
        data[i] *= norm;
      }
      this.noiseBuffer = buffer;
    }

    return this.ctx;
  }

  /**
   * Call on first user pointerdown/keydown so AudioContext is already running before clicks fire.
   */
  public unlock(): void {
    const ctx = this.initContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  private runWithAudio(fn: (ctx: AudioContext, dest: AudioNode, noise: AudioBuffer) => void): void {
    if (this.muted) return;
    const ctx = this.initContext();
    if (!ctx || !this.masterGain || !this.noiseBuffer) return;

    const dest = this.masterGain;
    const noise = this.noiseBuffer;

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(() => {
          if (!this.muted) fn(ctx, dest, noise);
        })
        .catch(() => {});
      return;
    }

    fn(ctx, dest, noise);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.015);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  /**
   * Warm leather hardcover thud + thick book-sheaf air whoosh
   */
  public playCoverThud(opening: boolean): void {
    this.runWithAudio((ctx, dest, noiseBuf) => {
      const now = ctx.currentTime;

      // 1. Deep muffled leather cover thump
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const thudGain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(opening ? 105 : 88, now);
      osc.frequency.exponentialRampToValueAtTime(opening ? 44 : 32, now + 0.16);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(240, now);

      thudGain.gain.setValueAtTime(0.001, now);
      thudGain.gain.linearRampToValueAtTime(opening ? 0.42 : 0.52, now + 0.012);
      thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(lp);
      lp.connect(thudGain);
      thudGain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.24);

      // 2. Leather-on-paper air whoosh
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.playbackRate.value = opening ? 1.08 : 0.92;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 1.25;
      bp.frequency.setValueAtTime(opening ? 620 : 1050, now);
      bp.frequency.exponentialRampToValueAtTime(opening ? 1480 : 480, now + 0.24);

      const whooshGain = ctx.createGain();
      whooshGain.gain.setValueAtTime(0.001, now);
      whooshGain.gain.linearRampToValueAtTime(0.32, now + 0.045);
      whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      src.connect(bp);
      bp.connect(whooshGain);
      whooshGain.connect(dest);
      src.start(now, Math.random() * 0.35, 0.3);
    });
  }

  /**
   * Realistic two-stage paper page flip: soft edge lift + airy paper sweep
   */
  public playPageFlip(direction: 'forward' | 'backward' = 'forward'): void {
    this.runWithAudio((ctx, dest, noiseBuf) => {
      const now = ctx.currentTime;
      const jitter = 0.94 + Math.random() * 0.14;

      // Stage 1: Dry crisp fingertip paper-edge snap (matches original recording foley)
      const snap = ctx.createBufferSource();
      snap.buffer = noiseBuf;
      snap.playbackRate.value = 1.65 * jitter;

      const snapBp = ctx.createBiquadFilter();
      snapBp.type = 'bandpass';
      snapBp.Q.value = 1.4;
      snapBp.frequency.setValueAtTime(direction === 'forward' ? 2400 : 2100, now);

      const snapGain = ctx.createGain();
      snapGain.gain.setValueAtTime(0.001, now);
      snapGain.gain.linearRampToValueAtTime(0.32, now + 0.008);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      snap.connect(snapBp);
      snapBp.connect(snapGain);
      snapGain.connect(dest);
      snap.start(now, Math.random() * 0.4, 0.06);

      // Stage 2: Tight dry paper-page settle (~150ms, crisp and tactile)
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.playbackRate.setValueAtTime((direction === 'forward' ? 1.15 : 1.02) * jitter, now);

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(480, now);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.35, now);

      if (direction === 'forward') {
        bp.frequency.setValueAtTime(1100 * jitter, now + 0.01);
        bp.frequency.exponentialRampToValueAtTime(2350 * jitter, now + 0.085);
        bp.frequency.exponentialRampToValueAtTime(1050 * jitter, now + 0.16);
      } else {
        bp.frequency.setValueAtTime(1950 * jitter, now + 0.01);
        bp.frequency.exponentialRampToValueAtTime(1220 * jitter, now + 0.085);
        bp.frequency.exponentialRampToValueAtTime(760 * jitter, now + 0.16);
      }

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + 0.01);
      gain.gain.linearRampToValueAtTime(0.38, now + 0.042);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

      src.connect(hp);
      hp.connect(bp);
      bp.connect(gain);
      gain.connect(dest);

      src.start(now + 0.01, Math.random() * 0.45, 0.19);
    });
  }

  /**
   * Crisp cardstock fold/unfold crease crinkle for gatefold & postcard flaps
   */
  public playPaperCrease(unfolding: boolean = true): void {
    this.runWithAudio((ctx, dest, noiseBuf) => {
      const now = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.playbackRate.value = unfolding ? 1.32 : 1.15;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1250, now);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(2.2, now);
      bp.frequency.setValueAtTime(unfolding ? 2100 : 2800, now);
      bp.frequency.exponentialRampToValueAtTime(unfolding ? 3400 : 1650, now + 0.15);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.36, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.07);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.095);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

      src.connect(hp);
      hp.connect(bp);
      bp.connect(gain);
      gain.connect(dest);

      src.start(now, Math.random() * 0.5, 0.21);
    });
  }

  /**
   * Tactile vinyl sticker / utility button soft pop
   */
  public playStickerTap(): void {
    this.runWithAudio((ctx, dest) => {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(310, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.042);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(now);
      osc.stop(now + 0.07);
    });
  }
}

export const soundEngine = new TactileSoundEngine();
