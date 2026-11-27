// Band + show metadata, kept separate from the discography data.

export const BAND = {
  name: "A Thousand Feet Per Second",
  domain: "https://athousandfeetpersecond.com",
};

export interface ShowSlot {
  time: string;
  act: string;
}

export const SHOW = {
  venue: "Live Wire Lounge",
  address: "3394 N Milwaukee Ave",
  city: "Chicago, IL",
  date: "Tuesday, December 15, 2026",
  /** Doors / first set, America/Chicago. Drives the homepage countdown + show-night flip. */
  startsAt: "2026-12-15T20:00:00-06:00",
  dateShort: "Dec 15",
  shortDate: "12/15/26",
  detail: "free show",
  area: "avondale",
  lineup: [
    { time: "8:00", act: "A Thousand Feet Per Second" },
  ] as ShowSlot[],
};
