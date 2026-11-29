import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, HeartIcon, SparklesIcon } from 'lucide-react';
import { publishedStories } from '../../data/stories';
import { Story } from '../../types/story';
import { getUserStoriesFromDb, UserStoryRecord } from '../../lib/data';

interface StoryEndingProps {
  story: Story;
  line: string;
  sub?: string;
}

interface RelatedStoryItem {
  slug: string;
  title: string;
  period: string;
  image: string;
  imageAlt: string;
  authorName?: string;
  isCommunity?: boolean;
}

export function StoryEnding({ story, line, sub }: StoryEndingProps) {
  const isUserStory = Boolean(story.isUserStory || story.authorName);
  const [communityStories, setCommunityStories] = useState<RelatedStoryItem[]>([]);

  useEffect(() => {
    let isMounted = true;
    if (isUserStory) {
      getUserStoriesFromDb()
        .then((records: UserStoryRecord[]) => {
          if (!isMounted) return;
          // Filter out current story and drafts if needed
          const valid = records
            .filter((r) => r.slug !== story.slug && r.title)
            .map((r) => ({
              slug: r.slug,
              title: r.title,
              period: r.story_data?.period || 'Community Archive',
              image: r.story_data?.image || '/images/stories/research-2000.jpg',
              imageAlt: r.title,
              authorName: r.author_name || 'Community Storyteller',
              isCommunity: true,
            }));
          setCommunityStories(valid);
        })
        .catch(() => {});
    }
    return () => {
      isMounted = false;
    };
  }, [isUserStory, story.slug]);

  // Determine which related list to show:
  let related: RelatedStoryItem[] = [];

  if (isUserStory) {
    if (communityStories.length >= 3) {
      related = communityStories.slice(0, 3);
    } else {
      // Pad with curated stories
      const idx = Math.max(0, publishedStories.findIndex((s) => s.slug === story.slug));
      const fallbacks = [1, 2, 3]
        .map((n) => publishedStories[(idx + n) % publishedStories.length])
        .filter((s) => s.slug !== story.slug)
        .map((s) => ({
          slug: s.slug,
          title: s.title,
          period: s.period,
          image: s.image,
          imageAlt: s.imageAlt,
          isCommunity: false,
        }));
      related = [...communityStories, ...fallbacks].slice(0, 3);
    }
  } else {
    const idx = Math.max(0, publishedStories.findIndex((s) => s.slug === story.slug));
    related = [1, 2, 3]
      .map((n) => publishedStories[(idx + n) % publishedStories.length])
      .filter((s) => s.slug !== story.slug)
      .map((s) => ({
        slug: s.slug,
        title: s.title,
        period: s.period,
        image: s.image,
        imageAlt: s.imageAlt,
        isCommunity: false,
      }));
  }

  return (
    <>
      <section className="flex min-h-[75vh] md:min-h-screen flex-col justify-center bg-s-bg px-4 py-16 sm:px-6 sm:py-24 text-s-fg md:px-16">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-6xl font-display text-4xl sm:text-6xl leading-[0.92] md:text-[8.5rem]">
          {line}
        </motion.p>
        {sub && <p className="mt-6 sm:mt-8 font-mono text-[11px] sm:text-xs uppercase tracking-widest opacity-60">{sub}</p>}
      </section>

      <section className="bg-canvas px-0 pb-0 pt-0 text-ink md:px-4 md:pb-4 md:pt-4">
        <div className="rounded-t-[28px] sm:rounded-[28px] bg-paperwhite px-4 py-12 sm:px-8 sm:py-16 md:px-12 md:py-20">
          <div className="flex flex-col justify-between gap-4 sm:gap-6 md:flex-row md:items-end">
            <h2 className="font-tight text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Keep going.{' '}
              <span className="font-serif font-normal italic text-stone">
                {isUserStory ? 'Next world: Community stories' : 'Next world:'}
              </span>
            </h2>
            <Link
              to={isUserStory ? '/studio' : '/'}
              className="inline-flex items-center gap-2 text-sm font-semibold hover:text-crier transition-colors"
            >
              {isUserStory ? 'All community stories' : 'All stories'}{' '}
              <ArrowUpRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <ul className="mt-8 sm:mt-10 grid gap-4 md:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/story/${s.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-[20px] sm:rounded-[22px] bg-stone-900"
                >
                  <img
                    src={s.image}
                    alt={s.imageAlt}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/stories/research-2000.jpg';
                    }}
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

                  {s.isCommunity && (
                    <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-mono font-semibold text-criersoft border border-white/10">
                      <SparklesIcon className="h-3 w-3" />
                      <span>{s.authorName ? `Curated by ${s.authorName}` : 'Community Story'}</span>
                    </span>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                    <p className="font-mono text-[11px] uppercase tracking-widest text-white/75">{s.period}</p>
                    <p className="mt-2 font-tight text-2xl sm:text-3xl font-bold leading-[1.02] tracking-tight">
                      {s.title}
                    </p>
                  </div>
                  <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:rotate-45">
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[20px] sm:rounded-[22px] bg-crier p-6 sm:p-8 text-white md:flex-row md:items-center md:p-10">
            <p className="font-tight text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight">
              Learned something? <span className="font-serif font-normal italic">Help us tell the next one.</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link to="/support" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-canvas">
                <HeartIcon className="h-4 w-4" /> Support
              </Link>
              <Link to="/request" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/15 px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-white">
                Request a story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>);

}