import { ExperienceShell } from '../ExperienceShell';
import { FestacHero } from './FestacHero';
import { FestacPads } from './FestacPads';
import { SceneWords } from '../scenes/SceneWords';
import { SceneStats } from '../scenes/SceneStats';
import { SceneChapter } from '../scenes/SceneChapter';
import { SceneImage } from '../scenes/SceneImage';
import { SceneClip } from '../scenes/SceneClip';
import { SceneGallery } from '../scenes/SceneGallery';
import { SceneFacts } from '../scenes/SceneFacts';
import { SceneQuote } from '../scenes/SceneQuote';
import { Marquee } from '../kit/Marquee';
import { FESTAC_IMG, festacCountries, festacFacts, festacStats, festacVideoUrl, lookGallery, openingClip } from '../../../data/festac';
import { Story } from '../../../types/story';

export function FestacStory({ story }: {story: Story;}) {
  return (
    <ExperienceShell
      story={story}
      soundscape="festival"
      soundLabel="live drums, bells and shekere"
      displayFont="'Bricolage Grotesque'"
      mascotMood="excited"
      closing={{ line: 'The whole world came. Lagos danced.', sub: 'FESTAC · 15 Jan – 12 Feb 1977' }}>
      
      <FestacHero />
      <SceneWords text="Nigeria said yes in 1966. Then postponed. And postponed. And postponed again." accent={['postponed', 'again']} />
      <SceneStats items={festacStats} tone="accent" />
      <div className="bg-[#f1f2f4] py-4 font-display text-4xl text-[#14224d] md:text-6xl">
        <Marquee items={festacCountries} duration={50} separator="·" />
      </div>
      <SceneChapter id="stage" number="01" title="The stage" image={FESTAC_IMG.theatre} kicker="Iganmu, Lagos" />
      <SceneImage
        src={FESTAC_IMG.theatre}
        alt="The National Theatre in Iganmu"
        lines={['A brand-new National Theatre.', 'Shaped like a general’s cap.', 'Coincidence? Nobody’s saying.']}
        label="Illustrative image" />
      
      <SceneClip
        videoSrc={festacVideoUrl}
        frames={openingClip}
        label="Opening day · motion sequence"
      />
      <SceneChapter id="look" number="02" title="The look" tone="accent" kicker="dressed to impress" />
      <SceneGallery title="Lagos in technicolor" items={lookGallery} />
      <SceneImage
        src={FESTAC_IMG.mask}
        alt="Illustrative carved ivory mask in the Benin court style"
        fit="contain"
        lines={['The festival’s face: Queen Idia.', 'The original? In the British Museum.', 'They said it was too fragile to travel.']}
        label="Illustrative, not the original" />
      
      <SceneChapter id="sound" number="03" title="The sound" kicker="turn it up" />
      <FestacPads />
      <SceneImage
        src={FESTAC_IMG.shrine}
        alt="Fela Kuti performing live at the Afrika Shrine in Lagos"
        fit="cover"
        lines={['Meanwhile, Fela skipped it.', 'He played the Shrine instead.', 'Six days after FESTAC ended, soldiers burned his compound.']} />
      
      <SceneQuote quote="For one month, Lagos was the capital of the Black world." by="Towncrier" tone="accent" />
      <SceneFacts items={festacFacts} />
    </ExperienceShell>);

}