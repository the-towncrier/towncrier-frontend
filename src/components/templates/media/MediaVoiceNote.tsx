import React from 'react';
import { PauseIcon, PlayIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { formatTime, usePlayback } from '../../../hooks/usePlayback';
import { Gangan } from '../../mascot/Gangan';

const BARS = Array.from({ length: 36 }, (_, i) => 25 + Math.abs(Math.sin(i * 1.3)) * 75);

/** A voice note from Gangan, like a message in your chats. */
export function MediaVoiceNote({ story }: TemplateProps) {
  const m = story.media;
  const { playing, t, progress, toggle } = usePlayback(m.seconds);
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:py-20">
      <div className="mx-auto flex max-w-xl items-end gap-3">
        <Gangan mood={playing ? 'excited' : 'happy'} talking={playing} size={56} trackCursor={false} label="" />
        <div className="flex-1 rounded-[24px] rounded-bl-[6px] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <button type="button" onClick={toggle} aria-label={playing ? 'Pause voice note' : 'Play voice note'} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-crier text-white">{playing ? <PauseIcon className="h-5 w-5" fill="currentColor" /> : <PlayIcon className="ml-0.5 h-5 w-5" fill="currentColor" />}</button>
            <div className="flex h-9 flex-1 items-center gap-[2px]">
              {BARS.map((h, i) => <span key={i} className={`flex-1 rounded-full ${i / BARS.length <= progress ? 'bg-crier' : 'bg-criersoft'}`} style={{ height: `${h}%` }} />)}
            </div>
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-stone"><span>{playing || t ? formatTime(t) : m.length}</span><span>Gangan · {m.title}</span></div>
        </div>
      </div>
      <p className="mt-4 text-center font-mono text-[11px] text-stone">{m.note}</p>
    </section>);

}