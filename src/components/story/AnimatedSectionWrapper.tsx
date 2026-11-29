import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { SectionId } from '../../types/aiStory';

interface AnimatedSectionWrapperProps {
  sectionId: SectionId;
  templateId?: string;
  children: React.ReactNode;
  className?: string;
}

const SMOOTH_SCROLL_SPRING = {
  stiffness: 95,
  damping: 26,
  mass: 0.45,
};

/**
 * Determines the specialized choreographic variant for a section + template combination
 * across all 18 sections and 400+ templates.
 */
function resolveChoreographyVariant(sectionId: SectionId, templateId = ''): string {
  const tpl = templateId.toLowerCase();

  if (tpl.includes('split') || tpl.includes('duel') || tpl.includes('versus') || sectionId === 'compare') {
    return 'split-converge';
  }
  if (tpl.includes('card') || tpl.includes('mosaic') || tpl.includes('bento') || tpl.includes('grid')) {
    return 'cards-cascade';
  }
  if (tpl.includes('poster') || tpl.includes('billboard') || tpl.includes('cinema') || tpl.includes('monument')) {
    return 'cinema-stage';
  }
  if (tpl.includes('ticker') || tpl.includes('strip') || tpl.includes('filmstrip') || tpl.includes('ribbon')) {
    return 'horizontal-reel';
  }

  switch (sectionId) {
    case 'hero':
      return 'hero-curtain';
    case 'intro':
      return 'editorial-dossier';
    case 'chapter':
      return 'act-rise';
    case 'prose':
      return 'words-illuminate';
    case 'quote':
      return 'focus-pull';
    case 'image':
      return 'darkroom-plate';
    case 'timeline':
      return 'chronicle-spine';
    case 'stats':
      return 'numeral-pop';
    case 'people':
      return 'cast-deal';
    case 'gallery':
      return 'exhibition-wall';
    case 'map':
      return 'cartography-scan';
    case 'facts':
      return 'flashcard-spring';
    case 'glossary':
      return 'lexicon-slide';
    case 'media':
      return 'cinema-stage';
    case 'game':
      return 'challenge-bounce';
    case 'legacy':
      return 'ripple-echo';
    case 'ending':
      return 'curtain-call';
    default:
      return 'act-rise';
  }
}

/**
 * Scroll-linked & viewport-choreographed section wrapper.
 * 1. Drives outer section scroll physics (FlowReveal / SceneChapter style) in the active eye-line.
 * 2. Attaches a live IntersectionObserver to inner headings, narrative paragraphs, cards, numerals,
 *    and archival plates so text and visuals animate dynamically as the reader scrolls through each section.
 */
