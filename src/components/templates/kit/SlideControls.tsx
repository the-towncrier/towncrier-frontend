import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from 'lucide-react';

interface Props {
  i: number;
  count: number;
  playing: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggle: () => void;
  onGo: (k: number) => void;
  /** dark = for use on ink / blue backgrounds. */
  tone?: 'light' | 'dark';
}

/** Prev / play-pause / next plus slide dots. Shared by every slideshow template. */
export function SlideControls({ i, count, playing, onPrev, onNext, onToggle, onGo, tone = 'light' }: Props) {
  const btn = tone === 'dark' ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-crierlight text-crier hover:bg-criersoft';
  const main = tone === 'dark' ? 'bg-white text-crier' : 'bg-crier text-white';
  const dot = (on: boolean) => on ? tone === 'dark' ? 'w-8 bg-white' : 'w-8 bg-crier' : tone === 'dark' ? 'w-2.5 bg-white/30' : 'w-2.5 bg-criersoft';
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <button type="button" onClick={onPrev} aria-label="Previous slide" className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 ${btn}`}><ChevronLeftIcon className="h-5 w-5" /></button>
        <button type="button" onClick={onToggle} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} className={`flex h-12 w-12 items-center justify-center rounded-full ${main}`}>{playing ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="ml-0.5 h-5 w-5" />}</button>
        <button type="button" onClick={onNext} aria-label="Next slide" className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150 ${btn}`}><ChevronRightIcon className="h-5 w-5" /></button>
      </div>
      <div className="flex items-center gap-1.5">
        {Array.from({ length: count }).map((_, k) =>
        <button key={k} type="button" onClick={() => onGo(k)} aria-label={`Go to slide ${k + 1}`} aria-current={k === i ? 'true' : undefined} className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${dot(k === i)}`} />
        )}
      </div>
      <span className={`font-mono text-xs ${tone === 'dark' ? 'text-criersoft' : 'text-stone'}`}>{i + 1} / {count}</span>
    </div>);

}