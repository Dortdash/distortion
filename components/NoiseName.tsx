"use client";
import { useEffect, useState } from "react";

const CH = "▓▒░█#%&@$*/\\<>?=+";
const make = (n: number) => Array.from({ length: n }, () => CH[(Math.random() * CH.length) | 0]).join("");

/** Endlessly scrambling placeholder text — a name that hasn't "tuned in" yet. */
export default function NoiseName({ length = 12, className = "" }: { length?: number; className?: string }) {
  const [txt, setTxt] = useState("░".repeat(length));
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setTxt(make(length)), 140);
    return () => clearInterval(id);
  }, [length]);
  return (
    <span className={className} aria-hidden="true">
      {txt}
    </span>
  );
}
