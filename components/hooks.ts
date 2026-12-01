"use client";
import { useEffect, useState } from "react";

/** Running VCR-style timecode HH:MM:SS since mount (or since `resetKey` changes). */
export function useTimecode(resetKey?: unknown) {
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    setSecs(0);
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [resetKey]);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(Math.floor(secs / 3600))}:${p(Math.floor(secs / 60) % 60)}:${p(secs % 60)}`;
}

/** Fires short random glitch bursts. Returns true while a burst is active. */
export function useRandomGlitch(minGap = 1800, maxGap = 5200, minLen = 120, maxLen = 340) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    const loop = () => {
      t1 = setTimeout(() => {
        setOn(true);
        t2 = setTimeout(() => {
          setOn(false);
          loop();
        }, minLen + Math.random() * (maxLen - minLen));
      }, minGap + Math.random() * (maxGap - minGap));
    };
    loop();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [minGap, maxGap, minLen, maxLen]);
  return on;
}

/** Short VCD-player style beep using WebAudio (no audio files needed). */
export function beep(freq = 880, ms = 90, type: OscillatorType = "square") {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = 0.04;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
    osc.stop(ctx.currentTime + ms / 1000 + 0.02);
    osc.onended = () => ctx.close();
  } catch {
    /* audio not available — ignore */
  }
}

/** Short burst of TV static noise. */
export function staticBurst(ms = 450, volume = 0.05) {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const len = Math.floor(ctx.sampleRate * (ms / 1000));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = volume;
    src.buffer = buf;
    src.connect(gain).connect(ctx.destination);
    src.start();
    src.onended = () => ctx.close();
  } catch {
    /* ignore */
  }
}
