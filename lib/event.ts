// ─────────────────────────────────────────────────────────────
//  DISTORTION — event details
//  Edit everything here. Nothing else in the code needs to change.
// ─────────────────────────────────────────────────────────────

export const EVENT = {
  name: "DISTORTION",
  city: "LAGOS",
  tagline: "SIGNAL LOST · SOUND FOUND",

  time: "9PM TO 5AM",
  date: "SATURDAY 26 DECEMBER",
  dateShort: "SAT 26 DEC", // used on the intro screen footer
  venue: "MANTRA LAGOS",
  venueFull: "MANTRA LAGOS",
  coordinates: "MANTRA LAGOS",

  genres: "[GENRE + GENRE + GENRE]",

  // Set to false once the DJs are announced to show the lineup below.
  lineupComingSoon: false,

  // Lineup shows as a VCD "chapter select". Add or remove rows freely.
  // b2b is optional.
  lineup: [
    { name: "SHAKAR EL" },
    { name: "SELEX" },
    { name: "ULTRA" },
    { name: "BRAVE" },
    { name: "DOGHOUSETV" },
    { name: "SYEFYEE" },
    { name: "LATITUDE" },
    { name: "KND" },
    { name: "NASTY MANE" },
  ] as { name: string; b2b?: string }[],

  // Background music, starts when PLAY is pressed. Paste any Spotify track link's ID.
  spotifyTrack: "spotify:track:3O7oE6cHpZM6fUc4PbJ76q",

  mapUrl: "https://www.google.com/maps/search/?api=1&query=Mantra+Lagos",
  // AFTRHRS ticket embed key (from the data-aftr-embed code). Opens in the GET TICKETS pop-up.
  ticketEmbedKey: "7j5YmJ_tX4zJiIQFUmFLwA",
  ticketsBy: "AFTRHRS",
  poweredBy: "94 And Kinging Events",
};
