"use client";
import { memo, useEffect, useRef } from "react";
import Script from "next/script";
import { EVENT } from "@/lib/event";
import GlitchText from "./GlitchText";
import { useRandomGlitch, useTimecode } from "./hooks";

/**
 * The AFTRHRS embed script scans the page ONCE when it loads, so the
 * embed placeholder must already be in the page at that moment.
 * This modal is therefore always mounted and only hidden/shown with CSS.
 */
const EmbedHost = memo(function EmbedHost() {
  // No React children: the embed script appends its iframe in here.
  return <div className="ticket-embed" data-aftr-embed={EVENT.ticketEmbedKey} data-aftr-title={`${EVENT.name} tickets`} />;
});

export default function TicketModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const burst = useRandomGlitch(2500, 6500, 120, 260);
  const clock = useTimecode(open);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={`tmodal${open ? " is-open" : ""}`}
        aria-hidden={!open}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className={`tpanel${open && burst ? " is-glitching" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="tmodal-title"
        >
          <div className="tpanel-bar osd">
            <span>
              <span className="osd-green">● REC</span> <span style={{ color: "#8a8a8a" }}>·</span> TICKETS
            </span>
            <span style={{ color: "#bdbdbd" }}>{clock}</span>
            <button ref={closeRef} type="button" className="tclose" onClick={onClose} aria-label="Close tickets">
              ✕
            </button>
          </div>

          <div className="tpanel-head">
            <h2 id="tmodal-title" className="tpanel-title">
              <GlitchText text="GET TICKETS" />
            </h2>
            <p className="label" style={{ margin: 0 }}>
              {EVENT.name} · {EVENT.date} · {EVENT.venue}
            </p>
          </div>

          <div className="tpanel-body">
            <EmbedHost />
          </div>

          <div className="tpanel-foot label">
            Tickets by <span style={{ color: "#ededed", fontWeight: 600 }}>{EVENT.ticketsBy}</span>
          </div>
        </div>
      </div>
      <Script src="https://aftrhrs.ng/embed.js" strategy="afterInteractive" />
    </>
  );
}
