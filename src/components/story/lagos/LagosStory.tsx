import { ExperienceShell } from '../ExperienceShell';
import { LagosHero } from './LagosHero';
import { LagosGrowth } from './LagosGrowth';
import { LagosRide } from './LagosRide';
import { SceneWords } from '../scenes/SceneWords';
import { SceneChapter } from '../scenes/SceneChapter';
import { SceneImage } from '../scenes/SceneImage';
import { SceneGallery } from '../scenes/SceneGallery';
import { SceneCompare } from '../scenes/SceneCompare';
import { SceneClip } from '../scenes/SceneClip';
import { SceneFacts } from '../scenes/SceneFacts';
import { SceneQuote } from '../scenes/SceneQuote';
import { LAGOS_IMG, dayClip, lagosFacts, lagosVideoUrl, oldLagos } from '../../../data/lagos';
import { Story } from '../../../types/story';

export function LagosStory({ story }: {story: Story;}) {
  return (
    <ExperienceShell
      story={story}
      soundscape="city"
      soundLabel="traffic rumble and danfo horns"
      displayFont="'Archivo Black'"
      closing={{ line: 'Lagos no dey carry last.', sub: 'Eko o ni baje' }}>
      
      <LagosHero />
      <SceneWords text="Named after a town in Portugal. Run by everybody. Permanently in traffic." accent={['Portugal.', 'traffic.']} />
      <SceneChapter id="eko" number="01" title="Eko" image={LAGOS_IMG.aerialOld} imageClassName="archival" kicker="before it was Lagos" />
      <SceneImage
        src={LAGOS_IMG.aerialOld}
        alt="Aerial view of Lagos Island rooftops beside the lagoon"
        treatment="archival"
        lines={['Awori fishermen. Benin warriors. Portuguese sailors.', '1861: Britain takes it.', 'Then the returnees come home.']}
        label="Illustrative image" />
      
      <SceneGallery title="Old Lagos" items={oldLagos} />
      <SceneCompare
        title="Same waterfront. 70 years apart."
        before={LAGOS_IMG.marinaOld}
        after={LAGOS_IMG.skyline}
        beforeLabel="1950s"
        afterLabel="Today"
        beforeAlt="The Marina waterfront in the 1950s"
        afterAlt="The modern Lagos Marina skyline" />
      
      <LagosGrowth />
      <SceneChapter id="daily" number="02" title="24 hours" tone="surface" kicker="sunrise to sunrise" />
      <SceneClip
        videoSrc={lagosVideoUrl}
        frames={dayClip}
        label="Lagos · 24 hours · motion sequence"
      />
      <LagosRide />
      <SceneChapter id="night" number="03" title="After dark" image={LAGOS_IMG.night} />
      <SceneImage
        src={LAGOS_IMG.shrine}
        alt="A saxophonist in a packed Lagos club"
        lines={['Highlife in the 60s.', 'Afrobeat at the Shrine in the 70s.', 'Afrobeats to the world, now.']} />
      
      <SceneQuote quote="Eko o ni baje. Lagos will not spoil." by="The city’s motto" tone="dark" />
      <SceneFacts title="Lagos cheat codes" items={lagosFacts} />
    </ExperienceShell>);

}