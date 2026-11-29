import { ExperienceShell } from '../ExperienceShell';
import { ScriptHero } from './ScriptHero';
import { EmuScoreboard } from './EmuScoreboard';
import { KeepRightSwitch } from './KeepRightSwitch';
import { PyramidBuilder } from './PyramidBuilder';
import { DanceMeter } from './DanceMeter';
import { GoldScale } from './GoldScale';
import { SceneWords } from '../scenes/SceneWords';
import { SceneChapter } from '../scenes/SceneChapter';
import { SceneImage } from '../scenes/SceneImage';
import { SceneGallery } from '../scenes/SceneGallery';
import { SceneClip } from '../scenes/SceneClip';
import { SceneQuote } from '../scenes/SceneQuote';
import { SceneStats } from '../scenes/SceneStats';
import { SceneTimeline } from '../scenes/SceneTimeline';
import { ScenePeople } from '../scenes/ScenePeople';
import { SceneFacts } from '../scenes/SceneFacts';
import { ScriptScene, SpecialScene, StoryScript } from '../../../types/script';
import { Story } from '../../../types/story';

const SPECIALS: Record<SpecialScene, React.ComponentType> = {
  'emu-scoreboard': EmuScoreboard,
  'keep-right': KeepRightSwitch,
  'pyramid-builder': PyramidBuilder,
  'dance-meter': DanceMeter,
  'gold-scale': GoldScale
};

export function ScriptStory({ story, script }: {story: Story;script: StoryScript;}) {
  return (
    <ExperienceShell
      story={story}
      soundscape={script.soundscape}
      soundLabel={script.soundLabel}
      displayFont={script.displayFont}
      mascotMood={script.mascotMood}
      closing={script.closing}>
      
      <ScriptHero hero={script.hero} />
      {script.scenes.map((scene, i) =>
      <SceneRenderer key={i} scene={scene} />
      )}
    </ExperienceShell>);

}

function SceneRenderer({ scene }: {scene: ScriptScene;}) {
  switch (scene.kind) {
    case 'words':
      return <SceneWords text={scene.text} accent={scene.accent} />;
    case 'chapter':
      return <SceneChapter id={scene.id} number={scene.number} title={scene.title} kicker={scene.kicker} image={scene.image} tone={scene.tone} imageClassName={scene.imageClassName} />;
    case 'image':
      return <SceneImage src={scene.src} alt={scene.alt} lines={scene.lines} kicker={scene.kicker} treatment={scene.treatment} label={scene.label} align={scene.align} />;
    case 'gallery':
      return <SceneGallery title={scene.title} items={scene.items} />;
    case 'clip':
      return <SceneClip frames={scene.frames} videoSrc={scene.videoSrc || scene.video} label={scene.label} treatment={scene.treatment} />;
    case 'quote':
      return <SceneQuote quote={scene.quote} by={scene.by} tone={scene.tone} note={scene.note} speak={scene.speak} audioSrc={scene.audioSrc} />;
    case 'stats':
      return <SceneStats items={scene.items} note={scene.note} tone={scene.tone} />;
    case 'timeline':
      return <SceneTimeline title={scene.title} items={scene.items} treatment={scene.treatment} />;
    case 'people':
      return <ScenePeople title={scene.title} people={scene.people} note={scene.note} />;
    case 'facts':
      return <SceneFacts title={scene.title} items={scene.items} />;
    case 'special':{
        const Special = SPECIALS[scene.component];
        return <Special />;
      }
  }
}