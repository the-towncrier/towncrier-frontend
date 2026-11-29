import React, { useEffect, useState } from 'react';
import { Volume2Icon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { cancelSpeech, claimSpeech, releaseSpeech, speakText, speechSupported, SpeechOwner } from '../../../utils/speech';

/** Tap a place on the map to hear its note read aloud; the note is also shown as text. */
export function MediaSoundMap({ story }: TemplateProps) {
  const [i, setI] = useState<number | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [owner] = useState<SpeechOwner>(() => ({ stop: () => undefined }));
  owner.stop = () => setSpeaking(false);

  useEffect(() => () => releaseSpeech(owner), [owner]);

  const pick = (k: number) => {
    setI(k);
    if (!speechSupported()) return;
    claimSpeech(owner);
    cancelSpeech();
    setSpeaking(true);
    const p = story.places[k];
    speakText(`${p.name}. ${p.note}`, { onEnd: () => setSpeaking(false) });
  };

  const p = i !== null ? story.places[i] : null;
  return (
    <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em]">Listen around the map</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <div className="relative h-[400px] rounded-[24px] bg-crierdeep md:col-span-8">
          {story.places.map((pl, k) =>
          <button key={pl.name} type="button" onClick={() => pick(k)} aria-pressed={k === i} className="absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${pl.x}%`, top: `${pl.y}%` }}>
              <span className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-150 ${k === i ? 'bg-white text-crier' : 'bg-crier text-white hover:bg-criersoft hover:text-ink'}`}><Volume2Icon className="h-5 w-5" /></span>
              <span className="mt-1 block whitespace-nowrap text-xs font-semibold">{pl.name}</span>
            </button>
          )}
        </div>
        <div aria-live="polite" className="rounded-[24px] bg-white p-6 text-ink md:col-span-4">
          {p ?
          <>
              <p className="font-mono text-xs text-crier">{speaking ? 'Reading aloud…' : 'Place note'}</p>
              <p className="mt-2 font-tight text-2xl font-bold">{p.name}</p>
              <p className="mt-2 leading-relaxed text-ink/80">{p.note}</p>
            </> :

          <p className="text-stone">Tap a place to hear about it. The words appear here too.</p>
          }
        </div>
      </div>
    </section>);

}