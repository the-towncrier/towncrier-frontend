import { motion } from 'framer-motion';
import { Marquee } from '../kit/Marquee';
import { FESTAC_IMG, festacCountries } from '../../../data/festac';

const LETTERS = [
{ c: 'F', bg: '#9db4f0', fg: '#14224d' },
{ c: 'E', bg: '#f1f2f4', fg: '#14224d' },
{ c: 'S', bg: '#1b2c5e', fg: '#f1f2f4' },
{ c: 'T', bg: '#9db4f0', fg: '#14224d' },
{ c: 'A', bg: '#f1f2f4', fg: '#14224d' },
{ c: 'C', bg: '#1b2c5e', fg: '#f1f2f4' }];


export function FestacHero() {
  return (
    <section id="hero" className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#14224d] pt-20 text-[#f1f2f4]">
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 md:px-12">
        <div className="flex flex-col justify-between gap-2 font-mono text-xs uppercase tracking-widest md:flex-row">
          <span>Lagos · 15.01 — 12.02.1977</span>
          <span className="opacity-70">Second World Black & African Festival of Arts and Culture</span>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {LETTERS.map((l, i) =>
          <motion.div
            key={l.c}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
            className="flex aspect-square items-center justify-center rounded-[20px] font-display text-[24vw] leading-none md:text-[12vw] lg:text-[11rem]"
            style={{ backgroundColor: l.bg, color: l.fg }}>
            
              {l.c}
            </motion.div>
          )}
        </div>

        <div className="mt-10 grid flex-1 items-center gap-10 pb-14 md:grid-cols-12">
          <div className="relative mx-auto h-44 w-44 md:col-span-3 md:h-56 md:w-56">
            <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <path id="festac-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text fontFamily="Anton" fontSize="17" letterSpacing="3" fill="#9db4f0">
                <textPath href="#festac-circle">WHEN THE WORLD CAME TO LAGOS • WHEN THE WORLD CAME TO LAGOS •</textPath>
              </text>
            </svg>
            <div className="absolute inset-[22%] flex items-center justify-center rounded-full bg-[#f1f2f4] font-display text-5xl text-[#14224d] md:text-6xl">’77</div>
          </div>
          <div className="md:col-span-5">
            <h1 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">
              When the world
              <br />
              came to <span className="text-[#9db4f0]">Lagos</span>
            </h1>
          </div>
          <p className="text-lg leading-relaxed text-[#f1f2f4]/85 md:col-span-4">
            For four weeks in 1977, tens of thousands of artists, musicians, dancers, writers and dreamers from across Africa and its diaspora descended on Lagos. It was loud. It was expensive. It was glorious.
          </p>
        </div>
      </div>

      <div className="relative h-40 overflow-hidden md:h-56">
        <img src={FESTAC_IMG.parade} alt="Delegations in colourful costume parading into a packed stadium" className="h-full w-full object-cover" />
      </div>
      <div className="bg-[#9db4f0] py-3 font-display text-2xl uppercase text-[#14224d] md:text-3xl">
        <Marquee items={festacCountries} duration={60} separator="·" />
      </div>
    </section>);

}