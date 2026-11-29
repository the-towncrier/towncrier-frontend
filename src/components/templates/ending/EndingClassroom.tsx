import React from 'react';
import { PrinterIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';

/** Discussion questions for teachers and families, printable. */
export function EndingClassroom({ story }: TemplateProps) {
  const questions = [
  `Why do you think ${story.people[0]?.name ?? story.short} acted the way they did?`,
  `What would be different today without ${story.short}?`,
  ...story.legacy.slice(0, 1).map((l) => `“${l.title}” — do you agree this is the biggest legacy? Why?`),
  `If you could ask one question about ${story.place}, what would it be?`];

  return (
    <section className="w-full bg-crierlight px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="mx-auto max-w-3xl rounded-[28px] bg-white p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><p className="font-mono text-xs text-crier">For class & home</p><h2 className="mt-1 font-tight text-3xl font-extrabold tracking-[-0.04em]">Talk about it</h2></div>
          <button type="button" onClick={() => window.print()} className="inline-flex h-11 items-center gap-2 rounded-full bg-crier px-5 font-tight font-bold text-white"><PrinterIcon className="h-4 w-4" />Print</button>
        </div>
        <ol className="mt-8 space-y-5">
          {questions.map((q, i) => <li key={q} className="flex gap-4"><span className="font-anton text-3xl leading-none text-crier">{i + 1}</span><p className="text-lg leading-snug">{q}</p></li>)}
        </ol>
      </div>
    </section>);

}