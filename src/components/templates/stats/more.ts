import { TemplateEntry } from '../../../types/aiStory';
import { StatsReceipt } from './StatsReceipt';
import { StatsFlipBoard } from './StatsFlipBoard';
import { StatsDashboard } from './StatsDashboard';
import { StatsTabs } from './StatsTabs';
import { StatsInfographic } from './StatsInfographic';
import { StatsStickyScroll } from './StatsStickyScroll';
import { StatsBadges } from './StatsBadges';
import { StatsSplitImage } from './StatsSplitImage';
import { StatsHandwritten } from './StatsHandwritten';
import { StatsReveal } from './StatsReveal';
import { StatsLabelFirst } from './StatsLabelFirst';
import { StatsWithVoice } from './StatsWithVoice';
import { StatsSwissPoster } from './StatsSwissPoster';
import { StatsOnMap } from './StatsOnMap';
import { StatsPhotoCards } from './StatsPhotoCards';

const f = (n: string) => `components/templates/stats/${n}.tsx`;

export const statsMore: TemplateEntry[] = [
{ id: 'receipt', name: 'Receipt', use: 'Wealth, costs and trade.', file: f('StatsReceipt'), Component: StatsReceipt },
{ id: 'flip-board', name: 'Flip board', use: 'Travel and transport stories.', file: f('StatsFlipBoard'), Component: StatsFlipBoard },
{ id: 'dashboard', name: 'Dashboard', use: 'One key figure with support.', file: f('StatsDashboard'), Component: StatsDashboard },
{ id: 'tabs', name: 'Tabs', use: 'Many stats, little space.', file: f('StatsTabs'), Component: StatsTabs },
{ id: 'infographic', name: 'Icons', use: 'Any story; friendly.', file: f('StatsInfographic'), Component: StatsInfographic },
{ id: 'sticky-scroll', name: 'Takeover', use: 'Dramatic, few numbers.', file: f('StatsStickyScroll'), Component: StatsStickyScroll },
{ id: 'badges', name: 'Badges', use: 'Achievements and records.', file: f('StatsBadges'), Component: StatsBadges },
{ id: 'split-image', name: 'Image + numbers', use: 'Strong photo, clean stats.', file: f('StatsSplitImage'), Component: StatsSplitImage },
{ id: 'handwritten', name: 'Circled', use: 'Casual, notebook tone.', file: f('StatsHandwritten'), Component: StatsHandwritten },
{ id: 'reveal', name: 'Tap to reveal', use: 'Surprising numbers.', file: f('StatsReveal'), Component: StatsReveal },
{ id: 'label-first', name: 'Label first', use: 'When meaning beats magnitude.', file: f('StatsLabelFirst'), Component: StatsLabelFirst },
{ id: 'with-voice', name: 'Numbers + voices', use: 'Humanise the data.', file: f('StatsWithVoice'), Component: StatsWithVoice },
{ id: 'swiss-poster', name: 'Swiss poster', use: 'Design-led, editorial.', file: f('StatsSwissPoster'), Component: StatsSwissPoster },
{ id: 'on-map', name: 'On the map', use: 'Numbers tied to places.', file: f('StatsOnMap'), Component: StatsOnMap },
{ id: 'photo-cards', name: 'Photo cards', use: 'Image-rich stories.', file: f('StatsPhotoCards'), Component: StatsPhotoCards }];