// ─────────────────────────────────────────────────────────────
//  DISTORTION — event details
//  Edit everything here. Nothing else in the code needs to change.
// ─────────────────────────────────────────────────────────────

export const EVENT = {
  name: "DISTORTION",
  city: "LAGOS",
  tagline: "SIGNAL LOST · SOUND FOUND",

  time: "[START] TO [END]",
  date: "[EVENT DATE]",
  dateShort: "[DATE]", // used on the intro screen footer
  venue: "[VENUE]",
  venueFull: "[VENUE] · [AREA], LAGOS",
  coordinates: "6.42361 · 3.44484",

  genres: "[GENRE + GENRE + GENRE]",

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

  mapUrl: "#", // e.g. Google Maps link
  ticketUrl: "#", // e.g. tikka.cloud ticket link
  ticketsBy: "AFTRHRS",
  poweredBy: "tikka",
};
