# DISTORTION — landing page (Next.js)

VCD / CRT-themed event site: press **▶ PLAY**, the "disc" loads, the screen glitches over to the event page.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Production: `npm run build && npm start`, or push to GitHub and import into Vercel (no settings needed).

## Edit the event

Everything (time, date, venue, lineup, genres, map link, ticket link) is in **`lib/event.ts`**.

## Glitch effects

- Live TV static (canvas) that spikes during loading and the channel switch
- Logo with real RGB channel split + horizontal slice tearing on random bursts
- Text that decodes from noise, plus red/cyan split on hover and random bursts
- Whole-screen tear bursts, scanlines, rolling band, vignette, flicker
- CRT power-on / power-off transitions (PLAY / EJECT)
- Small WebAudio beeps and static hiss on PLAY / EJECT (no audio files)
- All motion is turned off for visitors with "reduce motion" enabled

Logos live in `public/` (`dlogo.webp`, `wordmark.webp`).
