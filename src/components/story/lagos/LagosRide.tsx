import { vehicles } from '../../../data/lagos';

export function LagosRide() {
  return (
    <section className="py-24 md:py-32">
      <h2 className="px-6 font-display text-5xl leading-none md:px-16 md:text-8xl">Getting around.</h2>
      <p className="mt-3 px-6 text-sm opacity-60 md:px-16">Swipe →</p>
      <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:px-16 scroll-pl-6 md:scroll-pl-16">
        {vehicles.map((v) => (
          <li
            key={v.name}
            className="group relative flex h-[420px] w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] p-7 md:w-[320px] shadow-lg border border-white/10"
            style={{ backgroundColor: v.bg, color: v.fg }}
          >
            {v.image && (
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={v.image}
                  alt={v.imageAlt || v.name}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 opacity-60 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />
              </div>
            )}
            <div className="relative z-10 flex h-full w-full flex-col">
              <span className="self-start rounded-full border border-white/30 bg-black/40 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-md">
                {v.tag}
              </span>
              <h3 className="mt-auto font-display text-5xl md:text-6xl leading-none text-white drop-shadow-md">
                {v.name}
              </h3>
              <p className="mt-4 text-lg font-medium leading-snug text-white/95 drop-shadow">
                {v.quote}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>);

}