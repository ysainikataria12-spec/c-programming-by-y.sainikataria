// Zero-dependency Web Audio API procedural tactile sound synthesizer
// Full-scale normalized paper foley + async AudioContext unlock so every flip sounds crisp & immediate.

export type MeditationMode =
  | 'off'
  | 'rain-birds'
  | 'forest-wildlife'
  | 'gentle-rain'
  | 'zen-bowl'
  | 'punjabi-vibe'
  | 'indian-lofi'
  | 'vice-city-synth';

export const MEDITATION_LABELS: Record<MeditationMode, string> = {
  off: 'Audio Off',
  'rain-birds': 'Rain & Morning Birds',
  'forest-wildlife': 'Forest Wildlife & Breeze',
  'gentle-rain': 'Gentle Study Rain',
  'zen-bowl': '432Hz Zen Bowl',
  'punjabi-vibe': 'Desi Tumbi & Bass Beat',
  'indian-lofi': 'Indian Sitar Lo-Fi',
  'vice-city-synth': 'GTA-6 Vice Synthwave',
};

class TactileSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private masterGain: GainNode | null = null;
  private muted: boolean = false;
  // Ambient Meditation Soundscape state
  private meditationMode: MeditationMode = 'off';
  private ambientGain: GainNode | null = null;
  private ambientSources: Array<{ stop: () => void }> = [];
  private wildlifeTimer: number | null = null;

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

  /* ==========================================================================
   * PROCEDURAL NATURE & MEDITATION SOUNDSCAPE (Rain, Birds, Wildlife, Zen Bowl)
   * Triggered by clicking/tapping the colourful YS logo on any page!
   * ========================================================================== */

  public getMeditationMode(): MeditationMode {
    return this.meditationMode;
  }

  public stopMeditation(): void {
    this.meditationMode = 'off';
    if (this.wildlifeTimer !== null) {
      window.clearInterval(this.wildlifeTimer);
      this.wildlifeTimer = null;
    }
    if (this.ambientGain && this.ctx) {
      try {
        this.ambientGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.18);
      } catch {
        // ignore
      }
    }
    const oldSources = this.ambientSources;
    this.ambientSources = [];
    window.setTimeout(() => {
      oldSources.forEach((s) => {
        try {
          s.stop();
        } catch {
          // ignore
        }
      });
    }, 450);
  }

  private playBirdChirp(ctx: AudioContext, dest: AudioNode): void {
    const now = ctx.currentTime;
    const baseFreq = 2200 + Math.random() * 1400;
    const chirps = Math.random() > 0.4 ? 2 : 3;

    for (let i = 0; i < chirps; i++) {
      const start = now + i * (0.11 + Math.random() * 0.05);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq, start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.28 + Math.random() * 0.18), start + 0.045);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.88, start + 0.095);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.055, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.1);

      osc.connect(gain);
      gain.connect(dest);
      osc.start(start);
      osc.stop(start + 0.11);
    }
  }

  private playOwlOrWildlifeCall(ctx: AudioContext, dest: AudioNode): void {
    const now = ctx.currentTime;
    if (Math.random() > 0.45) {
      // Soft distant forest owl "hoo-hooo"
      [0, 0.34].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const f = idx === 0 ? 410 : 370;
        osc.frequency.setValueAtTime(f, now + offset);
        osc.frequency.exponentialRampToValueAtTime(f * 0.9, now + offset + (idx === 0 ? 0.22 : 0.48));
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.linearRampToValueAtTime(0.045, now + offset + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + (idx === 0 ? 0.24 : 0.5));
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now + offset);
        osc.stop(now + offset + 0.55);
      });
    } else {
      // Gentle evening cricket trill
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(4150 + Math.random() * 250, now);
      gain.gain.setValueAtTime(0.0001, now);
      for (let k = 0; k < 5; k++) {
        gain.gain.linearRampToValueAtTime(0.014, now + k * 0.07 + 0.02);
        gain.gain.linearRampToValueAtTime(0.001, now + k * 0.07 + 0.06);
      }
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.4);
    }
  }

  public startMeditation(mode: MeditationMode): void {
    if (mode === 'off') {
      this.stopMeditation();
      return;
    }

    this.stopMeditation();
    this.meditationMode = mode;

    this.runWithAudio((ctx, dest, noiseBuf) => {
      const amb = ctx.createGain();
      amb.gain.setValueAtTime(0.0001, ctx.currentTime);
      amb.gain.linearRampToValueAtTime(0.38, ctx.currentTime + 0.8);
      amb.connect(dest);
      this.ambientGain = amb;

      if (mode === 'rain-birds' || mode === 'gentle-rain' || mode === 'forest-wildlife') {
        // Looping soft rain / forest breeze bed
        const rainSrc = ctx.createBufferSource();
        rainSrc.buffer = noiseBuf;
        rainSrc.loop = true;

        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = mode === 'forest-wildlife' ? 520 : 1250;

        const hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = mode === 'forest-wildlife' ? 140 : 280;

        const bedGain = ctx.createGain();
        bedGain.gain.value = mode === 'gentle-rain' ? 0.46 : 0.3;

        rainSrc.connect(hp);
        hp.connect(lp);
        lp.connect(bedGain);
        bedGain.connect(amb);
        rainSrc.start();
        this.ambientSources.push(rainSrc);
      }

      if (mode === 'zen-bowl') {
        // Warm 432Hz + 216Hz harmonic singing bowl meditation pad
        [216, 432, 648].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = freq;
          g.gain.value = idx === 0 ? 0.14 : idx === 1 ? 0.1 : 0.04;
          osc.connect(g);
          g.connect(amb);
          osc.start();
          this.ambientSources.push(osc);
        });
      }

      // Immediate soothing cue + periodic birds / wildlife calls
      if (mode === 'rain-birds') {
        this.playBirdChirp(ctx, amb);
        this.wildlifeTimer = window.setInterval(() => {
          if (this.meditationMode === 'rain-birds' && this.ctx && this.ambientGain) {
            this.playBirdChirp(this.ctx, this.ambientGain);
          }
        }, 3200);
      } else if (mode === 'forest-wildlife') {
        this.playOwlOrWildlifeCall(ctx, amb);
        this.wildlifeTimer = window.setInterval(() => {
          if (this.meditationMode === 'forest-wildlife' && this.ctx && this.ambientGain) {
            if (Math.random() > 0.5) {
              this.playBirdChirp(this.ctx, this.ambientGain);
            } else {
              this.playOwlOrWildlifeCall(this.ctx, this.ambientGain);
            }
          }
        }, 3600);
      } else if (mode === 'punjabi-vibe') {
        // Punchy Desi Tumbi + 808 Bass Beat (Karan Aujla / Punjabi Hip-Hop inspired groove, ~96 BPM)
        const riff = [293.66, 349.23, 392.0, 440.0, 392.0, 349.23, 329.63, 293.66]; // D minor pentatonic tumbi
        let step = 0;
        const playStep = () => {
          if (this.meditationMode !== 'punjabi-vibe' || !this.ctx || !this.ambientGain) return;
          const t = this.ctx.currentTime;
          // 1. Tumbi plucked synth
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sawtooth';
          const lp = this.ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(1900, t);
          lp.frequency.exponentialRampToValueAtTime(420, t + 0.16);
          osc.frequency.setValueAtTime(riff[step % riff.length], t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(0.14, t + 0.01);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
          osc.connect(lp); lp.connect(g); g.connect(this.ambientGain);
          osc.start(t); osc.stop(t + 0.24);

          // 2. Deep 808 kick on beats 0, 3, 4
          if (step % 8 === 0 || step % 8 === 3 || step % 8 === 4) {
            const kick = this.ctx.createOscillator();
            const kg = this.ctx.createGain();
            kick.type = 'sine';
            kick.frequency.setValueAtTime(118, t);
            kick.frequency.exponentialRampToValueAtTime(38, t + 0.15);
            kg.gain.setValueAtTime(0.32, t);
            kg.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
            kick.connect(kg); kg.connect(this.ambientGain);
            kick.start(t); kick.stop(t + 0.22);
          }

          // 3. Crisp clap/snap on beats 2, 6
          if ((step % 8 === 2 || step % 8 === 6) && this.noiseBuffer) {
            const sn = this.ctx.createBufferSource();
            sn.buffer = this.noiseBuffer;
            const hp = this.ctx.createBiquadFilter();
            hp.type = 'highpass'; hp.frequency.value = 1600;
            const sg = this.ctx.createGain();
            sg.gain.setValueAtTime(0.16, t);
            sg.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
            sn.connect(hp); hp.connect(sg); sg.connect(this.ambientGain);
            sn.start(t, 0.1, 0.1);
          }
          step++;
        };
        playStep();
        this.wildlifeTimer = window.setInterval(playStep, 310);
      } else if (mode === 'indian-lofi') {
        // Chill Indian Lo-Fi Sitar / Raag Bhupali Pentatonic Melody + Warm Tanpura Drone
        const drone = ctx.createOscillator();
        const dg = ctx.createGain();
        drone.type = 'triangle';
        drone.frequency.value = 130.81; // C3 Tanpura Sa
        dg.gain.value = 0.09;
        drone.connect(dg); dg.connect(amb);
        drone.start();
        this.ambientSources.push(drone);

        const raag = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0];
        let step = 0;
        const playSitar = () => {
          if (this.meditationMode !== 'indian-lofi' || !this.ctx || !this.ambientGain) return;
          const t = this.ctx.currentTime;
          const note = raag[(step + (step % 3 === 0 ? 2 : 0)) % raag.length];
          const osc = this.ctx.createOscillator();
          const bp = this.ctx.createBiquadFilter();
          const g = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(note * 0.99, t);
          osc.frequency.exponentialRampToValueAtTime(note, t + 0.06);
          bp.type = 'bandpass'; bp.frequency.value = note * 2.2; bp.Q.value = 1.8;
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(0.16, t + 0.025);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
          osc.connect(bp); bp.connect(g); g.connect(this.ambientGain);
          osc.start(t); osc.stop(t + 0.55);
          step++;
        };
        playSitar();
        this.wildlifeTimer = window.setInterval(playSitar, 520);
      } else if (mode === 'vice-city-synth') {
        // GTA-6 / Vice City 80s Neon Synthwave Theme Groove (~108 BPM)
        const bassline = [110.0, 110.0, 130.81, 130.81, 87.31, 87.31, 98.0, 98.0]; // A-C-F-G synthwave progression
        const lead = [440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 440.0];
        let step = 0;
        const playSynth = () => {
          if (this.meditationMode !== 'vice-city-synth' || !this.ctx || !this.ambientGain) return;
          const t = this.ctx.currentTime;
          // 1. Pulsing analog sawtooth bass
          const bOsc = this.ctx.createOscillator();
          const bLp = this.ctx.createBiquadFilter();
          const bG = this.ctx.createGain();
          bOsc.type = 'sawtooth';
          bOsc.frequency.value = bassline[Math.floor(step / 2) % bassline.length];
          bLp.type = 'lowpass'; bLp.frequency.setValueAtTime(680, t);
          bLp.frequency.exponentialRampToValueAtTime(220, t + 0.22);
          bG.gain.setValueAtTime(0.16, t);
          bG.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
          bOsc.connect(bLp); bLp.connect(bG); bG.connect(this.ambientGain);
          bOsc.start(t); bOsc.stop(t + 0.25);

          // 2. Retro neon lead arpeggio on alternating steps
          if (step % 2 === 0) {
            const lOsc = this.ctx.createOscillator();
            const lG = this.ctx.createGain();
            lOsc.type = 'square';
            const lLp = this.ctx.createBiquadFilter();
            lLp.type = 'lowpass'; lLp.frequency.value = 1800;
            lOsc.frequency.value = lead[(step / 2) % lead.length];
            lG.gain.setValueAtTime(0.001, t);
            lG.gain.linearRampToValueAtTime(0.075, t + 0.02);
            lG.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
            lOsc.connect(lLp); lLp.connect(lG); lG.connect(this.ambientGain);
            lOsc.start(t); lOsc.stop(t + 0.4);
          }

          // 3. Punchy 80s kick on even steps
          if (step % 2 === 0) {
            const k = this.ctx.createOscillator();
            const kg = this.ctx.createGain();
            k.type = 'sine';
            k.frequency.setValueAtTime(130, t);
            k.frequency.exponentialRampToValueAtTime(42, t + 0.12);
            kg.gain.setValueAtTime(0.24, t);
            kg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
            k.connect(kg); kg.connect(this.ambientGain);
            k.start(t); k.stop(t + 0.18);
          }
          step++;
        };
        playSynth();
        this.wildlifeTimer = window.setInterval(playSynth, 275);
      }
    });
  }
}

export const soundEngine = new TactileSoundEngine();
