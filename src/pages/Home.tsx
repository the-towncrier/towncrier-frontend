import { useEffect, useState } from 'react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { HeroCollage } from '../components/home/HeroCollage';
import { FeaturedWorlds } from '../components/home/FeaturedWorlds';
import { StoryBrowser } from '../components/home/StoryBrowser';
import { WeirdRail } from '../components/home/WeirdRail';
import { GanganPick } from '../components/home/GanganPick';
import { AiStudioTeaser } from '../components/home/AiStudioTeaser';
import { RequestTeaser } from '../components/home/RequestTeaser';
import { SupportBand } from '../components/home/SupportBand';
import { FaqSection } from '../components/home/FaqSection';
import { getAllStories } from '../data/stories';
import { hydrateEditorialStoriesFromDb } from '../lib/data';
import { SEOHead } from '../components/SEOHead';

export function Home() {
  const [allStories, setAllStories] = useState(() => getAllStories());

  useEffect(() => {
    let active = true;
    hydrateEditorialStoriesFromDb()
      .then((updated) => {
        if (active && updated) {
          setAllStories(getAllStories());
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const published = allStories.filter((s) => s.status === 'published');

  return (
    <div className="min-h-screen w-full bg-ink text-bone">
      <SEOHead
        title="Towncrier — Living Digital Archive of Real History"
        description="Turn real events, people and places into stories you step inside. Less reading. More feeling. Starting in Nigeria, heading everywhere."
        image="https://thetowncrier.fyi/images/festac/festac-durbar-hero.jpg"
      />
      <SiteHeader />
      <main>
        <HeroCollage featured={published} />
        <div className="px-0 pb-0 md:px-4 md:pb-4">
          <div className="overflow-hidden rounded-t-[32px] md:rounded-[36px] bg-canvas pb-6 text-ink md:pb-6">
            <div className="mx-auto max-w-[1600px]">
              <AiStudioTeaser />
              <FeaturedWorlds stories={published} />
              <GanganPick stories={published} />
              <StoryBrowser stories={published} />
              <WeirdRail stories={allStories} />
              <FaqSection />
              <div className="grid gap-4 px-4 pt-6 sm:pt-8 md:grid-cols-2 md:gap-6 md:px-6 md:pt-16">
                <RequestTeaser />
                <SupportBand />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
