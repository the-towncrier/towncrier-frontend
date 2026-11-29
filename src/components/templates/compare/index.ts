import { TemplateEntry } from '../../../types/aiStory';
import { CompareSlider } from './CompareSlider';
import { CompareSplit } from './CompareSplit';
import { CompareToggle } from './CompareToggle';
import { CompareLens } from './CompareLens';
import { CompareStacked } from './CompareStacked';
import { CompareHold } from './CompareHold';
import { CompareCaptions } from './CompareCaptions';
import { ComparePolaroids } from './ComparePolaroids';
import { CompareYears } from './CompareYears';
import { CompareDiptych } from './CompareDiptych';
import { CompareVerticalWipe } from './CompareVerticalWipe';
import { CompareFlip } from './CompareFlip';
import { CompareCircleReveal } from './CompareCircleReveal';
import { CompareBlinds } from './CompareBlinds';
import { CompareHoverFade } from './CompareHoverFade';
import { CompareInset } from './CompareInset';
import { CompareTVs } from './CompareTVs';
import { CompareTimebar } from './CompareTimebar';
import { CompareGuessOlder } from './CompareGuessOlder';
import { CompareColumns } from './CompareColumns';

const f = (n: string) => `components/templates/compare/${n}.tsx`;

export const compareTemplates: TemplateEntry[] = [
{ id: 'slider', name: 'Wipe slider', use: 'Matching viewpoints, then and now.', file: f('CompareSlider'), Component: CompareSlider },
{ id: 'split', name: 'Hard split', use: 'Bold, static comparison.', file: f('CompareSplit'), Component: CompareSplit },
{ id: 'toggle', name: 'Toggle', use: 'Simple and mobile-friendly.', file: f('CompareToggle'), Component: CompareToggle },
{ id: 'lens', name: 'Lens', use: 'Detail-rich images; desktop delight.', file: f('CompareLens'), Component: CompareLens },
{ id: 'stacked', name: 'Stacked', use: 'Wide landscape shots.', file: f('CompareStacked'), Component: CompareStacked },
{ id: 'hold', name: 'Press & hold', use: 'A playful “time travel” moment.', file: f('CompareHold'), Component: CompareHold },
{ id: 'captions', name: 'Comparison table', use: 'When the details changed too.', file: f('CompareCaptions'), Component: CompareCaptions },
{ id: 'polaroids', name: 'Polaroids', use: 'Personal, scrapbook tone.', file: f('ComparePolaroids'), Component: ComparePolaroids },
{ id: 'years', name: 'Year dial', use: 'Gradual change over time.', file: f('CompareYears'), Component: CompareYears },
{ id: 'diptych', name: 'Diptych', use: 'Editorial, reflective tone.', file: f('CompareDiptych'), Component: CompareDiptych },
{ id: 'vertical-wipe', name: 'Vertical wipe', use: 'Tall images; mobile.', file: f('CompareVerticalWipe'), Component: CompareVerticalWipe },
{ id: 'flip', name: 'Flip card', use: 'Playful, tactile.', file: f('CompareFlip'), Component: CompareFlip },
{ id: 'circle-reveal', name: 'Circle reveal', use: 'A dramatic transformation.', file: f('CompareCircleReveal'), Component: CompareCircleReveal },
{ id: 'blinds', name: 'Blinds', use: 'Stylish, cinematic change.', file: f('CompareBlinds'), Component: CompareBlinds },
{ id: 'hover-fade', name: 'Hover fade', use: 'Subtle, desktop-first.', file: f('CompareHoverFade'), Component: CompareHoverFade },
{ id: 'inset', name: 'Inset', use: 'The present matters most.', file: f('CompareInset'), Component: CompareInset },
{ id: 'tvs', name: 'Old TV / new TV', use: 'Media and pop culture.', file: f('CompareTVs'), Component: CompareTVs },
{ id: 'timebar', name: 'Time bar', use: 'Emphasise the years between.', file: f('CompareTimebar'), Component: CompareTimebar },
{ id: 'guess-older', name: 'Guess which', use: 'A quick game moment.', file: f('CompareGuessOlder'), Component: CompareGuessOlder },
{ id: 'columns', name: 'Then / Now columns', use: 'Bold, labelled, clear.', file: f('CompareColumns'), Component: CompareColumns }];