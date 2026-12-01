"use client";
import { useEffect, useRef } from "react";

/**
 * Full-screen animated TV static drawn on a tiny canvas and scaled up.
 * `intensity` 0–1 controls opacity; also draws rolling horizontal tear lines.
 */
export default function StaticNoise({ intensity = 0.06 }: { intensity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const W = 240;
    const H = 135;
    canvas.width = W;
    canvas.height = H;
    const img = ctx.createImageData(W, H);
    let raf = 0;
    let last = 0;
    let lineY = 0;

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 1000 / 24) return; // ~24fps, like tape
      last = t;
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        d[i] = d[i + 1] = d[i + 2] = v;
        d[i + 3] = 255;
      }
      // bright rolling tear band
      lineY = (lineY + 3) % H;
      for (let y = lineY; y < Math.min(H, lineY + 3); y++) {
        for (let x = 0; x < W; x++) {
          const k = (y * W + x) * 4;
          d[k] = 255;
          d[k + 1] = 200 + ((Math.random() * 55) | 0);
          d[k + 2] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    if (reduce) {
      draw(1000);
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} className="static-canvas" style={{ opacity: intensity }} aria-hidden="true" />;
}
