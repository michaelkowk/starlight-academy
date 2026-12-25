/**
 * Studio-quality zero-dependency Web Audio SFX (FM-bell synthesis)
 * + Natural Microsoft Neural TTS MP3 playback (zh-CN-XiaoyiNeural & en-US-AnaNeural)
 *   with graceful natural-voice Web Speech fallback for dynamic phrases.
 */

import { AVAILABLE_AUDIO_KEYS } from './audioManifest';

export type SfxKind =
  | 'tap'
  | 'pop'
  | 'correct'
  | 'wrong'
  | 'combo'
  | 'star'
  | 'complete'
  | 'chest'
  | 'gacha'
  | 'unlock';

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let soundMuted = false;
let activeVoiceAudio: HTMLAudioElement | null = null;

function fnv1aHex(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function ttsKey(text: string, lang: 'zh-CN' | 'en-US'): string {
  const clean = text.trim();
  return `${lang === 'en-US' ? 'en' : 'zh'}_${fnv1aHex(`${lang}|${clean}`)}`;
}

export function setAudioMuted(muted: boolean) {
  soundMuted = muted;
  if (muted) {
    stopSpeaking();
  }
}

export function isAudioMuted(): boolean {
  return soundMuted;
}

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined' || soundMuted) return null;
  if (!audioCtx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.42;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 6800;

    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 3;

    masterGain.connect(filter);
    filter.connect(comp);
    comp.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function fmBell(
  c: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  volume = 0.28,
  modRatio = 3.0,
  modDepth = 90
) {
  if (!masterGain) return;
  const start = c.currentTime + startOffset;
  const carrier = c.createOscillator();
  const mod = c.createOscillator();
  const modGain = c.createGain();
  const env = c.createGain();

  carrier.type = 'sine';
  carrier.frequency.setValueAtTime(freq, start);
  mod.type = 'sine';
  mod.frequency.setValueAtTime(freq * modRatio, start);

  modGain.gain.setValueAtTime(modDepth, start);
  modGain.gain.exponentialRampToValueAtTime(0.01, start + duration * 0.6);

  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(volume, start + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  mod.connect(modGain);
  modGain.connect(carrier.frequency);
  carrier.connect(env);
  env.connect(masterGain);

  mod.start(start);
  carrier.start(start);
  mod.stop(start + duration + 0.03);
  carrier.stop(start + duration + 0.03);
}

export function playSfx(kind: SfxKind, comboLevel = 1) {
  const c = getCtx();
  if (!c) return;

  switch (kind) {
    case 'tap':
      fmBell(c, 587.33, 0, 0.09, 0.16, 2, 40);
      break;
    case 'pop':
      fmBell(c, 520 + comboLevel * 55, 0, 0.12, 0.24, 1.5, 60);
      break;
    case 'correct': {
      const shift = Math.min(comboLevel - 1, 6) * 28;
      fmBell(c, 523.25 + shift, 0, 0.22, 0.26, 2.5, 70);
      fmBell(c, 659.25 + shift, 0.075, 0.25, 0.28, 2.5, 80);
      fmBell(c, 783.99 + shift, 0.15, 0.34, 0.3, 3.0, 90);
      break;
    }
    case 'combo': {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => fmBell(c, n, i * 0.065, 0.36, 0.26, 3.5, 110));
      break;
    }
    case 'wrong':
      fmBell(c, 330, 0, 0.18, 0.2, 1.5, 30);
      fmBell(c, 277.18, 0.12, 0.26, 0.18, 1.5, 25);
      break;
    case 'star':
      fmBell(c, 880, 0, 0.25, 0.25, 3.5, 120);
      fmBell(c, 1174.66, 0.08, 0.35, 0.28, 3.5, 120);
      break;
    case 'complete': {
      const fanfare = [
        [523.25, 0, 0.2],
        [659.25, 0.12, 0.2],
        [783.99, 0.24, 0.2],
        [1046.5, 0.38, 0.55],
        [783.99, 0.56, 0.18],
        [1046.5, 0.7, 0.7],
      ];
      for (const [f, t, d] of fanfare) {
        fmBell(c, f, t, d, 0.28, 3.0, 95);
      }
      break;
    }
    case 'chest':
    case 'unlock': {
      const sparkle = [587.33, 739.99, 880, 1174.66, 1479.98];
      sparkle.forEach((f, i) => fmBell(c, f, i * 0.08, 0.45, 0.26, 3.5, 115));
      break;
    }
    case 'gacha': {
      [440, 523.25, 587.33, 659.25, 880, 1046.5].forEach((f, i) =>
        fmBell(c, f, i * 0.09, 0.3, 0.24, 2.5, 80)
      );
      break;
    }
  }
}

export function stopSpeaking() {
  if (activeVoiceAudio) {
    activeVoiceAudio.pause();
    activeVoiceAudio.currentTime = 0;
    activeVoiceAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowserFallback(text: string, lang: 'zh-CN' | 'en-US') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = lang === 'en-US' ? 0.92 : 0.98;
    // Keep natural pitch (1.0) so it never sounds squeaky or robotic
    utter.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const langPrefix = lang.slice(0, 2).toLowerCase();
    const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
    // Prefer higher quality neural / enhanced / Siri / Google voices
    const best =
      candidates.find((v) => /premium|enhanced|natural|neural|siri|google|xiaoyi|xiaoxiao|ava|samantha/i.test(v.name)) ||
      candidates.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      candidates[0];
    if (best) utter.voice = best;
    window.speechSynthesis.speak(utter);
  } catch {
    // Gracefully ignore speech synthesis errors
  }
}

export function speakText(text: string, lang: 'zh-CN' | 'en-US' = 'zh-CN') {
  if (soundMuted || typeof window === 'undefined' || !text.trim()) return;

  stopSpeaking();

  const key = ttsKey(text, lang);
  if (AVAILABLE_AUDIO_KEYS.has(key)) {
    const base = import.meta.env.BASE_URL || './';
    const src = `${base}audio/${key}.mp3`;
    const audio = new Audio(src);
    audio.preload = 'auto';
    activeVoiceAudio = audio;
    audio.play().catch(() => {
      // If autoplay was blocked or file failed, fall back silently
      if (activeVoiceAudio === audio) {
        activeVoiceAudio = null;
      }
    });
    return;
  }

  // Fallback for dynamic strings (e.g. custom player nickname)
  speakWithBrowserFallback(text, lang);
}
