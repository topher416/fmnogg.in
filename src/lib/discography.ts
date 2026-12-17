// Single source of truth for the A Thousand Feet Per Second discography browser.
// Plain module (no "use client") so it can be imported by server components,
// generateStaticParams, generateMetadata, and opengraph-image at build time.

export interface Track {
  /** Display title, e.g. "Weird Fishes / Arpeggi" */
  title: string;
  /** URL segment within the album, e.g. "weird-fishes-arpeggi" */
  slug: string;
  /** True → the band has covered it (has a video + a page). False → dimmed "not yet". */
  covered: boolean;
  /**
   * Exact R2 object basename (no extension) for covered tracks. Stored explicitly
   * rather than inferred because R2 filenames don't always match the display title
   * (e.g. "The National Anthem" → "National Anthem", slash → " _ "). Verified: all
   * 37 return HTTP 200.
   */
  video?: string;
  /**
   * Path of a live recording (same-origin), e.g.
   * "/audio/live/montrose-saloon-2026-09-25/02-optimistic.m4a".
   * Set for tracks performed at the Montrose Saloon show.
   */
  liveAudio?: string;
  /**
   * Path of a band recording that is not a video and not labelled live
   * (e.g. a rehearsal recording), same-origin under public/audio.
   * Counts toward "% covered" and gets an inline player, with no
   * source label on the site.
   */
  recording?: string;
}

export interface Album {
  name: string;
  slug: string;
  year: number;
  /** Hex accent for the album (titles, lit tracks). */
  color: string;
  /** "r,g,b" for rgba() usage in the visualizer/UI. */
  rgb: string;
  /** Near-black album-tinted page background. */
  bg: string;
  /** VizCanvas ambient mode for this album. */
  mode: string;
  /** Full studio tracklist, with covered flags set. */
  tracks: Track[];
}

export const R2_BASE = "https://pub-2aed276eaa394a1bb824300549e693cb.r2.dev";
export const R2_VIDEO = `${R2_BASE}/video/`;
export const R2_AUDIO = `${R2_BASE}/audio/`;

/**
 * Live audio is served same-origin from public/audio (Vercel).
 * It used to be served via jsDelivr pinned to the `audio-v1` tag, but
 * jsDelivr 404s files missing from the tagged commit and 403s once the
 * repo package exceeds its 50 MB limit — most live tracks stopped
 * playing (audit 2026-10-30). Keep live files in public/audio/live/.
 */
export const AUDIO_CDN = "/audio";

/** lowercase, strip punctuation, collapse to kebab-case. */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Helper to declare a track. `covered` tracks carry their exact R2 basename;
// the slug is derived from the display title.
function t(title: string, covered: boolean, video?: string): Track {
  return { title, slug: slugify(title), covered, video };
}

/** Live audio base for the Montrose Saloon 2026-09-25 set. */
const LIVE_BASE = `${AUDIO_CDN}/live/montrose-saloon-2026-09-25`;

/** Helper to declare a track with a live recording from Montrose Saloon. */
function tl(title: string, covered: boolean, liveFile: string, video?: string): Track {
  const tr = t(title, covered, video);
  tr.liveAudio = `${LIVE_BASE}/${liveFile}`;
  return tr;
}

/** Live audio base for the Montrose Saloon 2026-07-17 set. */
const LIVE_BASE_0717 = `${AUDIO_CDN}/live/montrose-saloon-2026-07-17`;

/** Helper to declare a track with a live recording from July 17. */
function tl17(title: string, covered: boolean, liveFile: string, video?: string): Track {
  const tr = t(title, covered, video);
  tr.liveAudio = `${LIVE_BASE_0717}/${liveFile}`;
  return tr;
}

/** Live audio base for the Montrose Saloon 2026-10-09 set. */
const LIVE_BASE_1009 = `${AUDIO_CDN}/live/montrose-saloon-2026-10-09`;

/** Helper to declare a track with a live recording from October 9. */
function tl1009(title: string, covered: boolean, liveFile: string, video?: string): Track {
  const tr = t(title, covered, video);
  tr.liveAudio = `${LIVE_BASE_1009}/${liveFile}`;
  return tr;
}

/** Live audio base for the Live Wire Lounge 2026-12-15 set. */
const LIVE_BASE_LW = `${AUDIO_CDN}/live/live-wire-lounge-2026-12-15`;

/** Helper to declare a track with a live recording from Live Wire Lounge. */
function tlLW(title: string, liveFile: string): Track {
  const tr = t(title, false);
  tr.liveAudio = `${LIVE_BASE_LW}/${liveFile}`;
  return tr;
}

