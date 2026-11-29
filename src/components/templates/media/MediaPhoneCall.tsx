import React from 'react';
import { PhoneIcon, PhoneOffIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';
import { Gangan } from '../../mascot/Gangan';

/** "Gangan is calling…" Answer to hear the story. */
export function MediaPhoneCall({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle } = usePlayback(m.seconds);
  const line = m.transcript[Math.min(m.transcript.length - 1, Math.floor(progress * m.transcript.length))];
  return (
    <section className="flex w-full justify-center bg-crierlight px-6 py-16 md:py-20">
      <div className="flex h-[560px] w-[290px] flex-col items-center rounded-[44px] border-[8px] border-ink bg-crier px-6 py-10 text-center text-white">
        <p className="font-mono text-xs text-criersoft">{playing ? formatTime(t) : 'incoming call'}</p>
        <div className="mt-6"><Gangan mood={playing ? 'excited' : 'happy'} talking={playing} size={140} trackCursor={false} label="" /></div>
        <p className="mt-4 font-tight text-2xl font-bold">Gangan</p>
        <p className="text-sm text-criersoft">{playing ? m.title : 'is calling about ' + story.short}</p>
        <p className="mt-6 min-h-[72px] text-sm text-white/85" aria-live="polite">{playing ? `“${line}”` : ''}</p>
        <div className="mt-auto flex gap-10">
          {playing ?
          <button type="button" onClick={toggle} aria-label="Hang up" className="flex h-16 w-16 items-center justify-center rounded-full bg-tc-tomato text-ink"><PhoneOffIcon className="h-7 w-7" /></button> :

          <button type="button" onClick={toggle} aria-label="Answer" className="flex h-16 w-16 items-center justify-center rounded-full bg-tc-sun text-ink"><PhoneIcon className="h-7 w-7" /></button>
          }
        </div>
      </div>
    </section>);

}