import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { NOLLY_IMG } from '../../../data/nollywood';

export function NollyHero() {
  const [secs, setSecs] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const tc = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;

  return (
    <section id="hero" className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0a0a0a] pt-20 text-white">
      <div className="mx-auto grid w-full max-w-[1400px] flex-1 items-center gap-12 px-5 pb-16 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-widest text-white/60">A Towncrier Production · Rated E for Everyone (with a VCR)</p>
          <h1 className="mt-6 font-display uppercase leading-[0.82]">
            <span className="block text-3xl text-white md:text-4xl">How</span>
            <motion.span
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="block text-[26vw] text-[#9db4f0] lg:text-[10.5rem]">
              
              Nolly
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
              className="block text-[26vw] text-[#9db4f0] lg:text-[10.5rem]">
              
              wood
            </motion.span>
            <span className="block text-right text-3xl text-white md:text-4xl">began</span>
          </h1>
          <div className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 font-mono text-xs uppercase">
            <span className="text-white/50">Starring</span>
            <span>A trader, a warehouse of blank tapes, and a lot of audacity</span>
            <span className="text-white/50">Genre</span>
            <span>Drama · Comedy · Thriller · Business</span>
            <span className="text-white/50">Runtime</span>
            <span>1903 – today</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[2rem] bg-[#1c1c1c] p-4 shadow-[0_40px_80px_rgba(0,0,0,0.6)] md:p-6">
            <div className="scanlines grain relative aspect-[4/3] overflow-hidden rounded-[1.4rem] bg-black">
              <img src={NOLLY_IMG.vhs} alt="VHS cassettes beside a glowing CRT television" className="kenburns h-full w-full object-cover" />
              <div className="absolute inset-0 z-[3] flex flex-col justify-between p-4 font-mono text-sm text-white">
                <div className="flex justify-between">
                  <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#b5654a]" /> REC</span>
                  <span>SP ▶ 00:{tc}</span>
                </div>
                <div className="flex justify-between">
                  <span>CH 03</span>
                  <span>LAGOS · 1992</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between px-2">
              <div className="flex gap-2">
                {['#5a5a58', '#9db4f0', '#3a3a3a'].map((c) =>
                <span key={c} className="h-3 w-3 rounded-full" style={{ backgroundColor: c }} />
                )}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">Towncrier Vision</span>
            </div>
          </div>
        </div>
      </div>
      <div className="border-y border-white/10 bg-[#1a1a1a] px-5 text-[#9db4f0] py-3 font-mono text-xs uppercase tracking-widest md:px-12">
        Please be kind, rewind · Scroll to play ▼
      </div>
    </section>);

}