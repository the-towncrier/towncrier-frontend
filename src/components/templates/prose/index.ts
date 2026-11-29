import { TemplateEntry } from '../../../types/aiStory';
import { ProseColumn } from './ProseColumn';
import { ProseColumns } from './ProseColumns';
import { ProseMarginNotes } from './ProseMarginNotes';
import { ProseWithImages } from './ProseWithImages';
import { ProseLeadSentence } from './ProseLeadSentence';
import { ProseBigType } from './ProseBigType';
import { ProseStickyImage } from './ProseStickyImage';
import { ProseTypewriter } from './ProseTypewriter';
import { ProseReadAlong } from './ProseReadAlong';
import { ProseBlueRoom } from './ProseBlueRoom';

const f = (n: string) => `components/templates/prose/${n}.tsx`;

export const proseTemplates: TemplateEntry[] = [
{ id: 'column', name: 'Reading column', use: 'Default long-form text.', file: f('ProseColumn'), Component: ProseColumn },
{ id: 'columns', name: 'Broadsheet', use: 'Dense, newsy text.', file: f('ProseColumns'), Component: ProseColumns },
{ id: 'margin-notes', name: 'Margin notes', use: 'Text with unfamiliar terms.', file: f('ProseMarginNotes'), Component: ProseMarginNotes },
{ id: 'with-images', name: 'Text + images', use: 'Image-rich stories.', file: f('ProseWithImages'), Component: ProseWithImages },
{ id: 'lead-sentence', name: 'Bold leads', use: 'Skimmable explainers.', file: f('ProseLeadSentence'), Component: ProseLeadSentence },
{ id: 'big-type', name: 'Big type', use: 'Dramatic, slow moments.', file: f('ProseBigType'), Component: ProseBigType },
{ id: 'sticky-image', name: 'Sticky image', use: 'One image that anchors the text.', file: f('ProseStickyImage'), Component: ProseStickyImage },
{ id: 'typewriter', name: 'Field report', use: 'Investigations and archives.', file: f('ProseTypewriter'), Component: ProseTypewriter },
{ id: 'read-along', name: 'Focus mode', use: 'Guided, accessible reading.', file: f('ProseReadAlong'), Component: ProseReadAlong },
{ id: 'blue-room', name: 'Blue room', use: 'An immersive brand interlude.', file: f('ProseBlueRoom'), Component: ProseBlueRoom }];