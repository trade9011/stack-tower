// Procedural chiptune BGM generator for the STACK promo video.
// Mirrors the game's own C-G-Am-F, BPM 128 chiptune identity (see test_game/stack-tower.html AudioFX)
// but rendered offline to a WAV file since Remotion needs a static audio asset, not live Web Audio.
import { writeFileSync } from "fs";

const SR = 44100;
const DURATION = 16.2; // seconds, slightly longer than the 16s video so it never runs dry
const BPM = 128;
const STEP = 60 / BPM / 4; // seconds per 16th note
const N = Math.floor(SR * DURATION);

const CHORDS = [
  { root: 130.81, third: 164.81, fifth: 196.0 }, // C
  { root: 98.0, third: 123.47, fifth: 146.83 }, // G
  { root: 110.0, third: 130.81, fifth: 164.81 }, // Am
  { root: 87.31, third: 110.0, fifth: 130.81 }, // F
];

function square(freq, t) {
  return Math.sign(Math.sin(2 * Math.PI * freq * t)) || 0;
}
function pulse(freq, t, duty) {
  const phase = (freq * t) % 1;
  return phase < duty ? 1 : -1;
}
function env(tSinceOn, attack, decay) {
  if (tSinceOn < attack) return tSinceOn / attack;
  const d = tSinceOn - attack;
  return Math.exp(-d / decay);
}

const out = new Float64Array(N);
let rngState = 12345;
function noise() {
  rngState = (rngState * 1664525 + 1013904223) >>> 0;
  return (rngState / 4294967295) * 2 - 1;
}

const stepsTotal = Math.ceil(DURATION / STEP);
for (let step = 0; step < stepsTotal; step++) {
  const stepStart = step * STEP;
  const bar = Math.floor(step / 16);
  const chord = CHORDS[bar % CHORDS.length];
  const posInBar = step % 16;
  const beat = Math.floor(posInBar / 4); // 0..3

  const startSample = Math.floor(stepStart * SR);
  const stepSamples = Math.floor(STEP * SR);

  // Bass: oom-pah, root on beat, fifth on off-beat 8th
  if (posInBar % 4 === 0) {
    for (let i = 0; i < stepSamples * 1.8 && startSample + i < N; i++) {
      const t = i / SR;
      const g = env(t, 0.003, 0.09);
      out[startSample + i] += square(chord.root, t) * g * 0.2;
    }
  } else if (posInBar % 4 === 2) {
    for (let i = 0; i < stepSamples * 1.4 && startSample + i < N; i++) {
      const t = i / SR;
      const g = env(t, 0.003, 0.07);
      out[startSample + i] += square(chord.fifth / 2, t) * g * 0.14;
    }
  }

  // Lead arpeggio on every 8th note, skips a couple for syncopation
  if (posInBar % 2 === 0 && posInBar % 8 !== 6) {
    const notes = [chord.root * 2, chord.third * 2, chord.fifth * 2];
    const freq = notes[(step >> 1) % notes.length];
    for (let i = 0; i < stepSamples * 1.1 && startSample + i < N; i++) {
      const t = i / SR;
      const g = env(t, 0.002, 0.05);
      out[startSample + i] += pulse(freq, t, 0.5) * g * 0.11;
    }
  }

  // Kick on beat 1 and 3
  if (posInBar === 0 || posInBar === 8) {
    for (let i = 0; i < stepSamples * 2.2 && startSample + i < N; i++) {
      const t = i / SR;
      const freq = 130 * Math.exp(-t / 0.035) + 40;
      const g = env(t, 0.001, 0.09);
      out[startSample + i] += Math.sin(2 * Math.PI * freq * t) * g * 0.34;
    }
  }
  // Hats on every 8th off-beat
  if (posInBar % 4 === 2 || posInBar % 4 === 3) {
    for (let i = 0; i < stepSamples * 0.5 && startSample + i < N; i++) {
      const t = i / SR;
      const g = env(t, 0.0005, 0.02);
      out[startSample + i] += noise() * g * 0.06;
    }
  }
}

// Intro/outro fades so it sits cleanly under the video
const fadeInSamples = Math.floor(0.3 * SR);
const fadeOutSamples = Math.floor(0.8 * SR);
for (let i = 0; i < fadeInSamples; i++) out[i] *= i / fadeInSamples;
for (let i = 0; i < fadeOutSamples; i++) {
  const idx = N - 1 - i;
  out[idx] *= i / fadeOutSamples;
}

// Soft clip + convert to 16-bit PCM stereo
const pcm = new Int16Array(N * 2);
for (let i = 0; i < N; i++) {
  const s = Math.tanh(out[i] * 1.15);
  const v = Math.max(-1, Math.min(1, s)) * 32767;
  pcm[i * 2] = v;
  pcm[i * 2 + 1] = v;
}

// Write a minimal WAV file
const dataSize = pcm.length * 2;
const buffer = Buffer.alloc(44 + dataSize);
buffer.write("RIFF", 0);
buffer.writeUInt32LE(36 + dataSize, 4);
buffer.write("WAVE", 8);
buffer.write("fmt ", 12);
buffer.writeUInt32LE(16, 16);
buffer.writeUInt16LE(1, 20); // PCM
buffer.writeUInt16LE(2, 22); // stereo
buffer.writeUInt32LE(SR, 24);
buffer.writeUInt32LE(SR * 2 * 2, 28); // byte rate
buffer.writeUInt16LE(4, 32); // block align
buffer.writeUInt16LE(16, 34); // bits per sample
buffer.write("data", 36);
buffer.writeUInt32LE(dataSize, 40);
Buffer.from(pcm.buffer).copy(buffer, 44);

writeFileSync(new URL("../public/bgm.wav", import.meta.url), buffer);
console.log(`Wrote bgm.wav: ${DURATION}s, ${N} samples`);
