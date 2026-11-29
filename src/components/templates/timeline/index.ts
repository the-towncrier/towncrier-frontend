import { TemplateEntry } from '../../../types/aiStory';
import { TimelineCalendar } from './TimelineCalendar';
import { TimelineMetro } from './TimelineMetro';
import { TimelineScrubber } from './TimelineScrubber';
import { TimelineAccordion } from './TimelineAccordion';
import { TimelineTable } from './TimelineTable';
import { TimelinePhoto } from './TimelinePhoto';
import { TimelineChat } from './TimelineChat';
import { TimelineStack } from './TimelineStack';
import { TimelineTicker } from './TimelineTicker';
import { TimelinePills } from './TimelinePills';
import { TimelineHorizontal } from './TimelineHorizontal';
import { TimelineRail } from './TimelineRail';
import { TimelineBigYears } from './TimelineBigYears';
import { TimelineCards } from './TimelineCards';
import { TimelineZigzag } from './TimelineZigzag';
import { TimelineRuler } from './TimelineRuler';
import { TimelineStepper } from './TimelineStepper';
import { TimelineSpine } from './TimelineSpine';
import { TimelineGrid } from './TimelineGrid';
import { TimelineReceipt } from './TimelineReceipt';

const f = (n: string) => `components/templates/timeline/${n}.tsx`;

export const timelineTemplates: TemplateEntry[] = [
{ id: 'horizontal', name: 'Horizontal', use: 'Short sequences on desktop.', file: f('TimelineHorizontal'), Component: TimelineHorizontal },
{ id: 'rail', name: 'Rail', use: 'The safe default.', file: f('TimelineRail'), Component: TimelineRail },
{ id: 'big-years', name: 'Big years', use: 'When the dates are dramatic.', file: f('TimelineBigYears'), Component: TimelineBigYears },
{ id: 'cards', name: 'Swipe cards', use: 'Image-rich, mobile-first.', file: f('TimelineCards'), Component: TimelineCards },
{ id: 'zigzag', name: 'Zigzag', use: 'Two-sided stories and back-and-forth.', file: f('TimelineZigzag'), Component: TimelineZigzag },
{ id: 'ruler', name: 'Ruler', use: 'Spans of time and eras.', file: f('TimelineRuler'), Component: TimelineRuler },
{ id: 'stepper', name: 'Stepper', use: 'Interactive, one beat at a time.', file: f('TimelineStepper'), Component: TimelineStepper },
{ id: 'spine', name: 'Spine', use: 'Cinematic, serious stories.', file: f('TimelineSpine'), Component: TimelineSpine },
{ id: 'grid', name: 'Grid', use: 'Builds to a climax in the last cell.', file: f('TimelineGrid'), Component: TimelineGrid },
{ id: 'receipt', name: 'Receipt', use: 'Funny or absurd stories.', file: f('TimelineReceipt'), Component: TimelineReceipt },
{ id: 'calendar', name: 'Calendar pages', use: 'Few, memorable dates.', file: 'components/templates/timeline/TimelineCalendar.tsx', Component: TimelineCalendar },
{ id: 'metro', name: 'Metro line', use: 'Journeys and progressions.', file: 'components/templates/timeline/TimelineMetro.tsx', Component: TimelineMetro },
{ id: 'scrubber', name: 'Scrubber', use: 'Interactive, one event at a time.', file: 'components/templates/timeline/TimelineScrubber.tsx', Component: TimelineScrubber },
{ id: 'accordion', name: 'Accordion', use: 'Many events with detail.', file: 'components/templates/timeline/TimelineAccordion.tsx', Component: TimelineAccordion },
{ id: 'table', name: 'Chronology table', use: 'Reference and classrooms.', file: 'components/templates/timeline/TimelineTable.tsx', Component: TimelineTable },
{ id: 'photo', name: 'Photo timeline', use: 'Image-rich stories.', file: 'components/templates/timeline/TimelinePhoto.tsx', Component: TimelinePhoto },
{ id: 'chat', name: 'Live updates', use: 'Fast-moving events.', file: 'components/templates/timeline/TimelineChat.tsx', Component: TimelineChat },
{ id: 'stack', name: 'Stacking cards', use: 'Dramatic build-ups.', file: 'components/templates/timeline/TimelineStack.tsx', Component: TimelineStack },
{ id: 'ticker', name: 'Ticker', use: 'A quick summary strip.', file: 'components/templates/timeline/TimelineTicker.tsx', Component: TimelineTicker },
{ id: 'pills', name: 'Year chips', use: 'Compact, mobile-friendly.', file: 'components/templates/timeline/TimelinePills.tsx', Component: TimelinePills }];