/** Audio base for the October 26, 2026 rehearsal recordings (highest take per song). */
const REHEARSAL_BASE = `${AUDIO_CDN}/rehearsal-2026-10-26`;

/** Helper to declare a track with a rehearsal recording (not a video, not live-labelled). */
function tre(title: string, file: string): Track {
  const tr = t(title, false);
  tr.recording = `${REHEARSAL_BASE}/${file}`;
  return tr;
}

export const ALBUMS: Album[] = [
  {
    name: "Pablo Honey",
    slug: "pablo-honey",
    year: 1993,
    color: "#D4A840",
    rgb: "212,168,64",
    bg: "#0a0905",
    mode: "ambient",
    tracks: [
      t("You", false),
      t("Creep", false),
      t("How Do You Do?", false),
      t("Stop Whispering", false),
      t("Thinking About You", false),
      t("Anyone Can Play Guitar", true, "Anyone Can Play Guitar"),
      t("Ripcord", false),
      t("Vegetable", false),
      t("Prove Yourself", false),
      t("I Can't", false),
      t("Lurgee", false),
      t("Blow Out", false),
    ],
  },
  {
    name: "The Bends",
    slug: "the-bends",
    year: 1995,
    color: "#C45050",
    rgb: "196,80,80",
    bg: "#0a0505",
    mode: "pulse",
    tracks: [
      tlLW("Planet Telex", "02-planet-telex.m4a"),
      tlLW("The Bends", "04-the-bends.m4a"),
      t("High and Dry", true, "High and Dry"),
      t("Fake Plastic Trees", false),
      t("Bones", true, "Bones"),
      t("(Nice Dream)", false),
      tl17("Just", true, "07-just.m4a", "Just"),
      tlLW("My Iron Lung", "14-my-iron-lung.m4a"),
      t("Bullet Proof ... I Wish I Was", false),
      t("Black Star", false),
      tlLW("Sulk", "07-sulk.m4a"),
      t("Street Spirit (Fade Out)", true, "Street Spirit (Fade Out)"),
    ],
  },
  {
    name: "OK Computer",
    slug: "ok-computer",
    year: 1997,
    color: "#6A8AB0",
    rgb: "106,138,176",
    bg: "#05080a",
    mode: "bars",
    tracks: [
      t("Airbag", true, "Airbag"),
      tlLW("Paranoid Android", "16-paranoid-android.m4a"),
      tlLW("Subterranean Homesick Alien", "13-subterranean-homesick-alien.m4a"),
      t("Exit Music (For a Film)", true, "Exit Music (For a Film)"),
      t("Let Down", true, "Let Down"),
      t("Karma Police", true, "Karma Police"),
      t("Fitter Happier", false),
      tlLW("Electioneering", "11-electioneering.m4a"),
      tlLW("Climbing Up the Walls", "05-climbing-up-the-walls.m4a"),
      t("No Surprises", false),
      t("Lucky", true, "Lucky"),
      tl("The Tourist", true, "05-the-tourist.m4a", "The Tourist"),
      t("I Promise", true, "I Promise"),
    ],
  },
  {
    name: "Kid A",
    slug: "kid-a",
    year: 2000,
    color: "#D46A2A",
    rgb: "212,106,42",
    bg: "#0a0603",
    mode: "mountain",
    tracks: [
      t("Everything in Its Right Place", true, "Everything In Its Right Place"),
      t("Kid A", false),
      t("The National Anthem", true, "National Anthem"),
      t("How to Disappear Completely", false),
      t("Treefingers", false),
      tl("Optimistic", false, "02-optimistic.m4a"),
      t("In Limbo", false),
      t("Idioteque", true, "Idioteque"),
      tlLW("Morning Bell", "06-morning-bell.m4a"),
      t("Motion Picture Soundtrack", false),
    ],
  },
  {
    name: "Amnesiac",
    slug: "amnesiac",
    year: 2001,
    color: "#C43020",
    rgb: "196,48,32",
    bg: "#0a0302",
    mode: "rain",
    tracks: [
      t("Packt Like Sardines in a Crushd Tin Box", false),
      t("Pyramid Song", false),
      t("Pulk / Pull Revolving Doors", false),
      tlLW("You and Whose Army?", "01-you-and-whose-army.m4a"),
      t("I Might Be Wrong", true, "I Might Be Wrong"),
      t("Knives Out", true, "Knives Out"),
      t("Morning Bell / Amnesiac", false),
      t("Dollars and Cents", false),
      t("Hunting Bears", false),
      t("Like Spinning Plates", false),
      t("Life in a Glasshouse", false),
    ],
  },
  {
    name: "Hail to the Thief",
    slug: "hail-to-the-thief",
    year: 2003,
    color: "#4A8AAA",
    rgb: "74,138,170",
    bg: "#05080a",
    mode: "crystals",
    tracks: [
      tlLW("2 + 2 = 5", "12-2-plus-2-equals-5.m4a"),
      t("Sit Down. Stand Up.", false),
      t("Sail to the Moon", false),
      t("Backdrifts", false),
      tlLW("Go to Sleep", "08-go-to-sleep.m4a"),
      tlLW("Where I End and You Begin", "09-where-i-end-and-you-begin.m4a"),
      t("We Suck Young Blood", false),
      t("The Gloaming", false),
      tlLW("There There", "17-there-there.m4a"),
      t("I Will", false),
      t("A Punch Up at a Wedding", true, "A Punch Up at a Wedding"),
      tl17("Myxomatosis", true, "05-myxomatosis.m4a", "Myxomatosis"),
      t("Scatterbrain", false),
      t("A Wolf at the Door", false),
    ],
  },
  {
    name: "In Rainbows",
    slug: "in-rainbows",
    year: 2007,
    color: "#E86445",
    rgb: "232,100,69",
    bg: "#0a0603",
    mode: "drip",
    tracks: [
      tre("15 Step", "15-step.m4a"),
      tl17("Bodysnatchers", true, "02-bodysnatchers.m4a", "Bodysnatchers"),
      tlLW("Nude", "15-nude.m4a"),
      tlLW("Weird Fishes / Arpeggi", "03-weird-fishes.m4a"),
      tre("All I Need", "all-i-need.m4a"),
      t("Faust Arp", false),
      tl17("Reckoner", true, "06-reckoner.m4a", "Reckoner"),
      t("House of Cards", true, "House of Cards"),
      tl("Jigsaw Falling Into Place", true, "01-jigsaw-falling-into-place.m4a", "Jigsaw Falling Into Place"),
      t("Videotape", false),
    ],
  },
  {
    name: "The King of Limbs",
    slug: "the-king-of-limbs",
    year: 2011,
    color: "#8AAA5A",
    rgb: "138,170,90",
    bg: "#060a03",
    mode: "tree",
    tracks: [
      tlLW("Bloom", "10-bloom.m4a"),
      t("Morning Mr Magpie", false),
      t("Little by Little", false),
      t("Feral", false),
      t("Lotus Flower", true, "Lotus Flower"),
      t("Codex", false),
      t("Give Up the Ghost", true, "Give Up the Ghost"),
      t("Separator", false),
    ],
  },
  {
    name: "A Moon Shaped Pool",
    slug: "a-moon-shaped-pool",
    year: 2016,
    color: "#8AA0C0",
    rgb: "138,160,192",
    bg: "#05050a",
    mode: "moon",
    tracks: [
      tl("Burn the Witch", true, "07-burn-the-witch.m4a", "Burn the Witch"),
      t("Daydreaming", false),
      t("Decks Dark", true, "Decks Dark"),
      t("Desert Island Disk", false),
      t("Ful Stop", false),
      t("Glass Eyes", false),
      tl("Identikit", false, "06-identikit.m4a"),
      t("The Numbers", false),
      t("Present Tense", false),
      t("Tinker Tailor Soldier Sailor Rich Man Poor Man Beggar Man Thief", false),
      t("True Love Waits", false),
    ],
  },
];

