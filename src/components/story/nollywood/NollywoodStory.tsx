import { ExperienceShell } from '../ExperienceShell';
import { NollyHero } from './NollyHero';
import { TitleGenerator } from './TitleGenerator';
import { SceneWords } from '../scenes/SceneWords';
import { SceneClip } from '../scenes/SceneClip';
import { SceneChapter } from '../scenes/SceneChapter';
import { SceneTimeline } from '../scenes/SceneTimeline';
import { SceneImage } from '../scenes/SceneImage';
import { SceneGallery } from '../scenes/SceneGallery';
import { SceneStats } from '../scenes/SceneStats';
import { SceneFacts } from '../scenes/SceneFacts';
import { SceneQuote } from '../scenes/SceneQuote';
import { NOLLY_IMG, behindClip, beforeTapes, marketGallery, newNolly, nollyFacts, nollyStats, nollywoodVideoUrl } from '../../../data/nollywood';
import { Story } from '../../../types/story';

export function NollywoodStory({ story }: {story: Story;}) {
  return (
    <ExperienceShell
      story={story}
      soundscape="projector"
      soundLabel="a clattering projector and VCR hum"
      displayFont="Anton"
      closing={{ line: 'The end? Part 2 coming soon.', sub: 'Lagos · 1992 → forever' }}>
      
      <NollyHero />
      <SceneWords
        lines={[
          '1992.',
          'A trader has too many blank tapes.',
          'So he makes a movie to put on them.'
        ]}
        accent={['1992', 'movie']}
      />
      <SceneClip
        videoSrc={nollywoodVideoUrl}
        frames={behindClip}
        label="REC ▶ Behind the scenes · motion sequence"
      />
      <SceneChapter id="before" number="01" title="Before the tapes" tone="surface" kicker="1903 – 1990" />
      <SceneTimeline title="Take one." items={beforeTapes} />
      <SceneImage
        src={NOLLY_IMG.cinema}
        alt="Crowds outside an old single-screen cinema"
        lines={['Then the economy crashed.', 'Cinemas emptied.', 'Living rooms filled.']}
        label="Illustrative image" />
      
      <SceneChapter id="bondage" number="02" title="Living in Bondage" image={NOLLY_IMG.posterDrama} kicker="Scene 04 · Take 1" />
      <SceneWords
        lines={[
          'A man sells his soul for money.',
          'It does not go well.',
          'Hundreds of thousands of copies go very well.'
        ]}
        accent={['money', 'well.']}
      />
      <SceneGallery title="The market is the studio" items={marketGallery} />
      <SceneStats items={nollyStats} tone="accent" note="Source: UNESCO Institute for Statistics, 2009" />
      <section className="bg-s-bg px-6 py-28 md:px-16 md:py-36">
        <div className="mx-auto max-w-4xl">
          <TitleGenerator />
        </div>
      </section>
      <SceneChapter id="new" number="03" title="New Nollywood" image={NOLLY_IMG.premiere} kicker="VHS → Netflix" />
      <SceneTimeline title="Now showing everywhere." items={newNolly} />
      <SceneQuote quote="From a market stall to almost every screen on Earth." by="Towncrier" tone="accent" />
      <SceneFacts title="Plot twists" items={nollyFacts} />
    </ExperienceShell>);

}