import React, { useState } from 'react';
import { ArrowRightIcon, CheckCircle2Icon, RotateCcwIcon } from 'lucide-react';
import { TemplateProps } from '../../../types/aiStory';
import { Gangan } from '../../mascot/Gangan';

/** A nudge to test yourself, with an interactive inline quiz when clicked. */
export function EndingQuizPrompt({ story }: TemplateProps) {
  const [started, setStarted] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const q = story.quiz[qIdx] || story.quiz[0];

  const handleNext = () => {
    setPicked(null);
    if (qIdx + 1 < story.quiz.length) {
      setQIdx(qIdx + 1);
    } else {
      setQIdx(0);
      setStarted(false);
    }
  };

  return (
    <section className="w-full bg-crierlight px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-8 md:flex-row md:items-center">
        <Gangan mood={picked !== null && picked === q.answer ? 'excited' : 'curious'} size={120} trackCursor={false} label="" />
        <div className="flex-1 w-full">
          <p className="font-mono text-xs text-ink/70">
            {started ? `Question ${qIdx + 1} of ${story.quiz.length}` : 'Think you got it?'}
          </p>
          <h2 className="mt-2 font-tight text-3xl font-extrabold leading-tight tracking-[-0.04em] text-ink md:text-4xl">
            {q.q}
          </h2>

          {!started ? (
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-crier px-6 font-tight font-bold text-white transition-transform hover:scale-[1.02] active:scale-95"
            >
              Take the {story.quiz.length}-question quiz
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          ) : (
            <div className="mt-6 space-y-2.5">
              {q.options.map((opt, idx) => {
                const isSelected = picked === idx;
                const isCorrect = idx === q.answer;
                const showResult = picked !== null;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setPicked(idx)}
                    className={`flex w-full items-center justify-between rounded-2xl border-2 px-5 py-3.5 text-left font-tight font-bold transition-all ${
                      showResult
                        ? isCorrect
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                          : isSelected
                          ? 'border-rose-500 bg-rose-50 text-rose-950'
                          : 'border-ink/10 bg-white/60 text-ink/50'
                        : 'border-ink/15 bg-white text-ink hover:border-crier'
                    }`}
                  >
                    <span>{opt}</span>
                    {showResult && isCorrect && <CheckCircle2Icon className="h-5 w-5 text-emerald-600" />}
                  </button>
                );
              })}

              {picked !== null && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/80 p-4 text-sm text-ink">
                  <p className="font-medium">
                    <strong className={picked === q.answer ? 'text-emerald-700' : 'text-crier'}>
                      {picked === q.answer ? 'Spot on! ' : 'Not quite — '}
                    </strong>
                    {q.why}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-full bg-crier px-4 py-2 font-tight text-xs font-bold text-white"
                  >
                    {qIdx + 1 < story.quiz.length ? (
                      <>
                        Next question <ArrowRightIcon className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Restart <RotateCcwIcon className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}