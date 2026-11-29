import { TemplateEntry } from '../../../types/aiStory';
import { IntroTldr } from './IntroTldr';
import { IntroLede } from './IntroLede';
import { IntroAtAGlance } from './IntroAtAGlance';
import { IntroGanganBrief } from './IntroGanganBrief';
import { IntroPromptAnswer } from './IntroPromptAnswer';
import { IntroTakeaways } from './IntroTakeaways';
import { IntroBigQuestion } from './IntroBigQuestion';
import { IntroStartReading } from './IntroStartReading';
import { IntroContents } from './IntroContents';
import { IntroFiveW } from './IntroFiveW';

const f = (n: string) => `components/templates/intro/${n}.tsx`;

export const introTemplates: TemplateEntry[] = [
{ id: 'tldr', name: 'TL;DR', use: 'Busy readers; any story.', file: f('IntroTldr'), Component: IntroTldr },
{ id: 'lede', name: 'Newspaper lede', use: 'Event and news-style stories.', file: f('IntroLede'), Component: IntroLede },
{ id: 'at-a-glance', name: 'At a glance', use: 'Stories with lots of context.', file: f('IntroAtAGlance'), Component: IntroAtAGlance },
{ id: 'gangan-brief', name: 'Gangan’s briefing', use: 'Friendly, younger readers.', file: f('IntroGanganBrief'), Component: IntroGanganBrief },
{ id: 'prompt-answer', name: 'Prompt → answer', use: 'Show it was made from the reader’s question.', file: f('IntroPromptAnswer'), Component: IntroPromptAnswer },
{ id: 'takeaways', name: 'Takeaways', use: 'Educational stories.', file: f('IntroTakeaways'), Component: IntroTakeaways },
{ id: 'big-question', name: 'Big question', use: 'Mysteries and “why” prompts.', file: f('IntroBigQuestion'), Component: IntroBigQuestion },
{ id: 'start-reading', name: 'Start reading', use: 'Right after a minimal hero.', file: f('IntroStartReading'), Component: IntroStartReading },
{ id: 'contents', name: 'Contents', use: 'Long stories with many chapters.', file: f('IntroContents'), Component: IntroContents },
{ id: 'five-w', name: 'Five Ws', use: 'Factual, newsy stories.', file: f('IntroFiveW'), Component: IntroFiveW }];