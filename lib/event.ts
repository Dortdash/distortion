// ─────────────────────────────────────────────────────────────
//  DISTORTION — event details
//  Edit everything here. Nothing else in the code needs to change.
// ─────────────────────────────────────────────────────────────

export const EVENT = {
  name: "DISTORTION",
  city: "LAGOS",
  tagline: "SIGNAL LOST · SOUND FOUND",

  time: "9PM TO 6:30AM",
  date: "THURSDAY 31 DECEMBER",
  dateShort: "THU 31 DEC", // used on the intro screen footer
  venue: "RUMENS PLACE",
  venueFull: "RUMENS PLACE · IKOYI, LAGOS",
  coordinates: "RUMENS PLACE · IKOYI",

  genres: "[GENRE + GENRE + GENRE]",

  // Set to false once the DJs are announced to show the lineup below.
  lineupComingSoon: true,

  // Lineup shows as a VCD "chapter select". Add or remove rows freely.
  // b2b is optional.
  lineup: [
    { name: "[ARTIST / DJ]" },
    { name: "[ARTIST / DJ]" },
    { name: "[ARTIST / DJ]" },
    { name: "[ARTIST / DJ]", b2b: "[ARTIST / DJ]" },
    { name: "[ARTIST / DJ]" },
    { name: "[ARTIST / DJ]" },
  ] as { name: string; b2b?: string }[],

  // Background music, starts when PLAY is pressed. Paste any Spotify track link's ID.
  spotifyTrack: "spotify:track:3O7oE6cHpZM6fUc4PbJ76q",

  mapUrl: "#", // e.g. Google Maps link
  // AFTRHRS ticket embed key (from the data-aftr-embed code). Opens in the GET TICKETS pop-up.
  ticketEmbedKey: "7j5YmJ_tX4zJiIQFUmFLwA",
  ticketsBy: "AFTRHRS",
  poweredBy: "94 And Kinging Events",
};
