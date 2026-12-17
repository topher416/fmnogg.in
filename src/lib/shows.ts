// Show archive data: every documented a thousand feet per second performance.
// Setlists resolve against LIVE_SETS in ./discography so the archive and the
// live-release player can never disagree about what was played.

import { LIVE_SETS, liveSetTracks } from "./discography";

export interface BillSlot {
  time: string;
  act: string;
}

export interface ArchiveShow {
  date: string;
  dateShort: string;
  venue: string;
  address?: string;
  city: string;
  status: "upcoming" | "past";
  bill: BillSlot[];
  admission?: string;
  note?: string;
  youtubeUrl?: string;
  /** Photo shown with the archive entry. */
  photo?: string;
  photoAlt?: string;
  /** Index into LIVE_SETS for the recorded setlist. */
  liveSetIndex?: number;
  /** Homepage upcoming-shows block fields. */
  logo?: string;
  website?: string;
  mapsUrl?: string;
  ticketsUrl?: string;
  /** Vendor logo shown beside the tickets link, when the vendor has one on file. */
  ticketsLogo?: string;
  detail?: string;
  shortDate?: string;
  shortVenue?: string;
  area?: string;
}

export const SHOWS: ArchiveShow[] = [
  {
    date: "Tuesday, December 15, 2026",
    dateShort: "Dec 15, 2026",
    venue: "Live Wire Lounge",
    address: "3394 N Milwaukee Ave",
    city: "Chicago, IL",
    status: "past",
    bill: [{ time: "8:00", act: "a thousand feet per second" }],
    admission: "Free · 21+",
    note: "Free show.",
    liveSetIndex: 0,
    photo: "/images/live/livewire-sign.jpg",
    photoAlt: "Live Wire Lounge chalkboard: a thousand feet per second",
    logo: "/images/livewire-logo.png",
    website: "https://livewireloungechicago.com",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Live+Wire+Lounge,+3394+N+Milwaukee+Ave,+Chicago,+IL+60641",
    ticketsUrl:
      "https://dice.fm/partner/tickets/event/78d3ap-taco-tuesday-free-show-a-thousand-feet-per-second-15th-dec-live-wire-lounge-chicago-tickets",
    ticketsLogo: "/images/dice-logo.svg",
    detail: "free show",
    shortDate: "12/15/26",
    shortVenue: "live wire",
    area: "avondale",
  },
  {
    date: "Thursday, April 29, 2027",
    dateShort: "Apr 29, 2027",
    venue: "Reggies Music Joint",
    address: "2105 S State St",
    city: "Chicago, IL",
    status: "upcoming",
    bill: [
      { time: "8:00", act: "a thousand feet per second" },
      { time: "", act: "The Stem Lords" },
    ],
    admission: "21+",
    note: "Jim Ryan's Classic Albums Night. The band performs Radiohead's In Rainbows in full. The Stem Lords perform The Cult's Sonic Temple.",
    logo: "/images/reggies-logo.png",
    website: "https://www.reggieslive.com",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Reggies+Music+Joint,+2105+S+State+St,+Chicago,+IL+60616",
    ticketsUrl:
      "https://www.ticketweb.com/event/jim-ryans-classic-albums-night-reggies-music-joint-tickets/15106113",
    detail: "in rainbows in full",
    shortDate: "4/29/27",
    shortVenue: "reggies",
    area: "south loop",
  },
  {
    date: "Friday, October 9, 2026",
    dateShort: "Oct 9, 2026",
    venue: "Montrose Saloon",
    address: "2933 W Montrose Ave",
    city: "Chicago, IL",
    status: "past",
    bill: [
      { time: "8:00", act: "a thousand feet per second" },
      { time: "9:15", act: "Test Pattern" },
      { time: "10:30", act: "Three Men*" },
    ],
    admission: "$15 at the door · 21+",
    youtubeUrl: "https://youtu.be/LmZ3yCyWoTI",
    liveSetIndex: 1,
  },
  {
    date: "Friday, September 25, 2026",
    dateShort: "Sep 25, 2026",
    venue: "Montrose Saloon",
    city: "Chicago, IL",
    status: "past",
    bill: [
      { time: "", act: "a thousand feet per second" },
      { time: "", act: "The Blue You Once Knew" },
    ],
    note: "On a bill with the Pink Floyd tribute The Blue You Once Knew. Recorded and released as a free live recording — intros, banter, and all.",
    youtubeUrl: "https://youtu.be/wnTnQ676_RU",
    liveSetIndex: 2,
  },
  {
    date: "Friday, July 17, 2026",
    dateShort: "Jul 17, 2026",
    venue: "Montrose Saloon",
    city: "Chicago, IL",
    status: "past",
    bill: [{ time: "", act: "a thousand feet per second" }],
    note: "Recorded and released as a free live recording.",
    youtubeUrl: "https://youtu.be/XJcWAbuCKhA",
    liveSetIndex: 3,
  },
];

/**
 * Setlist entries for a show. Songs with a track page link to it;
 * live-only songs (no video page exists) get href: null and render
 * as plain text — linking them 404s (audit 2026-10-30).
 */
export function showSetlist(
  show: ArchiveShow
): { title: string; href: string | null }[] {
  if (show.liveSetIndex === undefined) return [];
  const set = LIVE_SETS[show.liveSetIndex];
  if (!set) return [];
  return liveSetTracks(set).map(({ album, track }) => ({
    title: track.title,
    href: track.covered ? `/${album.slug}/${track.slug}` : null,
  }));
}
