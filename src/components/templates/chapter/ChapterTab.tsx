import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TemplateProps } from '../../../types/aiStory';

/** Folder tabs for every chapter; click to switch active chapter. */
export function ChapterTab({ story }: TemplateProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const chapters = story.chapters && story.chapters.length > 0
    ? story.chapters
    : [{ title: story.title, body: story.summary || story.hook }];

  const safeIdx = Math.min(activeIdx, chapters.length - 1);
  const ch = chapters[safeIdx];

  return (
    <section className="w-full bg-crierlight px-4 sm:px-6 pt-10 sm:pt-14 md:px-14">
      {/* Folder Tab Row */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0">
        {chapters.map((c, k) => {
          const isActive = k === safeIdx;
          return (
            <button
              key={`${c.title}-${k}`}
              type="button"
              onClick={() => setActiveIdx(k)}
              aria-selected={isActive}
              role="tab"
              className={`shrink-0 rounded-t-[14px] px-5 sm:px-6 py-2.5 sm:py-3 font-mono text-xs font-semibold transition-all active:scale-95 ${
                isActive
                  ? 'bg-white text-crier shadow-sm'
                  : 'bg-criersoft/60 hover:bg-white/70 text-ink/75 hover:text-ink'
              }`}
            >
              {String(k + 1).padStart(2, '0')}
            </button>
          );
        })}
      </div>

      {/* Chapter Body Container */}
      <div className="rounded-tr-[24px] rounded-b-[24px] bg-white p-6 sm:p-10 md:p-14 shadow-sm min-h-[280px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={safeIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-crier mb-2">
              Chapter {String(safeIdx + 1).padStart(2, '0')} of {String(chapters.length).padStart(2, '0')}
            </p>
            <h2 className="font-tight text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-ink leading-tight">
              {ch.title}
            </h2>
            <p className="mt-4 sm:mt-6 max-w-3xl text-base sm:text-lg text-stone leading-relaxed">
              {ch.body}
            </p>
            {ch.image && (
              <div className="mt-6 sm:mt-8 overflow-hidden rounded-2xl max-h-[360px]">
                <img
                  src={ch.image}
                  alt={ch.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}