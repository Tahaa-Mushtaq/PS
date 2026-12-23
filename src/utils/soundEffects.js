// ==========================================================================
// 8-Bit Retro Web Audio API Sound Generator & State Manager
// Zero external assets - synthesized pure retro wave oscillators
// ==========================================================================

class RetroSoundManager {
  constructor() {
    this.enabled = true;
    this.audioCtx = null;
    this.initUserGestureUnlock();
  }

  initUserGestureUnlock() {
    if (typeof window === 'undefined') return;
    const unlock = () => {
      try {
        const ctx = this.getAudioContext();
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
      } catch (e) {}
    };
    ['click', 'keydown', 'touchstart', 'pointerdown', 'scroll', 'wheel', 'mousemove'].forEach((evt) => {
      window.addEventListener(evt, unlock, { once: true, passive: true });
    });
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  isSoundEnabled() {
    return true;
  }

  playBeep(freq = 440, duration = 0.05, type = 'square', gainVal = 0.05) {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (err) {
      // AudioContext autoplay restrictions catch
    }
  }

  // 1. Button / Tab Click Sound
  playClick() {
    this.playBeep(600, 0.04, 'square', 0.04);
  }

  // 2. Window Close Sound (Descending pitch)
  playWindowClose() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {}
  }

  // 3. Window Maximize / Modal Open (Retro Ascending Arpeggio)
  playWindowMaximize() {
    const notes = [300, 450, 600, 750];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playBeep(freq, 0.05, 'square', 0.04);
      }, idx * 45);
    });
  }

  // 4. Window Minimize (Short low bleep)
  playWindowMinimize() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(180, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {}
  }

  // 5. Theme Toggle Chime (Up/Down Dual Note)
  playThemeToggle(isDark) {
    const notes = isDark ? [400, 250] : [250, 500];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playBeep(freq, 0.07, 'triangle', 0.06);
      }, idx * 60);
    });
  }

  // 6. Subtle Hover Sound
  playHover() {
    this.playBeep(800, 0.015, 'sine', 0.015);
  }

  // 7. Authentic 8-Bit Retro Typewriter Keystroke Sound
  // Punchy square wave chirp with frequency sweep and subtle pitch variance (classic arcade/RPG dialogue crawl)
  playTypewriterKey() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
        return;
      }
      if (ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Classic 8-bit text crawl: crisp square wave sweeping rapidly downward
      const baseFreq = 940 + Math.random() * 180;
      osc.type = 'square';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.022);

      // Snappy retro envelope
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.022);
    } catch (e) {
      // AudioContext catch
    }
  }

  // 8. Authentic 8-Bit Retro Backspace / Deletion Sound
  // Lower-register descending square blip for distinct rewind/erasing tactile feedback
  playBackspaceKey() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
        return;
      }
      if (ctx.state !== 'running') return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Lower pitch descending blip for deletion feedback
      const baseFreq = 480 + Math.random() * 70;
      osc.type = 'square';
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.018);

      // Calibrated envelope for fast backspacing without harshness
      gain.gain.setValueAtTime(0.028, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.018);
    } catch (e) {
      // AudioContext catch
    }
  }
}

export const retroSound = new RetroSoundManager();
