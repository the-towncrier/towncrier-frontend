import { motion } from 'framer-motion';
import { ExperienceShell } from '../ExperienceShell';
import { AbaHero } from './AbaHero';
import { AbaSpreadMap } from './AbaSpreadMap';
import { SceneChapter } from '../scenes/SceneChapter';
import { SceneWords } from '../scenes/SceneWords';
import { SceneImage } from '../scenes/SceneImage';
import { SceneStats } from '../scenes/SceneStats';
import { SceneClip } from '../scenes/SceneClip';
import { SceneTimeline } from '../scenes/SceneTimeline';
import { SceneFacts } from '../scenes/SceneFacts';
import { SceneQuote } from '../scenes/SceneQuote';
import { ABA_IMG, abaClip, abaFacts, abaStats, abaVideoUrl, afterAba } from '../../../data/aba';
import { Story } from '../../../types/story';

export function AbaStory({ story }: {story: Story;}) {
  return (
    <ExperienceShell
      story={story}
      soundscape="solemn"
      soundLabel="a low drone and wind, kept quiet on purpose"
      displayFont="'Instrument Serif'"
      mascotMood="listening"
      closing={{ line: 'They were told to be counted. They made themselves impossible to ignore.', sub: 'Ogu Umunwanyi · 1929' }}>
      
      <AbaHero />
      <SceneChapter id="question" number="I" title="The question" kicker="Oloko · 18 November 1929" />
      <SceneWords text="A man came to count her goats. Nwanyeruwa asked him one question: was your mother counted?" accent={['question', 'mother']} />
      <SceneImage
        src={ABA_IMG.market}
        alt="Traditional palm oil extraction and village livelihoods in southeastern Nigeria"
        lines={['Taxing palm oil trade meant taxing women’s survival.', 'The British ruled through ‘warrant chiefs’.', 'Women were written out.']}
        label="Historical archive" />
      
      <SceneChapter id="sitting" number="II" title="Sitting on a man" image={ABA_IMG.sitting} />
      <SceneImage
        src={ABA_IMG.sitting}
        alt="Igbo women gathered together in solidarity outside compound"
        lines={['Thousands of women arrived.', 'They sang his wrongs. Loudly.', 'They stayed until he was arrested.']} />
      
      <AbaSpreadMap />
      <SceneStats items={abaStats} tone="surface" note="Historians’ estimates" />
      <SceneClip
        videoSrc={abaVideoUrl}
        frames={abaClip}
        label="Owerri & Calabar provinces · historical sequence"
      />

      <section className="flex min-h-screen flex-col items-center justify-center bg-[#05080f] px-6 py-20 text-center text-[#eef1ff]">
        <div className="max-w-3xl">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.3 }} className="font-mono text-xs uppercase tracking-[0.3em] text-[#8d95b8]">
            16 December 1929 · Opobo
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.3, delay: 0.15 }} className="mt-10 font-display text-6xl leading-[1.02] md:text-8xl">
            Troops opened fire.
          </motion.p>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.3, delay: 0.3 }} className="mx-auto mt-10 max-w-md text-lg text-[#eef1ff]/75">
            At least fifty women died during the uprising. No one was punished.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.4, delay: 0.4 }} className="mx-auto mt-10 max-w-md overflow-hidden rounded-md border border-[#8d95b8]/20 shadow-2xl">
            <img src="/images/aba/mock-grave-1929.jpg" alt="The Mock Grave memorial site of the 1929 Women’s War at Opobo" className="w-full object-cover" />
            <p className="bg-[#0b1020] py-2 font-mono text-[11px] text-[#8d95b8]">Historical memorial site · Opobo</p>
          </motion.div>
        </div>
      </section>

      <SceneQuote quote="Women should not, and would not, be taxed." by="What the women told the 1930 inquiry · paraphrased" tone="accent" />
      <SceneChapter id="changed" number="III" title="What changed" tone="surface" />
      <SceneTimeline title="The system didn’t survive." items={afterAba} />
      <SceneFacts title="The parts textbooks skip" items={abaFacts} />
    </ExperienceShell>);

}