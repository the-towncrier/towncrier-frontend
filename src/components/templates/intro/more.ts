import { TemplateEntry } from '../../../types/aiStory';
import { IntroDropCap } from './IntroDropCap';
import { IntroPullStat } from './IntroPullStat';
import { IntroMapContext } from './IntroMapContext';
import { IntroWhyItMatters } from './IntroWhyItMatters';
import { IntroReadingMeter } from './IntroReadingMeter';
import { IntroQuoteFirst } from './IntroQuoteFirst';
import { IntroThreeLines } from './IntroThreeLines';
import { IntroCastPreview } from './IntroCastPreview';
import { IntroPostcard } from './IntroPostcard';
import { IntroSpan } from './IntroSpan';
import { IntroHighlighter } from './IntroHighlighter';
import { IntroSpoiler } from './IntroSpoiler';
import { IntroReadOrListen } from './IntroReadOrListen';
import { IntroLevels } from './IntroLevels';
import { IntroIndexCard } from './IntroIndexCard';
import { IntroPhotoSide } from './IntroPhotoSide';
import { IntroBigSentence } from './IntroBigSentence';
import { IntroFactStrip } from './IntroFactStrip';
import { IntroWhereWhen } from './IntroWhereWhen';
import { IntroEditorsNote } from './IntroEditorsNote';
import { IntroChecklist } from './IntroChecklist';
import { IntroTags } from './IntroTags';
import { IntroNewsColumns } from './IntroNewsColumns';
import { IntroScrollCue } from './IntroScrollCue';
import { IntroTerminal } from './IntroTerminal';

const f = (n: string) => `components/templates/intro/${n}.tsx`;

export const introMore: TemplateEntry[] = [
{ id: 'drop-cap', name: 'Drop cap', use: 'Literary stories that start mid-scene.', file: f('IntroDropCap'), Component: IntroDropCap },
{ id: 'pull-stat', name: 'Pull stat', use: 'One number frames everything.', file: f('IntroPullStat'), Component: IntroPullStat },
{ id: 'map-context', name: 'Map context', use: 'Unfamiliar places.', file: f('IntroMapContext'), Component: IntroMapContext },
{ id: 'why-it-matters', name: 'Why it matters', use: 'Explainers with a clear stake.', file: f('IntroWhyItMatters'), Component: IntroWhyItMatters },
{ id: 'reading-meter', name: 'What’s inside', use: 'Set expectations before a long read.', file: f('IntroReadingMeter'), Component: IntroReadingMeter },
{ id: 'quote-first', name: 'Quote first', use: 'A famous line sets the tone.', file: f('IntroQuoteFirst'), Component: IntroQuoteFirst },
{ id: 'three-lines', name: 'Three lines', use: 'Any story; skimmable.', file: f('IntroThreeLines'), Component: IntroThreeLines },
{ id: 'cast-preview', name: 'Cast preview', use: 'Stories with many people.', file: f('IntroCastPreview'), Component: IntroCastPreview },
{ id: 'postcard', name: 'Postcard', use: 'Travel and place stories.', file: f('IntroPostcard'), Component: IntroPostcard },
{ id: 'span', name: 'Time span', use: 'Stories across many years.', file: f('IntroSpan'), Component: IntroSpan },
{ id: 'highlighter', name: 'Highlighter', use: 'Classrooms; key names stand out.', file: f('IntroHighlighter'), Component: IntroHighlighter },
{ id: 'spoiler', name: 'Spoiler', use: 'Mysteries and twists.', file: f('IntroSpoiler'), Component: IntroSpoiler },
{ id: 'read-or-listen', name: 'Read or listen', use: 'Stories with narration.', file: f('IntroReadOrListen'), Component: IntroReadOrListen },
{ id: 'levels', name: 'Pick a depth', use: 'Mixed-age audiences.', file: f('IntroLevels'), Component: IntroLevels },
{ id: 'index-card', name: 'Index card', use: 'Study notes feel.', file: f('IntroIndexCard'), Component: IntroIndexCard },
{ id: 'photo-side', name: 'Photo + summary', use: 'Image-led stories.', file: f('IntroPhotoSide'), Component: IntroPhotoSide },
{ id: 'big-sentence', name: 'Big sentence', use: 'Bold, confident openings.', file: f('IntroBigSentence'), Component: IntroBigSentence },
{ id: 'fact-strip', name: 'Fact strip', use: 'Surprising stories.', file: f('IntroFactStrip'), Component: IntroFactStrip },
{ id: 'where-when', name: 'Where & when', use: 'History and geography.', file: f('IntroWhereWhen'), Component: IntroWhereWhen },
{ id: 'editors-note', name: 'Gangan’s note', use: 'Be open about how AI made it.', file: f('IntroEditorsNote'), Component: IntroEditorsNote },
{ id: 'checklist', name: 'Checklist', use: 'Learning goals.', file: f('IntroChecklist'), Component: IntroChecklist },
{ id: 'tags', name: 'Tags', use: 'Dense stories with many names.', file: f('IntroTags'), Component: IntroTags },
{ id: 'news-columns', name: 'Broadsheet', use: 'News-style events.', file: f('IntroNewsColumns'), Component: IntroNewsColumns },
{ id: 'scroll-cue', name: 'Scroll cue', use: 'Dramatic, cinematic stories.', file: f('IntroScrollCue'), Component: IntroScrollCue },
{ id: 'terminal', name: 'Prompt terminal', use: 'AI-forward framing.', file: f('IntroTerminal'), Component: IntroTerminal }];