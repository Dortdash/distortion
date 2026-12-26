"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { EVENT } from "@/lib/event";
import StaticNoise from "./StaticNoise";
import GlitchImage, { ChannelFilters } from "./GlitchImage";
import GlitchText from "./GlitchText";
import { beep, staticBurst, useRandomGlitch, useTimecode } from "./hooks";
import TicketModal from "./TicketModal";
import NoiseName from "./NoiseName";
import { initSpotify, isMusicPlaying, onMusicChange, pauseMusic, playMusic, toggleMusic } from "./spotify";

type Stage = "intro" | "loading" | "switch" | "main" | "eject";

export default function Experience() {
  const [stage, setStage] = useState<Stage>("intro");
  const [progress, setProgress] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const screenBurst = useRandomGlitch(4000, 11000, 120, 260);
  const musicHost = useRef<HTMLDivElement>(null);
  const [musicOn, setMusicOn] = useState(false);
  const [ticketsOpen, setTicketsOpen] = useState(false);

  const openTickets = useCallback(() => {
    staticBurst(260, 0.04);
    beep(1040, 60);
    setTicketsOpen(true);
  }, []);
  const closeTickets = useCallback(() => {
    beep(520, 60);
    setTicketsOpen(false);
  }, []);

  // Load the hidden Spotify player early so it is ready when PLAY is pressed
  useEffect(() => {
    if (!musicHost.current || !EVENT.spotifyTrack) return;
    initSpotify(EVENT.spotifyTrack, musicHost.current);
    const off = onMusicChange(setMusicOn);

    // 1) Try to start straight away (most browsers block sound until the visitor interacts)
    playMusic();

    // 2) Otherwise start on the visitor's very first tap / click / key press anywhere
    const kick = (e: Event) => {
      // let the SOUND button handle its own click
      if ((e.target as HTMLElement | null)?.closest?.(".sound-toggle")) return;
      if (!isMusicPlaying()) playMusic();
      remove();
    };
    const events = ["pointerdown", "touchstart", "keydown"] as const;
    const remove = () => events.forEach((ev) => window.removeEventListener(ev, kick, true));
    events.forEach((ev) => window.addEventListener(ev, kick, { capture: true, passive: true }));

    return () => {
      off();
      remove();
    };
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Loading bar: fills in uneven steps, like a disc being read
  useEffect(() => {
    if (stage !== "loading") return;
    setProgress(0);
    const id = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 3 + Math.random() * 9);
        if (next >= 100) {
          clearInterval(id);
          later(() => {
            staticBurst(420, 0.06);
            setStage("switch");
            later(() => {
              beep(1320, 70);
              setStage("main");
              window.scrollTo({ top: 0 });
            }, 450);
          }, 250);
        }
        return next;
      });
    }, 110);
    return () => clearInterval(id);
  }, [stage]);

  const play = useCallback(() => {
    playMusic();
    beep(880, 80);
    later(() => beep(660, 60), 110);
    setStage("loading");
  }, []);

  const eject = useCallback(() => {
    beep(440, 120, "sawtooth");
    pauseMusic();
    setStage("eject");
    later(() => {
      setStage("intro");
      window.scrollTo({ top: 0 });
    }, 420);
  }, []);

  const noise =
    stage === "switch" ? 0.85 : stage === "loading" ? 0.16 : stage === "eject" ? 0.5 : screenBurst ? 0.2 : 0.055;

  return (
    <>
      <ChannelFilters />
      {/* hidden Spotify player (audio only) */}
      <div ref={musicHost} className="music-host" aria-hidden="true" />
      {EVENT.spotifyTrack && (
        <button
          type="button"
          className={`sound-toggle${musicOn ? " is-on" : ""}`}
          onClick={toggleMusic}
          aria-label={musicOn ? "Pause music" : "Play music"}
          aria-pressed={musicOn}
        >
          <span className="eq" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
          {musicOn ? "SOUND ON" : "SOUND OFF"}
        </button>
      )}
      <StaticNoise intensity={noise} />
      <div className="crt-band" aria-hidden="true" />
      <div className="crt-scanlines" aria-hidden="true" />
      <div className="crt-vignette" aria-hidden="true" />
      <span className="corner tl" aria-hidden="true" />
      <span className="corner tr" aria-hidden="true" />
      <span className="corner bl" aria-hidden="true" />
      <span className="corner br" aria-hidden="true" />

      <div className={`screen${screenBurst || stage === "switch" ? " is-glitching" : ""}`}>
        {(stage === "intro" || stage === "loading" || stage === "switch") && (
          <Intro key="intro" loading={stage !== "intro"} progress={progress} onPlay={play} glitch={stage === "switch"} />
        )}
        {(stage === "main" || stage === "eject") && <Main key="main" leaving={stage === "eject"} onEject={eject} onTickets={openTickets} />}
      </div>
      <TicketModal open={ticketsOpen} onClose={closeTickets} />
    </>
  );
}

