import { SHOWS } from "@/lib/shows";

/**
 * Upcoming shows: venue logo, date, detail, and a tickets
 * link when the show has one.
 * The logo links to the venue's website; the venue line links
 * to the venue's Google Maps location.
 */
export default function NextShow() {
  const upcoming = SHOWS.filter((s) => s.status === "upcoming" && s.logo);
  return (
    <section aria-label="Upcoming shows" className="border-b border-white/[0.06] py-7">
      <p className="mb-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/35">
        Upcoming shows
      </p>
      <div className="space-y-8">
        {upcoming.map((show) => (
          <div key={show.date}>
            <a
              href={show.website}
              target="_blank"
              rel="noreferrer"
              className="inline-block transition-opacity hover:opacity-85"
            >
              <img
                src={show.logo}
                alt={show.venue}
                className="w-52 max-w-full rounded-[4px] bg-[#e8e2d9] px-3 py-2 sm:w-72"
              />
            </a>
            <h2 className="mt-4 text-[1.55rem] font-semibold leading-none text-white/90 sm:text-[1.9rem]">
              {show.shortDate}
            </h2>
            <p className="mt-2 text-[0.98rem] text-white/75">{show.detail}</p>
            <p className="mt-1 text-[0.95rem] text-white/45">
              <a
                href={show.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-white/75 hover:decoration-white/60"
              >
                {show.shortVenue}, {show.area}
              </a>
            </p>
            {show.ticketsUrl && (
              <a
                href={show.ticketsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-3 rounded-[4px] bg-[#e8e2d9] px-4 py-2.5 transition-opacity hover:opacity-85"
              >
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-black/80">
                  get tickets
                </span>
                {show.ticketsLogo && (
                  <img src={show.ticketsLogo} alt="" className="h-4 w-auto" />
                )}
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