export interface LiveSet {
  title: string;
  date: string;
  dateShort: string;
  venue: string;
  city: string;
  /** Ordered track entries: album slug + track slug for lookup. */
  tracks: { album: string; track: string }[];
}

export const LIVE_SETS: LiveSet[] = [
  {
    title: "Live at Live Wire Lounge",
    date: "December 15, 2026",
    dateShort: "Dec 15, 2026",
    venue: "Live Wire Lounge",
    city: "Chicago, IL",
    tracks: [
      { album: "amnesiac", track: "you-and-whose-army" },
      { album: "the-bends", track: "planet-telex" },
      { album: "in-rainbows", track: "weird-fishes-arpeggi" },
      { album: "the-bends", track: "the-bends" },
      { album: "ok-computer", track: "climbing-up-the-walls" },
      { album: "kid-a", track: "morning-bell" },
      { album: "the-bends", track: "sulk" },
      { album: "hail-to-the-thief", track: "go-to-sleep" },
      { album: "hail-to-the-thief", track: "where-i-end-and-you-begin" },
      { album: "the-king-of-limbs", track: "bloom" },
      { album: "ok-computer", track: "electioneering" },
      { album: "hail-to-the-thief", track: "2-2-5" },
      { album: "ok-computer", track: "subterranean-homesick-alien" },
      { album: "the-bends", track: "my-iron-lung" },
      { album: "in-rainbows", track: "nude" },
      { album: "ok-computer", track: "paranoid-android" },
      { album: "hail-to-the-thief", track: "there-there" },
    ],
  },
  {
    title: "Live at Montrose Saloon",
    date: "October 9, 2026",
    dateShort: "Oct 9, 2026",
    venue: "Montrose Saloon",
    city: "Chicago, IL",
    tracks: [
      { album: "in-rainbows", track: "weird-fishes-arpeggi" },
      { album: "hail-to-the-thief", track: "2-2-5" },
      { album: "ok-computer", track: "subterranean-homesick-alien" },
      { album: "the-bends", track: "the-bends" },
    ],
  },
  {
    title: "Live at Montrose Saloon",
    date: "September 25, 2026",
    dateShort: "Sep 25, 2026",
    venue: "Montrose Saloon",
    city: "Chicago, IL",
    tracks: [
      { album: "in-rainbows", track: "jigsaw-falling-into-place" },
      { album: "kid-a", track: "optimistic" },
      { album: "ok-computer", track: "climbing-up-the-walls" },
      { album: "hail-to-the-thief", track: "go-to-sleep" },
      { album: "ok-computer", track: "the-tourist" },
      { album: "a-moon-shaped-pool", track: "identikit" },
      { album: "a-moon-shaped-pool", track: "burn-the-witch" },
      { album: "in-rainbows", track: "nude" },
      { album: "the-bends", track: "planet-telex" },
      { album: "hail-to-the-thief", track: "there-there" },
    ],
  },
  {
    title: "Live at Montrose Saloon",
    date: "July 17, 2026",
    dateShort: "Jul 17, 2026",
    venue: "Montrose Saloon",
    city: "Chicago, IL",
    tracks: [
      { album: "amnesiac", track: "you-and-whose-army" },
      { album: "in-rainbows", track: "bodysnatchers" },
      { album: "hail-to-the-thief", track: "2-2-5" },
      { album: "in-rainbows", track: "weird-fishes-arpeggi" },
      { album: "hail-to-the-thief", track: "myxomatosis" },
      { album: "in-rainbows", track: "reckoner" },
      { album: "the-bends", track: "just" },
      { album: "in-rainbows", track: "nude" },
      { album: "ok-computer", track: "paranoid-android" },
    ],
  },
];

