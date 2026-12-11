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
    <section aria-label="Upcoming shows" className="border-b border-white/[0.06] py-10">
      <p className="mb-5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/35">
        Upcoming shows
      </p>
      <div className="space-y-12">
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
                className="w-80 max-w-full rounded-[4px] bg-[#e8e2d9] px-4 py-3 sm:w-[28rem]"
              />
            </a>
            <h2 className="mt-6 text-[2.2rem] font-semibold leading-none text-white/90 sm:text-[2.8rem]">
              {show.shortDate}
            </h2>
            <p className="mt-3 text-[1.05rem] text-white/75">{show.detail}</p>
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
                className="mt-5 inline-flex items-center gap-3 rounded-[4px] bg-[#e8e2d9] px-4 py-2.5 transition-opacity hover:opacity-85"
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