export function AnimatedSectionWrapper({
  sectionId,
  templateId = '',
  children,
  className = '',
}: AnimatedSectionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const variant = resolveChoreographyVariant(sectionId, templateId);

  // Active reading zone entrance: begins when section top enters at 92% of viewport height
  // and settles right when the section reaches the reader's eye-line (32% from top).
  const { scrollYProgress: enterProgress } = useScroll({
    target: ref,
    offset: ['start 0.92', 'start 0.32'],
  });

  // Exit / pass-through progress for subtle depth parallax as the user scrolls past
  const { scrollYProgress: passProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const p = useSpring(enterProgress, SMOOTH_SCROLL_SPRING);
  const pass = useSpring(passProgress, SMOOTH_SCROLL_SPRING);

  const opacity = useTransform(p, [0, 0.25, 1], [0.12, 0.65, 1]);
  const y = useTransform(p, [0, 1], [56, 0]);
  const scale = useTransform(p, [0, 1], [0.96, 1]);
  const cinemaScale = useTransform(p, [0, 1], [0.93, 1]);
  const quoteBlur = useTransform(p, [0, 0.85, 1], ['blur(10px)', 'blur(2px)', 'blur(0px)']);
  const subtleRotateX = useTransform(p, [0, 1], [4, 0]);
  const ambientY = useTransform(pass, [0, 0.5, 1], [18, 0, -18]);

  // Observe inner typography, paragraphs, cards, and images so each element animates when in the reader's eye-line
  useEffect(() => {
    if (reduceMotion) return;
    const container = ref.current;
    if (!container) return;

    const timer = window.setTimeout(() => {
      if (!container) return;

      // 1. Headings (h1, h2, h3)
      const headings = Array.from(container.querySelectorAll<HTMLElement>('h1, h2, h3'));
      headings.forEach((el, idx) => {
        if (el.closest('[data-tc-ignore-anim]')) return;
        el.setAttribute('data-tc-el', 'heading');
        el.style.setProperty('--tc-stagger', `${Math.min(idx, 6) * 70}ms`);
      });

      // 2. Narrative Paragraphs & Blockquotes (SceneWords / FlowReveal style illumination)
      const paragraphs = Array.from(container.querySelectorAll<HTMLElement>('p, blockquote'));
      paragraphs.forEach((el, idx) => {
        if (el.closest('[data-tc-ignore-anim]') || el.closest('button')) return;
        const isMonoKicker = el.classList.contains('font-mono') || el.textContent!.length < 36;
        el.setAttribute('data-tc-el', isMonoKicker ? 'kicker' : 'prose');
        el.style.setProperty('--tc-stagger', `${Math.min(idx, 8) * 65}ms`);
      });

      // 3. Cards, Figures, Articles, List Items
      const cards = Array.from(
        container.querySelectorAll<HTMLElement>('article, figure, li, [role="listitem"]')
      );
      cards.forEach((el, idx) => {
        if (el.closest('[data-tc-ignore-anim]')) return;
        el.setAttribute('data-tc-el', 'card');
        el.style.setProperty('--tc-stagger', `${Math.min(idx, 10) * 85}ms`);
      });

      // 4. Standalone Images not already inside a figure
      const images = Array.from(container.querySelectorAll<HTMLElement>('img'));
      images.forEach((el, idx) => {
        if (el.closest('figure') || el.closest('button') || el.closest('[data-tc-ignore-anim]')) return;
        el.setAttribute('data-tc-el', 'image');
        el.style.setProperty('--tc-stagger', `${Math.min(idx, 6) * 90}ms`);
      });

      const animatedNodes = Array.from(container.querySelectorAll<HTMLElement>('[data-tc-el]'));

      if (sectionId === 'hero') {
        animatedNodes.forEach((node) => node.setAttribute('data-tc-visible', 'true'));
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const target = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              target.setAttribute('data-tc-visible', 'true');
            } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
              // Reset only when scrolled back below the bottom of the screen so re-scrolling down replays smoothly
              target.setAttribute('data-tc-visible', 'false');
            }
          }
        },
        {
          threshold: 0.14,
          rootMargin: '0px 0px -10% 0px',
        }
      );

      animatedNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.88) {
          node.setAttribute('data-tc-visible', 'true');
        } else {
          node.setAttribute('data-tc-visible', 'false');
        }
        io.observe(node);
      });

      return () => io.disconnect();
    }, 40);

    return () => window.clearTimeout(timer);
  }, [sectionId, templateId, reduceMotion]);

  if (reduceMotion) {
    return (
      <div
        ref={ref}
        data-tc-section={sectionId}
        data-tc-template={templateId}
        className={`tc-story-section ${className}`}
      >
        {children}
      </div>
    );
  }

  // Hero: Immediate dramatic entrance on mount
  if (sectionId === 'hero') {
    return (
      <motion.div
        ref={ref}
        data-tc-section={sectionId}
        data-tc-template={templateId}
        data-tc-variant={variant}
        initial={{ opacity: 0, scale: 1.03, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className={`tc-story-section ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  // Quote: Typographic focus-pull blur + scale settle
  if (sectionId === 'quote') {
    return (
      <motion.div
        ref={ref}
        data-tc-section={sectionId}
        data-tc-template={templateId}
        data-tc-variant={variant}
        style={{ opacity, filter: quoteBlur, y, scale }}
        className={`tc-story-section ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  // Media / Image / Gallery / Compare: Cinema stage & darkroom plate depth
  if (
    sectionId === 'media' ||
    sectionId === 'image' ||
    sectionId === 'gallery' ||
    sectionId === 'compare'
  ) {
    return (
      <motion.div
        ref={ref}
        data-tc-section={sectionId}
        data-tc-template={templateId}
        data-tc-variant={variant}
        style={{ opacity, y, scale: cinemaScale, rotateX: subtleRotateX }}
        className={`tc-story-section ${className}`}
      >
        {children}
      </motion.div>
    );
  }

  // People / Stats / Facts / Timeline / Chapter / Prose / Legacy / Ending
  return (
    <motion.div
      ref={ref}
      data-tc-section={sectionId}
      data-tc-template={templateId}
      data-tc-variant={variant}
      style={{ opacity, y: sectionId === 'prose' ? ambientY : y, scale }}
      className={`tc-story-section ${className}`}
    >
      {children}
    </motion.div>
  );
}
