import React, { useState } from 'react';
import { CheckIcon, Loader2Icon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

type State = 'idle' | 'sending' | 'sent' | 'error';

/** "Spot something off?" A short correction form. */
export function EndingCorrection({ story }: TemplateProps) {
  const [text, setText] = useState('');
  const [state, setState] = useState<State>('idle');
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) return setState('error');
    setState('sending');
    window.setTimeout(() => setState('sent'), 700);
  };
  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-2xl">
        <h2 className="font-tight text-4xl font-extrabold tracking-[-0.05em] text-ink">Spot something off?</h2>
        <p className="mt-2 text-stone">AI Studio stories are checked against sources, but history is messy. Help us fix “{story.short}”.</p>
        {state === 'sent' ?
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-crier px-5 py-3 font-tight font-bold text-white"><CheckIcon className="h-5 w-5" /> Thanks. Our researchers will take a look.</p> :

        <form onSubmit={submit} noValidate className="mt-6">
            <label htmlFor={`fix-${story.id}`} className="sr-only">What should we fix?</label>
            <textarea id={`fix-${story.id}`} value={text} onChange={(e) => {setText(e.target.value);if (state === 'error') setState('idle');}} rows={4} placeholder="What’s wrong, and where did you read otherwise?" className="w-full rounded-[18px] border-2 border-transparent bg-white p-4 text-ink placeholder:text-stone focus:border-crier focus:outline-none" />
            {state === 'error' && <p className="mt-1 text-sm font-semibold text-[#c8331a]">Tell us a little more (at least 10 characters).</p>}
            <button type="submit" disabled={state === 'sending'} className="mt-3 inline-flex h-12 items-center gap-2 rounded-full bg-crier px-6 font-tight font-bold text-white">{state === 'sending' && <Loader2Icon className="h-4 w-4 animate-spin" />} Send correction</button>
          </form>
        }
      </div>
    </section>);

}