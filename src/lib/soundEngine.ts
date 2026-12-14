// Motor de Música (Domínio Público) e Efeitos Sonoros via Web Audio API
// Zero arquivos externos, latência zero no celular e desktop, 100% offline.

export type PublicDomainTrack = "entertainer" | "weasel" | "cancan" | "twinkle";

interface NoteStep {
  freq: number; // Hz (0 = pausa)
  beats: number;
}

// Notas musicais em Hz
const N: Record<string, number> = {
  R: 0,
  C4: 261.63,
  D4: 293.66,
  Ds4: 311.13,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  Ds5: 622.25,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
};

// Melodias clássicas de Domínio Público
const TRACKS: Record<
  PublicDomainTrack,
  { title: string; credit: string; bpm: number; notes: NoteStep[] }
> = {
  // Scott Joplin (1902) — Domínio Público
  entertainer: {
    title: "The Entertainer",
    credit: "Scott Joplin (1902 • Domínio Público)",
    bpm: 155,
    notes: [
      { freq: N.D5, beats: 0.5 },
      { freq: N.Ds5, beats: 0.5 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.C6, beats: 1 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.C6, beats: 1 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.C6, beats: 1.5 },
      { freq: N.R, beats: 0.5 },
      { freq: N.C6, beats: 0.5 },
      { freq: N.D5, beats: 0.5 },
      { freq: N.Ds5, beats: 0.5 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.C6, beats: 0.5 },
      { freq: N.D5, beats: 0.5 },
      { freq: N.E5, beats: 1 },
      { freq: N.B4, beats: 0.5 },
      { freq: N.D5, beats: 1 },
      { freq: N.C5, beats: 1.5 },
      { freq: N.R, beats: 1 },
    ],
  },
  // Pop Goes the Weasel (Tradicional séc. XVIII) — Domínio Público
  weasel: {
    title: "Pop Goes the Weasel",
    credit: "Tradicional (Séc. XVIII • Domínio Público)",
    bpm: 150,
    notes: [
      { freq: N.C5, beats: 1 },
      { freq: N.C5, beats: 0.5 },
      { freq: N.D5, beats: 1 },
      { freq: N.D5, beats: 0.5 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.G5, beats: 0.5 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.C5, beats: 1 },
      { freq: N.G4, beats: 0.5 },
      { freq: N.C5, beats: 1 },
      { freq: N.C5, beats: 0.5 },
      { freq: N.D5, beats: 1 },
      { freq: N.F5, beats: 0.5 },
      { freq: N.E5, beats: 1.5 },
      { freq: N.C5, beats: 1 },
      { freq: N.R, beats: 0.5 },
      { freq: N.A5, beats: 1 },
      { freq: N.R, beats: 0.5 },
      { freq: N.D5, beats: 0.5 },
      { freq: N.F5, beats: 0.5 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.C5, beats: 1.5 },
      { freq: N.R, beats: 1 },
    ],
  },
  // Jacques Offenbach (1858) — Domínio Público
  cancan: {
    title: "Can-Can (Orpheus)",
    credit: "J. Offenbach (1858 • Domínio Público)",
    bpm: 165,
    notes: [
      { freq: N.G4, beats: 1 },
      { freq: N.G4, beats: 1 },
      { freq: N.A4, beats: 0.5 },
      { freq: N.C5, beats: 0.5 },
      { freq: N.B4, beats: 0.5 },
      { freq: N.A4, beats: 0.5 },
      { freq: N.D5, beats: 1 },
      { freq: N.D5, beats: 1 },
      { freq: N.D5, beats: 0.5 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.B4, beats: 0.5 },
      { freq: N.C5, beats: 0.5 },
      { freq: N.A4, beats: 1 },
      { freq: N.A4, beats: 1 },
      { freq: N.A4, beats: 0.5 },
      { freq: N.C5, beats: 0.5 },
      { freq: N.B4, beats: 0.5 },
      { freq: N.A4, beats: 0.5 },
      { freq: N.G4, beats: 0.5 },
      { freq: N.G5, beats: 0.5 },
      { freq: N.F5, beats: 0.5 },
      { freq: N.E5, beats: 0.5 },
      { freq: N.D5, beats: 0.5 },
      { freq: N.C5, beats: 0.5 },
      { freq: N.B4, beats: 0.5 },
      { freq: N.A4, beats: 0.5 },
    ],
  },
  // Twinkle, Twinkle, Little Star (Tradicional 1761) — Domínio Público
  twinkle: {
    title: "Brilha, Brilha Estrelinha",
    credit: "Tradicional (1761 • Domínio Público)",
    bpm: 120,
    notes: [
      { freq: N.C5, beats: 1 },
      { freq: N.C5, beats: 1 },
      { freq: N.G5, beats: 1 },
      { freq: N.G5, beats: 1 },
      { freq: N.A5, beats: 1 },
      { freq: N.A5, beats: 1 },
      { freq: N.G5, beats: 2 },
      { freq: N.F5, beats: 1 },
      { freq: N.F5, beats: 1 },
      { freq: N.E5, beats: 1 },
      { freq: N.E5, beats: 1 },
      { freq: N.D5, beats: 1 },
      { freq: N.D5, beats: 1 },
      { freq: N.C5, beats: 2 },
      { freq: N.R, beats: 1 },
    ],
  },
};

