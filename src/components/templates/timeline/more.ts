import { TemplateEntry } from '../../../types/aiStory';
import { TimelineFilm } from './TimelineFilm';
import { TimelineDiary } from './TimelineDiary';
import { TimelineClippings } from './TimelineClippings';
import { TimelineClock } from './TimelineClock';
import { TimelineToScale } from './TimelineToScale';
import { TimelineKeyMoment } from './TimelineKeyMoment';
import { TimelineStairs } from './TimelineStairs';
import { TimelineStickyYear } from './TimelineStickyYear';
import { TimelineDotsMinimal } from './TimelineDotsMinimal';
import { TimelinePostIts } from './TimelinePostIts';
import { TimelineGanganWalk } from './TimelineGanganWalk';
import { TimelineImageSwap } from './TimelineImageSwap';
import { TimelineReverse } from './TimelineReverse';
import { TimelineSnapCards } from './TimelineSnapCards';
import { TimelineDecades } from './TimelineDecades';

const f = (n: string) => `components/templates/timeline/${n}.tsx`;

export const timelineMore: TemplateEntry[] = [
{ id: 'film', name: 'Film frames', use: 'Image-rich histories.', file: f('TimelineFilm'), Component: TimelineFilm },
{ id: 'diary', name: 'Diary', use: 'Personal journeys.', file: f('TimelineDiary'), Component: TimelineDiary },
{ id: 'clippings', name: 'Clippings', use: 'News-driven events.', file: f('TimelineClippings'), Component: TimelineClippings },
{ id: 'clock', name: 'Dial', use: 'Cycles and seasons.', file: f('TimelineClock'), Component: TimelineClock },
{ id: 'to-scale', name: 'To scale', use: 'Uneven gaps that matter.', file: f('TimelineToScale'), Component: TimelineToScale },
{ id: 'key-moment', name: 'Key moment', use: 'One turning point.', file: f('TimelineKeyMoment'), Component: TimelineKeyMoment },
{ id: 'stairs', name: 'The climb', use: 'Rises to power or fame.', file: f('TimelineStairs'), Component: TimelineStairs },
{ id: 'sticky-year', name: 'Sticky years', use: 'Long, detailed timelines.', file: f('TimelineStickyYear'), Component: TimelineStickyYear },
{ id: 'dots', name: 'Dots', use: 'Minimal, compact.', file: f('TimelineDotsMinimal'), Component: TimelineDotsMinimal },
{ id: 'post-its', name: 'Yarn & notes', use: 'Playful, investigative.', file: f('TimelinePostIts'), Component: TimelinePostIts },
{ id: 'gangan-walk', name: 'Gangan walks', use: 'Younger readers.', file: f('TimelineGanganWalk'), Component: TimelineGanganWalk },
{ id: 'image-swap', name: 'Image swap', use: 'Events with pictures.', file: f('TimelineImageSwap'), Component: TimelineImageSwap },
{ id: 'reverse', name: 'Backwards', use: 'Explain how today came to be.', file: f('TimelineReverse'), Component: TimelineReverse },
{ id: 'snap-cards', name: 'Swipe cards', use: 'Mobile-first.', file: f('TimelineSnapCards'), Component: TimelineSnapCards },
{ id: 'decades', name: 'By era', use: 'Long spans across centuries.', file: f('TimelineDecades'), Component: TimelineDecades }];