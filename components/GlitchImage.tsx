"use client";
import { useRandomGlitch } from "./hooks";

/**
 * White-on-black logo with real chromatic aberration:
 * a red-only copy and a cyan-only copy drift around the base and,
 * during random bursts, tear apart into horizontal slices.
 */
export default function GlitchImage({
  src,
  alt,
  width,
  forceGlitch = false,
}: {
  src: string;
  alt: string;
  width: string;
  forceGlitch?: boolean;
}) {
  const auto = useRandomGlitch();
  const on = auto || forceGlitch;
  return (
    <div className={`gimg${on ? " is-glitching" : ""}`} style={{ width }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="base" src={src} alt={alt} draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ch ch-r" src={src} alt="" aria-hidden="true" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ch ch-c" src={src} alt="" aria-hidden="true" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="slice slice-a" src={src} alt="" aria-hidden="true" draggable={false} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="slice slice-b" src={src} alt="" aria-hidden="true" draggable={false} />
    </div>
  );
}

/** SVG colour-channel filters used by GlitchImage. Render once per page. */
export function ChannelFilters() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="only-red">
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
      </filter>
      <filter id="only-cyan">
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
      </filter>
    </svg>
  );
}
