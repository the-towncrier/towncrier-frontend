import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

function Para({ text }: {text: string;}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { margin: '-40% 0px -40% 0px' });
  return <p ref={ref} className={`font-tight text-2xl font-semibold leading-snug tracking-[-0.02em] transition-colors duration-300 md:text-3xl ${inView ? 'text-white' : 'text-criersoft/35'}`}>{text}</p>;
}

/** The paragraph in the middle of the screen lights up; the rest dim. */
export function ProseFocusScroll({ story }: TemplateProps) {
  return (
    <section className="w-full bg-crier px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl space-y-12">
        {story.body.map((p, i) => <Para key={i} text={p} />)}
      </div>
    </section>);

}