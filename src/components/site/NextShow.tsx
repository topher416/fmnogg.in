import { SHOWS } from "@/lib/shows";

/**
 * Upcoming shows, compact: one row per show — venue logo, date,
 * detail, venue link, and a tickets link when the show has one.
 * The logo links to the venue's website; the venue line links
 * to the venue's Google Maps location.
 */
export default function NextShow() {
  const upcoming = SHOWS.filter((s) => s.status === "upcoming" && s.logo);
  if (upcoming.length === 0) return null;
  return (
    <section aria-label="Upcoming shows" className="border-b border-white/[0.06] py-6">
      <div className="space-y-3">
        {upcoming.map((show, i) => (
          <div key={show.date} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {i === 0 && (
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/35">
                Next show
              </span>
            )}
            <a
              href={show.website}
              target="_blank"
              rel="noreferrer"
              className="inline-block transition-opacity hover:opacity-85"
            >
              <img
                src={show.logo}
                alt={show.venue}
                className="h-10 w-auto rounded-[3px] bg-[#e8e2d9] px-2 py-1"
              />
            </a>
            <span className="text-[1.15rem] font-semibold leading-none text-white/90">
              {show.shortDate}
            </span>
            <span className="text-[0.95rem] text-white/75">{show.detail}</span>
            <a
              href={show.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[0.9rem] text-white/45 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white/75 hover:decoration-white/60"
            >
              {show.shortVenue}, {show.area}
            </a>
            {show.ticketsUrl && (
              <a
                href={show.ticketsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-[4px] bg-[#e8e2d9] px-3.5 py-2 transition-opacity hover:opacity-85"
              >
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-black/80">
                  get tickets
                </span>
                {show.ticketsLogo && (
                  <img src={show.ticketsLogo} alt="" className="h-3.5 w-auto" />
                )}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
