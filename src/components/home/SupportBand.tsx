import { Link } from 'react-router-dom';
import { ArrowUpRightIcon } from 'lucide-react';
import { TowncrierMark } from '../brand/TowncrierLogo';

export function SupportBand() {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-[28px] sm:rounded-[32px] bg-crierlight p-6 sm:p-10 text-ink md:p-14">
      <TowncrierMark className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 text-crier/10" />
      <h2 className="relative font-tight text-3xl sm:text-4xl md:text-5xl font-bold leading-[1] tracking-[-0.04em]">
        Keep the stories <span className="font-serif font-normal italic">loud.</span>
      </h2>
      <p className="relative mt-3 max-w-sm text-sm sm:text-base text-ink/75">Every story takes months of research, archives, audio and design. You make the next one happen.</p>
      <div className="relative mt-auto flex flex-wrap gap-2 pt-6 sm:pt-10">
        {['Research', 'Archives', 'Audio', 'Photography'].map((t) =>
        <span key={t} className="rounded-full bg-white/35 px-3 py-1.5 text-xs font-semibold">{t}</span>
        )}
      </div>
      <Link to="/support" className="relative mt-6 inline-flex items-center gap-3 self-start whitespace-nowrap rounded-full bg-ink py-2 pl-5 pr-2 text-sm font-semibold text-canvas">
        Support Towncrier
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-canvas text-ink">
          <ArrowUpRightIcon className="h-4 w-4" />
        </span>
      </Link>
    </div>);

}