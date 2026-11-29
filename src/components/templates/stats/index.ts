import { TemplateEntry } from '../../../types/aiStory';
import { StatsScoreboard } from './StatsScoreboard';
import { StatsCountUp } from './StatsCountUp';
import { StatsBands } from './StatsBands';
import { StatsCarousel } from './StatsCarousel';
import { StatsGangan } from './StatsGangan';
import { StatsVersus } from './StatsVersus';
import { StatsTable } from './StatsTable';
import { StatsStickers } from './StatsStickers';
import { StatsMinimal } from './StatsMinimal';
import { StatsHeadline } from './StatsHeadline';
import { StatsLead } from './StatsLead';
import { StatsRow } from './StatsRow';
import { StatsStacked } from './StatsStacked';
import { StatsOnImage } from './StatsOnImage';
import { StatsBento } from './StatsBento';
import { StatsTicker } from './StatsTicker';
import { StatsGuess } from './StatsGuess';
import { StatsBroadsheet } from './StatsBroadsheet';
import { StatsRings } from './StatsRings';
import { StatsSentence } from './StatsSentence';

const f = (n: string) => `components/templates/stats/${n}.tsx`;

export const statsTemplates: TemplateEntry[] = [
{ id: 'lead', name: 'Lead number', use: 'One figure matters most.', file: f('StatsLead'), Component: StatsLead },
{ id: 'row', name: 'Row', use: 'Calm, equal facts.', file: f('StatsRow'), Component: StatsRow },
{ id: 'stacked', name: 'Stacked poster', use: 'A loud full-colour break.', file: f('StatsStacked'), Component: StatsStacked },
{ id: 'on-image', name: 'On image', use: 'Numbers tied to a place or scene.', file: f('StatsOnImage'), Component: StatsOnImage },
{ id: 'bento', name: 'Bento', use: 'Mixed weight plus a photo.', file: f('StatsBento'), Component: StatsBento },
{ id: 'ticker', name: 'Ticker', use: 'A moving breather between sections.', file: f('StatsTicker'), Component: StatsTicker },
{ id: 'guess', name: 'Guess first', use: 'Interactive; surprising numbers.', file: f('StatsGuess'), Component: StatsGuess },
{ id: 'broadsheet', name: 'Broadsheet', use: 'Historical, newsy stories.', file: f('StatsBroadsheet'), Component: StatsBroadsheet },
{ id: 'rings', name: 'Rings', use: 'Brand-forward and graphic.', file: f('StatsRings'), Component: StatsRings },
{ id: 'sentence', name: 'Sentence', use: 'When the numbers tell a story together.', file: f('StatsSentence'), Component: StatsSentence },
{ id: 'scoreboard', name: 'Scoreboard', use: 'Sport and competitions.', file: 'components/templates/stats/StatsScoreboard.tsx', Component: StatsScoreboard },
{ id: 'count-up', name: 'Count up', use: 'Big numbers that deserve a moment.', file: 'components/templates/stats/StatsCountUp.tsx', Component: StatsCountUp },
{ id: 'bands', name: 'Colour bands', use: 'Poster-style, punchy.', file: 'components/templates/stats/StatsBands.tsx', Component: StatsBands },
{ id: 'carousel', name: 'One at a time', use: 'Each number needs space.', file: 'components/templates/stats/StatsCarousel.tsx', Component: StatsCarousel },
{ id: 'gangan', name: 'Gangan presents', use: 'Younger readers.', file: 'components/templates/stats/StatsGangan.tsx', Component: StatsGangan },
{ id: 'versus', name: 'Versus', use: 'Two numbers that contrast.', file: 'components/templates/stats/StatsVersus.tsx', Component: StatsVersus },
{ id: 'table', name: 'Fact sheet', use: 'Reference and classrooms.', file: 'components/templates/stats/StatsTable.tsx', Component: StatsTable },
{ id: 'stickers', name: 'Stickers', use: 'Fun, culture stories.', file: 'components/templates/stats/StatsStickers.tsx', Component: StatsStickers },
{ id: 'minimal', name: 'Hairline grid', use: 'Serious, editorial stories.', file: 'components/templates/stats/StatsMinimal.tsx', Component: StatsMinimal },
{ id: 'headline', name: 'Number headline', use: 'One jaw-dropping figure.', file: 'components/templates/stats/StatsHeadline.tsx', Component: StatsHeadline }];