/** Resolve a LiveSet's track entries to full Track objects with album context. */
export function liveSetTracks(set: LiveSet): { album: Album; track: Track }[] {
  const out: { album: Album; track: Track }[] = [];
  for (const e of set.tracks) {
    const album = getAlbum(e.album);
    const track = album?.tracks.find((tr) => tr.slug === e.track);
    if (album && track) out.push({ album, track });
  }
  return out;
}

export function getAlbum(slug: string): Album | undefined {
  return ALBUMS.find((a) => a.slug === slug);
}

export function coveredTracks(album: Album): Track[] {
  return album.tracks.filter((tr) => tr.covered);
}

/** Tracks with a video or a live audio recording — used for "% covered". */
export function recordedTracks(album: Album): Track[] {
  return album.tracks.filter((tr) => tr.covered || tr.liveAudio || tr.recording);
}

export function getTrack(
  albumSlug: string,
  trackSlug: string
): { album: Album; track: Track } | undefined {
  const album = getAlbum(albumSlug);
  if (!album) return undefined;
  const track = album.tracks.find((tr) => tr.slug === trackSlug && tr.covered);
  if (!track) return undefined;
  return { album, track };
}

/** Full R2 URL for a covered track's video. */
export function r2Video(track: Track): string {
  return R2_VIDEO + encodeURIComponent((track.video ?? track.title) + ".mp4");
}

const allCovered = ALBUMS.flatMap(coveredTracks);

export const COUNTS = {
  albums: ALBUMS.length,
  covered: allCovered.length,
};

// Build-time sanity: every covered track must carry an explicit R2 basename.
// Throws during `next build` if data drifts, instead of shipping a broken link.
const missingVideo = allCovered.filter((tr) => !tr.video);
if (missingVideo.length > 0) {
  throw new Error(
    `discography: covered tracks missing R2 video basename: ${missingVideo
      .map((tr) => tr.title)
      .join(", ")}`
  );
}
