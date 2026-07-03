import type { TableRequestType } from "@/services/tableRequests.service";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  return audioCtx;
}

interface ToneStep {
  /** Hz */
  freq: number;
  /** seconds from the start of the whole sequence */
  offset: number;
  /** seconds this tone rings for */
  duration: number;
}

interface SoundProfile {
  waveform: OscillatorType;
  /** peak volume, 0-1 */
  peakGain: number;
  tones: ToneStep[];
}

// Base "premium POS/kitchen" pattern: three tones rising in pitch, ~1s total.
const BASE_TONES_HZ = [880, 1040, 1320] as const;

const PROFILES: Record<TableRequestType, SoundProfile> = {
  // Default 3-tone notification, ~1s, rising pitch.
  waiter: {
    waveform: "triangle",
    peakGain: 0.6,
    tones: [
      { freq: BASE_TONES_HZ[0], offset: 0, duration: 0.28 },
      { freq: BASE_TONES_HZ[1], offset: 0.32, duration: 0.28 },
      { freq: BASE_TONES_HZ[2], offset: 0.64, duration: 0.34 },
    ],
  },
  // 2 shorter tones — lighter request, quicker chime.
  water: {
    waveform: "triangle",
    peakGain: 0.5,
    tones: [
      { freq: BASE_TONES_HZ[0], offset: 0, duration: 0.15 },
      { freq: BASE_TONES_HZ[1], offset: 0.18, duration: 0.18 },
    ],
  },
  // 3 fast tones, tighter cadence than waiter.
  bill: {
    waveform: "triangle",
    peakGain: 0.6,
    tones: [
      { freq: BASE_TONES_HZ[0], offset: 0, duration: 0.12 },
      { freq: BASE_TONES_HZ[1], offset: 0.14, duration: 0.12 },
      { freq: BASE_TONES_HZ[2], offset: 0.28, duration: 0.16 },
    ],
  },
  // Longest + loudest: an extra, higher 4th tone and a longer ring.
  help: {
    waveform: "triangle",
    peakGain: 0.85,
    tones: [
      { freq: BASE_TONES_HZ[0], offset: 0, duration: 0.32 },
      { freq: BASE_TONES_HZ[1], offset: 0.36, duration: 0.32 },
      { freq: BASE_TONES_HZ[2], offset: 0.72, duration: 0.34 },
      { freq: 1568, offset: 1.08, duration: 0.4 },
    ],
  },
};

function scheduleTone(
  ctx: AudioContext,
  step: ToneStep,
  waveform: OscillatorType,
  peakGain: number,
  startTime: number,
): void {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = waveform;

  const t0 = startTime + step.offset;
  const attack = Math.min(0.025, step.duration * 0.25);

  oscillator.frequency.setValueAtTime(step.freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(peakGain, t0 + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + step.duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(t0);
  oscillator.stop(t0 + step.duration + 0.02);
}

function playProfile(ctx: AudioContext, profile: SoundProfile): void {
  const startTime = ctx.currentTime;
  for (const step of profile.tones) {
    scheduleTone(ctx, step, profile.waveform, profile.peakGain, startTime);
  }
}

// Browsers suspend a freshly created AudioContext until a user gesture has
// occurred on the page. Priming it early on the first click/keydown avoids
// the very first real notification silently failing to play.
export function primeNotificationSound(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const resume = () => {
    if (ctx.state === "suspended") void ctx.resume().catch(() => {});
  };
  window.addEventListener("pointerdown", resume, { once: true });
  window.addEventListener("keydown", resume, { once: true });
}

export function playNewRequestSound(type: TableRequestType): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const profile = PROFILES[type] ?? PROFILES.waiter;

  if (ctx.state === "suspended") {
    ctx
      .resume()
      .then(() => playProfile(ctx, profile))
      .catch(() => {
        // Autoplay is blocked until the user interacts with the page — skip silently.
      });
    return;
  }

  playProfile(ctx, profile);
}
