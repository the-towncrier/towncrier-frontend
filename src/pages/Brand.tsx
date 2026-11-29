import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { TowncrierMark, TowncrierWordmark } from '../components/brand/TowncrierLogo';
import { TalkingGangan } from '../components/mascot/TalkingGangan';
import { ganganSiteLines } from '../data/ganganLines';
import { publishedStories } from '../data/stories';
import { SEOHead } from '../components/SEOHead';

const LOOP = [
{ word: 'Discover', line: 'Browse a living archive of real stories.' },
{ word: 'Enter', line: 'Step inside. Pictures, sound, motion.' },
{ word: 'Request', line: 'Ask for the story nobody has told yet.' },
{ word: 'Support', line: 'Fund the research behind the next one.' }];


const PALETTE = [
{ name: 'Ink', hex: '#0F131C', cls: 'bg-ink text-canvas' },
{ name: 'Cloud', hex: '#F1F2F4', cls: 'bg-canvas text-ink ring-1 ring-hair' },
{ name: 'Crier Blue', hex: '#1F3C88', cls: 'bg-crier text-white' },
{ name: 'Slate', hex: '#667085', cls: 'bg-stone text-canvas' }];


export function Brand() {
  return (
    <div className="min-h-screen w-full bg-ink">
      <SEOHead
        title="About Towncrier · History is Loud"
        description="Towncrier turns real events, people and places into stories you step inside. Less reading. More feeling. Starting in Nigeria, heading everywhere."
      />
      <SiteHeader />
      <main className="px-3 pb-3 pt-24 md:px-4 md:pb-4 md:pt-28">
        {/* Manifesto */}
        <section className="grid items-center gap-16 overflow-hidden rounded-[36px] bg-ink px-6 pb-20 pt-24 text-canvas ring-1 ring-white/10 md:px-16 md:pb-28 md:pt-32 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-canvas/50">About Towncrier</p>
            <h1 className="mt-8 font-tight text-6xl font-bold leading-[0.92] tracking-[-0.05em] md:text-8xl">
              History is loud.
              <br />
              <span className="font-serif font-normal italic text-criersoft">We just turn it up.</span>
            </h1>
            <p className="mt-10 max-w-xl text-lg leading-relaxed text-canvas/65">
              Towncrier turns real events, people and places into stories you step inside. Less reading. More feeling. Starting in Nigeria, heading everywhere.
            </p>
          </div>
          <div className="flex flex-col items-center lg:col-span-4">
            <TalkingGangan lines={ganganSiteLines.about} size={160} bubbleClassName="w-56" />
          </div>
        </section>

        {/* The name */}
        <section className="mt-3 rounded-[28px] sm:rounded-[36px] bg-canvas px-4 py-12 sm:px-6 sm:py-20 text-ink md:mt-4 md:px-16 md:py-36">
          <div className="grid gap-10 md:gap-16 lg:grid-cols-12 lg:gap-20">
            <h2 className="font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em] lg:col-span-5">
              Why the
              <br />
              <span className="font-serif font-normal italic text-stone">name?</span>
            </h2>
            <div className="space-y-6 sm:space-y-8 text-lg sm:text-xl md:text-2xl leading-relaxed text-ink/80 lg:col-span-7">
              <p>Before newspapers, before radio, one person walked into the square and told everyone what happened.</p>
              <p>That’s us. Except the square is your phone, and the stories come with photos, maps, music and a talking drum.</p>
            </div>
          </div>

          <ol className="mt-12 sm:mt-28 grid gap-px overflow-hidden rounded-[20px] sm:rounded-[28px] bg-hair md:mt-40 md:grid-cols-4">
            {LOOP.map((s, i) =>
            <motion.li
              key={s.word}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.25, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
              className="flex min-h-[220px] sm:min-h-[280px] flex-col bg-paperwhite p-6 sm:p-8 md:p-10">
              
                <span className="font-mono text-xs text-stone">{i + 1} → {i === LOOP.length - 1 ? 1 : i + 2}</span>
                <p className="mt-auto font-tight text-3xl sm:text-4xl font-bold tracking-tight">{s.word}</p>
                <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-stone">{s.line}</p>
              </motion.li>
            )}
          </ol>
        </section>

        {/* Gangan */}
        <section className="mt-3 grid overflow-hidden rounded-[28px] sm:rounded-[36px] bg-crierlight text-ink md:mt-4 lg:grid-cols-2">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-6 sm:py-20 md:px-16 md:py-32">
            <h2 className="font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
              Meet Gangan.
              <br />
              <span className="font-serif font-normal italic">The original town crier.</span>
            </h2>
            <p className="mt-6 sm:mt-8 max-w-md text-base sm:text-lg leading-relaxed text-ink/75">
              Yoruba talking drums could mimic speech and carry news between towns. Gangan does the same inside every story: tips, facts, and the occasional drumroll.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center bg-ink/[0.06] px-4 py-12 sm:px-6 sm:py-20">
            <TalkingGangan lines={['Tap me. Go on.', ...ganganSiteLines.home]} size={typeof window !== 'undefined' && window.innerWidth < 640 ? 170 : 240} bubbleClassName="w-60 sm:w-64" />
          </div>
        </section>

        {/* Identity */}
        <section className="mt-3 rounded-[28px] sm:rounded-[36px] bg-canvas px-4 py-12 sm:px-6 sm:py-20 text-ink md:mt-4 md:px-16 md:py-36">
          <div className="grid gap-10 md:gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <h2 className="font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
                The O is
                <br />
                <span className="font-serif font-normal italic text-stone">the button.</span>
              </h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-stone">
                One voice, rippling outward. The ripple replaces the O in “town”, and inside every story it becomes the sound switch.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="flex aspect-[4/3] items-center justify-center rounded-[28px] bg-paperwhite"><TowncrierWordmark className="text-5xl md:text-6xl" /></div>
              <div className="flex aspect-[4/3] items-center justify-center rounded-[28px] bg-ink text-canvas"><TowncrierWordmark className="text-5xl md:text-6xl" live /></div>
              <div className="flex aspect-[4/3] items-center justify-center rounded-[28px] bg-crier"><TowncrierMark className="h-24 w-24 text-white" /></div>
              <div className="flex aspect-[4/3] items-end justify-center gap-6 rounded-[28px] bg-paperwhite pb-10">
                {[16, 28, 44, 64].map((s) =>
                <div key={s} className="flex flex-col items-center gap-3">
                    <div style={{ width: s, height: s }}>
                      <TowncrierMark className="h-full w-full text-ink" rings={s < 24 ? 1 : 2} />
                    </div>
                    <span className="font-mono text-[10px] text-stone">{s}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-28 grid grid-cols-2 gap-4 md:mt-40 md:grid-cols-4">
            {PALETTE.map((p) =>
            <div key={p.name} className={`flex aspect-square flex-col justify-between rounded-[28px] p-7 ${p.cls}`}>
                <span className="font-mono text-xs uppercase tracking-widest opacity-70">{p.hex}</span>
                <span className="font-tight text-4xl font-bold tracking-tight">{p.name}</span>
              </div>
            )}
          </div>

          <div className="mt-20 grid gap-12 border-t border-hair pt-16 md:grid-cols-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-stone">Headlines</p>
              <p className="mt-4 font-tight text-5xl font-bold tracking-[-0.05em]">Inter Tight</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-stone">The twist</p>
              <p className="mt-4 font-serif text-5xl italic">Instrument Serif</p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-stone">Labels</p>
              <p className="mt-4 font-mono text-3xl uppercase">JetBrains Mono</p>
            </div>
          </div>
        </section>

        {/* Worlds */}
        <section className="mt-3 rounded-[28px] sm:rounded-[36px] bg-ink px-4 py-12 sm:px-6 sm:py-20 text-canvas ring-1 ring-white/10 md:mt-4 md:px-16 md:py-36">
          <h2 className="max-w-3xl font-tight text-3xl sm:text-5xl md:text-7xl font-bold leading-[0.95] tracking-[-0.04em]">
            One product.
            <br />
            <span className="font-serif font-normal italic text-canvas/50">Every story, its own world.</span>
          </h2>
          <ul className="mt-10 sm:mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {publishedStories.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/story/${s.slug}`}
                  className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[24px] border border-white/15 p-6 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:shadow-2xl"
                >
                  {/* Story Preview Background Image */}
                  <img
                    src={s.image}
                    alt={s.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  {/* Vignette & Gradient Overlays for high contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/25 transition-opacity duration-300 group-hover:from-black" />

                  {/* Top: Category Pill & Brand Color Palette Dots */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="flex gap-1.5 rounded-full bg-black/40 px-2 py-1 backdrop-blur-md">
                      {[s.theme.accent, s.theme.fg, s.theme.surface].map((c) => (
                        <span
                          key={c}
                          className="h-3 w-3 rounded-full ring-1 ring-white/20"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </span>
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {s.categories?.[0] || 'Story'}
                    </span>
                  </div>

                  {/* Bottom: Story Title & Enter Link */}
                  <div className="relative z-10">
                    <span className="block font-tight text-xl font-bold leading-tight tracking-tight text-white drop-shadow-md">
                      {s.title}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-all group-hover:text-white group-hover:translate-x-0.5">
                      Enter <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>);

}