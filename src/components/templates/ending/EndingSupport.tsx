import React, { useState } from 'react';
import { HeartIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TemplateProps } from '../../../types/aiStory';

const AMOUNTS = ['₦2,000', '₦5,000', '₦10,000'];

/** Ask for support right when the reader is most grateful. */
export function EndingSupport({ story }: TemplateProps) {
  const [amt, setAmt] = useState(1);
  return (
    <section className="grid w-full md:grid-cols-2">
      <div className="relative min-h-[320px]">
        <img src={story.photos[5]?.src ?? story.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="bg-crier px-6 py-14 text-white md:px-14">
        <h2 className="font-tight text-4xl font-extrabold leading-[1] tracking-[-0.05em] md:text-6xl">Stories like this take weeks in the archive.</h2>
        <p className="mt-4 text-criersoft">No ads. Just readers keeping the drum beating.</p>
        <div className="mt-8 flex gap-2" role="radiogroup" aria-label="Amount">
          {AMOUNTS.map((a, i) =>
          <button key={a} type="button" role="radio" aria-checked={amt === i} onClick={() => setAmt(i)} className={`h-14 flex-1 rounded-full font-tight text-lg font-bold transition-colors duration-150 ${amt === i ? 'bg-white text-crier' : 'bg-white/10 hover:bg-white/20'}`}>{a}</button>
          )}
        </div>
        <Link
          to={`/support?amount=${AMOUNTS[amt].replace(/\D/g, '')}`}
          className="mt-4 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-tc-sun font-tight text-lg font-bold text-ink hover:opacity-90 transition-opacity"
        >
          <HeartIcon className="h-5 w-5 text-ink" /> Support with {AMOUNTS[amt]}
        </Link>
      </div>
    </section>);

}