/* ─────────────────────────── INTRO ─────────────────────────── */

function Intro({
  loading,
  progress,
  onPlay,
  glitch,
}: {
  loading: boolean;
  progress: number;
  onPlay: () => void;
  glitch: boolean;
}) {
  const clock = useTimecode();
  return (
    <section className="frame crt-on" aria-label="Distortion intro">
      <div className="bar-row osd">
        <span>
          VCD <span style={{ color: "#8a8a8a" }}>·</span>{" "}
          {loading ? <span className="osd-green">READING</span> : <span className="osd-green">NO DISC</span>}
        </span>
        <span style={{ color: "#bdbdbd" }}>CH 03 · {clock}</span>
      </div>

      <div className="center" style={{ gap: 30 }}>
        {!loading ? (
          <>
            <p className="label" style={{ margin: 0, letterSpacing: ".6em" }}>
              Welcome to
            </p>
            <GlitchImage src="/dlogo.webp" alt={EVENT.name} width="min(540px, 80vw)" />
            <button className="btn" type="button" onClick={onPlay} autoFocus>
              ▶ PLAY
            </button>
            <p className="osd" style={{ margin: 0, fontSize: 24, color: "#a8a8a8" }}>
              --:-- <span style={{ margin: "0 18px" }}>VCD</span> PAL
            </p>
          </>
        ) : (
          <>
            <GlitchImage src="/dlogo.webp" alt={EVENT.name} width="min(300px, 56vw)" forceGlitch={glitch} />
            <p className="osd" style={{ margin: 0, fontSize: 40, letterSpacing: ".14em" }} role="status">
              READING DISC<span className="blink">_</span>
            </p>
            <div className="loader-track" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
              <div className="loader-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="label" style={{ margin: 0 }}>
              {Math.round(progress)}% · Signal detected · Do not eject
            </p>
          </>
        )}
      </div>

      <div className="bar-row label" style={{ fontSize: 12 }}>
        <span>{EVENT.coordinates}</span>
        <span>
          {EVENT.dateShort} · {EVENT.city}
        </span>
      </div>
    </section>
  );
}

/* ─────────────────────────── MAIN ─────────────────────────── */

