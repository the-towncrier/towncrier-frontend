import { Link } from 'react-router-dom';
import { ArrowRightIcon, HeartIcon } from 'lucide-react';
import { Story } from '../../types/story';
import { SiteFooter } from '../SiteFooter';
import { TalkingGangan } from '../mascot/TalkingGangan';
import { ganganSiteLines } from '../../data/ganganLines';
import { StoryBackBar } from './ExperienceShell';
import { themeVars } from '../../utils/theme';

export function StoryInResearch({ story }: {story: Story;}) {
  return (
    <div className="min-h-screen w-full bg-s-bg text-s-fg" style={themeVars(story.theme)}>
      <StoryBackBar />
      <main>
        <section className="grain relative flex min-h-[90vh] items-end overflow-hidden">
          <img src={story.image} alt={story.imageAlt} className="absolute inset-0 h-full w-full object-cover object-top" />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative mx-auto w-full max-w-[1440px] px-6 pb-20 text-white md:px-16 md:pb-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-widest backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: story.theme.accent }} /> In research · {story.period}
            </span>
            <h1 className="mt-6 max-w-5xl font-display text-4xl sm:text-6xl uppercase leading-[0.9] md:text-8xl lg:text-9xl">{story.title}</h1>
            <p className="mt-6 sm:mt-8 max-w-2xl font-serif text-2xl sm:text-3xl leading-snug text-white/90">{story.hook}</p>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1440px] gap-12 sm:gap-20 px-4 py-12 sm:px-6 sm:py-20 md:px-16 md:py-36 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-5xl uppercase leading-none md:text-6xl">We’re still digging</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed opacity-80">{story.summary}</p>
            <p className="mt-16 font-mono text-xs uppercase tracking-widest opacity-60">The planned chapters</p>
            <ol className="mt-6">
              {story.chapters.map((c, i) =>
              <li key={c} className="flex items-baseline gap-8 border-t border-s-muted py-6">
                  <span className="w-8 font-display text-xl text-s-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-3xl">{c}</span>
                </li>
              )}
            </ol>
          </div>

          <aside className="flex flex-col items-start lg:col-span-5 lg:pt-4">
            <TalkingGangan lines={ganganSiteLines.research} size={170} mood="sleepy" bubbleClassName="w-64" />
            <div className="mt-12 flex flex-wrap gap-3">
              <Link to="/support" className="inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-s-accent py-2 pl-6 pr-2 text-sm font-semibold text-s-on-accent transition-transform duration-150 active:scale-[0.98]">
                Fund this story
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/15">
                  <HeartIcon className="h-4 w-4" />
                </span>
              </Link>
              <Link to="/" className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-current px-6 py-[15px] text-sm font-semibold transition-opacity hover:opacity-80">
                Finished stories <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </div>);

}