export function getTrackInfo(track: PublicDomainTrack) {
  return TRACKS[track];
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: ReturnType<typeof setTimeout> | null = null;
  private currentTrack: PublicDomainTrack | null = null;
  private stepIndex = 0;
  public musicEnabled = true;
  public sfxEnabled = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    volume: number,
    type: OscillatorType = "triangle",
    delaySec = 0
  ) {
    if (freq <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Envelope suave (estilo marimba / caixinha de música)
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public startMusic(track: PublicDomainTrack) {
    this.stopMusic();
    this.currentTrack = track;
    this.stepIndex = 0;
    if (!this.musicEnabled) return;
    this.scheduleNextNote();
  }

  private scheduleNextNote() {
    if (!this.musicEnabled || !this.currentTrack) return;
    const trackData = TRACKS[this.currentTrack];
    const step = trackData.notes[this.stepIndex % trackData.notes.length];
    const beatMs = (60 / trackData.bpm) * 1000;
    const durMs = step.beats * beatMs;

    if (step.freq > 0) {
      this.playTone(step.freq, (durMs / 1000) * 0.85, 0.055, "triangle");
    }

    this.stepIndex = (this.stepIndex + 1) % trackData.notes.length;
    this.musicTimer = setTimeout(() => this.scheduleNextNote(), durMs);
  }

  public stopMusic() {
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  /** Para a música e esquece a faixa (ligar "Música" depois não a retoma). */
  public clearTrack() {
    this.stopMusic();
    this.currentTrack = null;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopMusic();
    } else if (this.currentTrack) {
      this.startMusic(this.currentTrack);
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public playHit(combo = 1) {
    if (!this.sfxEnabled) return;
    const scale = [N.C5, N.D5, N.E5, N.G5, N.A5, N.C6];
    const base = scale[Math.min(Math.max(0, combo - 1), scale.length - 1)];
    this.playTone(base, 0.14, 0.16, "sine", 0);
    this.playTone(base * 1.25, 0.18, 0.14, "triangle", 0.06);
    this.vibrate(22);
  }

  public playPop() {
    if (!this.sfxEnabled) return;
    this.playTone(580, 0.09, 0.14, "sine", 0);
    this.playTone(860, 0.11, 0.12, "triangle", 0.04);
    this.vibrate(15);
  }

  public playMiss() {
    if (!this.sfxEnabled) return;
    this.playTone(260, 0.14, 0.13, "sawtooth", 0);
    this.playTone(185, 0.2, 0.11, "triangle", 0.08);
    this.vibrate([30, 30, 30]);
  }

  public playTick() {
    if (!this.sfxEnabled) return;
    this.playTone(900, 0.05, 0.08, "sine", 0);
  }

  public playVictory() {
    if (!this.sfxEnabled) return;
    const fanfare = [
      { f: N.C5, t: 0, d: 0.12 },
      { f: N.E5, t: 0.11, d: 0.12 },
      { f: N.G5, t: 0.22, d: 0.12 },
      { f: N.C6, t: 0.34, d: 0.38 },
    ];
    fanfare.forEach((n) => this.playTone(n.f, n.d, 0.18, "triangle", n.t));
    this.vibrate([40, 40, 80]);
  }

  public vibrate(pattern: number | number[]) {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // ignore unsupported browsers
      }
    }
  }
}

export const soundEngine = new SoundEngine();
