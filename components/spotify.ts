"use client";
/**
 * Background music via Spotify's official iFrame API.
 * The player is loaded off-screen and invisible; the site controls it.
 * https://developer.spotify.com/documentation/embeds/references/iframe-api
 */

type Controller = {
  play: () => void;
  resume: () => void;
  pause: () => void;
  togglePlay: () => void;
  addListener: (event: string, cb: (e: { data: { isPaused: boolean } }) => void) => void;
};

type IFrameAPI = {
  createController: (
    el: HTMLElement,
    options: { uri: string; width?: number | string; height?: number | string },
    cb: (c: Controller) => void
  ) => void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: IFrameAPI) => void;
  }
}

let controller: Controller | null = null;
let started = false; // true once Spotify has actually reported playback
let playing = false;
let playWhenReady = false;
const listeners = new Set<(playing: boolean) => void>();

/** Load the Spotify API and create the hidden player. Safe to call more than once. */
export function initSpotify(uri: string, host: HTMLElement) {
  if (typeof window === "undefined" || controller || document.getElementById("spotify-iframe-api")) return;

  window.onSpotifyIframeApiReady = (api) => {
    const mount = document.createElement("div");
    host.appendChild(mount);
    api.createController(mount, { uri, width: 300, height: 80 }, (c) => {
      controller = c;
      c.addListener("playback_update", (e) => {
        playing = !e.data.isPaused;
        if (playing) started = true;
        listeners.forEach((fn) => fn(playing));
      });
      c.addListener("ready", () => {
        if (playWhenReady) playMusic();
      });
    });
  };

  const s = document.createElement("script");
  s.id = "spotify-iframe-api";
  s.src = "https://open.spotify.com/embed/iframe-api/v1";
  s.async = true;
  document.body.appendChild(s);
}

/** Start (first time) or resume the track. */
export function playMusic() {
  if (!controller) {
    playWhenReady = true;
    return;
  }
  playWhenReady = false;
  if (playing) return;
  // play() starts the track; resume() continues after a pause.
  if (!started) controller.play();
  else controller.resume();
}

export function isMusicPlaying() {
  return playing;
}

export function pauseMusic() {
  playWhenReady = false;
  controller?.pause();
}

export function toggleMusic() {
  if (playing) return pauseMusic();
  playMusic();
}

/** Subscribe to play / pause changes. Returns an unsubscribe function. */
export function onMusicChange(fn: (playing: boolean) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}
