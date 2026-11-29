import { ExperienceShell } from '../ExperienceShell';
import { StoryHero } from './StoryHero';
import { MidnightChapter } from './MidnightChapter';
import { SceneChapter } from '../scenes/SceneChapter';
import { SceneImage } from '../scenes/SceneImage';
import { SceneWords } from '../scenes/SceneWords';
import { SceneQuote } from '../scenes/SceneQuote';
import { SceneTimeline } from '../scenes/SceneTimeline';
import { ScenePeople } from '../scenes/ScenePeople';
import { SceneClip } from '../scenes/SceneClip';
import { SceneGallery } from '../scenes/SceneGallery';
import { SceneFacts } from '../scenes/SceneFacts';
import { IMG, afterStops, cast, finalDaysClip, independenceFacts, roadStops, sawGallery, independenceVideoUrl } from '../../../data/independence';
import { Story } from '../../../types/story';

export function IndependenceStory({ story }: {story: Story;}) {
  return (
    <ExperienceShell
      story={story}
      soundscape="night-crowd"
      soundLabel="a midnight crowd, talking drums and fireworks"
      displayFont="Anton"
      closing={{ line: 'Not the last page. The first one.', sub: 'Lagos · 1 October 1960' }}>
      
      <StoryHero />
      <SceneChapter id="before" number="01" title="The backstory" kicker="one colony, many nations" image={IMG.colonialLagos} imageClassName="archival" />
      <SceneImage
        src={IMG.colonialLagos}
        alt="The Marina waterfront in colonial Lagos"
        treatment="archival"
        kicker="The Marina, Lagos · illustrative"
        lines={['1914. Britain glues North and South together.', 'One colony. 250+ languages.', 'Nobody asked the people.']} />
      
      <SceneQuote quote="Nigeria is not a nation. It is a mere geographical expression." by="Obafemi Awolowo · 1947" tone="accent" />
      <SceneChapter id="road" number="02" title="The road" kicker="46 years of arguing" />
      <SceneTimeline title="Getting there" items={roadStops} treatment="archival" />
      <SceneChapter id="cast" number="03" title="The cast" tone="surface" />
      <ScenePeople kicker="hover a face" title="Who’s who" people={cast} note="Historical archival portraits." />
      <SceneChapter id="drama" number="04" title="The drama" image={IMG.rally} imageClassName="archival" kicker="March 1953" />
      <SceneWords text="The South said 1956. The North said ‘as soon as practicable’. Four words. Nearly broke everything." accent={['1956', 'practicable', 'Four']} />
      <SceneClip
        videoSrc={independenceVideoUrl}
        frames={finalDaysClip}
        label="Lagos · Sept 1960 · motion sequence"
        treatment="archival"
      />
      <SceneChapter id="moment" number="05" title="The moment" kicker="30 September, 11:59 PM" />
      <MidnightChapter />
      <SceneQuote
        quote="Today is Independence Day. At last, our great day has arrived."
        by="Sir Abubakar Tafawa Balewa · 1 October 1960"
        speak
        note="Read aloud by your browser’s voice, not an archival recording." />
      
      <SceneGallery title="What people saw" items={sawGallery} />
      <SceneChapter id="after" number="06" title="What came next" tone="accent" />
      <SceneTimeline title="The party ends. The work begins." items={afterStops} />
      <SceneFacts items={independenceFacts} />
    </ExperienceShell>);

}