function Main({ leaving, onEject, onTickets }: { leaving: boolean; onEject: () => void; onTickets: () => void }) {
  const clock = useTimecode();
  const p = (n: number) => String(n).padStart(2, "0");
  return (
    <main className={`main ${leaving ? "crt-off" : "crt-on"}`}>
      <div className="bar-row osd">
        <span>
          <span className="osd-green">▶ PLAY</span> <span style={{ color: "#8a8a8a" }}>·</span> TRACK 01
        </span>
        <span style={{ color: "#bdbdbd" }}>{clock}</span>
      </div>

      <header className="center" style={{ gap: 18 }}>
        <h1 style={{ margin: 0, width: "100%", display: "flex", justifyContent: "center" }}>
          <GlitchImage src="/wordmark.webp" alt={EVENT.name} width="min(1000px, 100%)" />
        </h1>
        <GlitchText text={EVENT.tagline} className="label" scramble delay={500} />
      </header>

      <section className="info" aria-label="Event details">
        <div>
          <span className="label">Time</span>
          <GlitchText className="val" text={EVENT.time} scramble delay={700} />
        </div>
        <div>
          <span className="label">Date</span>
          <GlitchText className="val" text={EVENT.date} scramble delay={850} />
        </div>
        <div>
          <span className="label">Venue</span>
          <GlitchText className="val" text={EVENT.venue} scramble delay={1000} />
        </div>
      </section>

      <section aria-labelledby="lineup-h" style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <div className="chapters-head">
          <h2 id="lineup-h">
            <GlitchText text="NOW SHOWING" />
          </h2>
          <span className="label osd-green" style={{ letterSpacing: ".4em" }}>
            {EVENT.lineupComingSoon ? "Lineup · coming soon" : `Lineup · ${p(EVENT.lineup.length)} discs`}
          </span>
        </div>
        {EVENT.lineupComingSoon ? (
          <div className="soon">
            <ol className="stack soon-stack" aria-hidden="true">
              {[14, 10, 16, 11, 13].map((len, i) => (
                <li className={`spine spine-${i % 6}`} key={i} style={{ ["--nudge" as string]: `${[0, 14, -8, 6, -14][i]}px` }}>
                  <span className="spine-tag">VCD</span>
                  <span className="spine-names">
                    <NoiseName className="spine-name" length={len} />
                  </span>
                  <span className="spine-ch">CH ??</span>
                </li>
              ))}
            </ol>
            <div className="soon-overlay">
              <GlitchText as="p" className="soon-title" text="COMING SOON" />
              <p className="label" style={{ margin: 0 }}>
                Lineup loading<span className="blink">_</span> · stay tuned
              </p>
            </div>
          </div>
        ) : (
          <ol className="stack">
            {EVENT.lineup.map((act, i) => (
              <li
                className={`spine spine-${i % 6}`}
                key={i}
                style={{ ["--nudge" as string]: `${[0, 14, -8, 6, -14, 9][i % 6]}px` }}
                tabIndex={0}
              >
                <span className="spine-tag" aria-hidden="true">VCD</span>
                <span className="spine-names">
                  <GlitchText className="spine-name" text={act.name} scramble delay={1100 + i * 120} random={false} />
                  {act.b2b && (
                    <>
                      <span className="spine-b2b">b2b</span>
                      <GlitchText className="spine-name" text={act.b2b} scramble delay={1160 + i * 120} random={false} />
                    </>
                  )}
                </span>
                <span className="spine-ch">
                  <span className="spine-play" aria-hidden="true">▶ </span>CH {p(i + 1)}
                </span>
              </li>
            ))}
          </ol>
        )}
        {!EVENT.lineupComingSoon && !EVENT.genres.startsWith("[") && (
          <p className="label" style={{ margin: 0, textAlign: "center", letterSpacing: ".4em" }}>
            {EVENT.genres}
          </p>
        )}
      </section>

      <section className="center" style={{ gap: 24 }} aria-label="Tickets">
        <p className="label" style={{ margin: 0 }}>{EVENT.venueFull}</p>
        <a className="link" href={EVENT.mapUrl} target="_blank" rel="noopener noreferrer">
          OPEN THE MAP
        </a>
        <button className="btn" type="button" onClick={onTickets} aria-haspopup="dialog">
          GET TICKETS
        </button>
        <p className="label" style={{ margin: 0 }}>
          Tickets by <span style={{ color: "#ededed", fontWeight: 600 }}>{EVENT.ticketsBy}</span>
        </p>
        <button className="btn btn-sm" type="button" onClick={onEject} style={{ marginTop: 12 }}>
          ⏏ EJECT
        </button>
      </section>

      <footer className="foot">
        <GlitchText text={`${EVENT.name} · ${EVENT.city}`} style={{ fontSize: 16, fontWeight: 600, letterSpacing: ".5em", color: "#bdbdbd" }} />
        <span className="label">
          Powered by <span style={{ color: "#ededed", fontWeight: 600 }}>{EVENT.poweredBy}</span>
        </span>
      </footer>
    </main>
  );
}
