import { motion } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { ABA_IMG } from '../../../data/aba';

const ULI = [
'M40 520 C160 420 260 560 380 460 S600 380 720 470',
'M60 580 C200 500 300 620 440 520 S660 440 780 540',
'M600 90 a60 60 0 1 0 0.1 0',
'M600 110 a40 40 0 1 0 0.1 0',
'M90 120 L140 170 L90 220 L140 270'];


export function AbaHero() {
  return (
    <section id="hero" className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#141a2a] pt-16 text-[#eef0f5]">
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 800 640" preserveAspectRatio="xMidYMid slice">
        {ULI.map((d, i) =>
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke={i % 2 ? '#4a5270' : '#4f6aa8'}
          strokeWidth={i < 2 ? 1.5 : 1}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 0.3, delay: 0.1 + i * 0.12, ease: [0.23, 1, 0.32, 1] }} />

        )}
      </svg>

      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 py-20 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#8d95b8]">Oloko, Owerri Province · November 1929</p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="mt-8 font-serif text-6xl leading-[0.98] md:text-8xl lg:text-[7.5rem]">
            
            It started
            <br />
            with a question.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.7 }}
            className="mt-8 font-serif text-3xl italic text-[#9db4f0] md:text-4xl">
            
            “Was your mother counted?”
          </motion.p>
          <p className="mt-10 max-w-lg text-lg leading-relaxed text-[#eef1ff]/80">
            The Aba Women’s War, <em>Ogu Umunwanyi</em>: how tens of thousands of women in southeastern Nigeria organised, sang, and shut down colonial rule across an entire region.
          </p>
          <a href="#question" className="mt-12 inline-flex items-center gap-2 text-sm text-[#eef1ff]/70 transition-colors hover:text-[#eef1ff]">
            <ChevronDownIcon className="h-4 w-4" /> Begin
          </a>
        </div>
        <div className="lg:col-span-5">
          <div className="relative">
            <img src={ABA_IMG.gathering} alt="A massive gathering of Igbo women assembled in traditional wrappers and headties during the Women’s War" className="aspect-[4/5] w-full object-cover rounded-sm shadow-xl" />
            <span className="absolute -bottom-4 -left-4 h-24 w-24 border-b-2 border-l-2 border-[#9db4f0]" />
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-[#8d95b8]">Historical reconstruction · Ogu Umunwanyi</p>
        </div>
      </div>
    </section>);

}