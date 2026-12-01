"use client";
import { useEffect, useState, type CSSProperties, type ElementType } from "react";
import { useRandomGlitch } from "./hooks";

const NOISE = "▓▒░█#%&@$*/\\<>?=+";

/**
 * Text with red/cyan split on random bursts and on hover.
 * With `scramble`, the text decodes from noise characters when it mounts.
 */
export default function GlitchText({
  text,
  as: Tag = "span",
  className = "",
  style,
  scramble = false,
  delay = 0,
  random = true,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  scramble?: boolean;
  delay?: number;
  random?: boolean;
}) {
  const burst = useRandomGlitch(3000, 9000);
  const [shown, setShown] = useState(scramble ? "" : text);

  useEffect(() => {
    if (!scramble) {
      setShown(text);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let frame = 0;
    const total = 18 + text.length;
    let id: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      id = setInterval(() => {
        frame++;
        const revealed = Math.max(0, frame - 10);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          if (text[i] === " " || i < revealed) out += text[i];
          else out += NOISE[(Math.random() * NOISE.length) | 0];
        }
        setShown(out);
        if (frame >= total) {
          clearInterval(id);
          setShown(text);
        }
      }, 40);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [text, scramble, delay]);

  return (
    <Tag
      className={`gtext${random && burst ? " is-glitching" : ""} ${className}`}
      data-text={shown}
      style={style}
      aria-label={text}
    >
      {shown || " "}
    </Tag>
  );
}
