import { TemplateEntry } from '../../../types/aiStory';
import { FactsBigOne } from './FactsBigOne';
import { FactsAdvent } from './FactsAdvent';
import { FactsFortune } from './FactsFortune';
import { FactsQA } from './FactsQA';
import { FactsDidNow } from './FactsDidNow';
import { FactsComic } from './FactsComic';
import { FactsScrollReveal } from './FactsScrollReveal';
import { FactsDice } from './FactsDice';
import { FactsRaffle } from './FactsRaffle';
import { FactsTable } from './FactsTable';
import { FactsSnapCards } from './FactsSnapCards';
import { FactsMuseumLabels } from './FactsMuseumLabels';
import { FactsBriefs } from './FactsBriefs';
import { FactsBulbs } from './FactsBulbs';
import { FactsDated } from './FactsDated';

const f = (n: string) => `components/templates/facts/${n}.tsx`;

export const factsMore: TemplateEntry[] = [
{ id: 'big-one', name: 'The big one', use: 'One standout fact.', file: f('FactsBigOne'), Component: FactsBigOne },
{ id: 'advent', name: 'Doors', use: 'Playful discovery.', file: f('FactsAdvent'), Component: FactsAdvent },
{ id: 'fortune', name: 'Fortune', use: 'Random, delightful.', file: f('FactsFortune'), Component: FactsFortune },
{ id: 'qa', name: 'Q & A', use: 'Explainers.', file: f('FactsQA'), Component: FactsQA },
{ id: 'did-now', name: 'Did / now you know', use: 'Bold two-tone layout.', file: f('FactsDidNow'), Component: FactsDidNow },
{ id: 'comic', name: 'Comic panels', use: 'Kids and pop culture.', file: f('FactsComic'), Component: FactsComic },
{ id: 'scroll-reveal', name: 'Scroll in', use: 'Mobile reading flow.', file: f('FactsScrollReveal'), Component: FactsScrollReveal },
{ id: 'dice', name: 'Roll the die', use: 'Game moment.', file: f('FactsDice'), Component: FactsDice },
{ id: 'raffle', name: 'Raffle tickets', use: 'Fairs, markets, festivals.', file: f('FactsRaffle'), Component: FactsRaffle },
{ id: 'table', name: 'Fact file', use: 'Reference and classrooms.', file: f('FactsTable'), Component: FactsTable },
{ id: 'snap-cards', name: 'Swipe cards', use: 'Mobile-first.', file: f('FactsSnapCards'), Component: FactsSnapCards },
{ id: 'museum-labels', name: 'Museum labels', use: 'Artefacts and heritage.', file: f('FactsMuseumLabels'), Component: FactsMuseumLabels },
{ id: 'briefs', name: 'In brief', use: 'News-style stories.', file: f('FactsBriefs'), Component: FactsBriefs },
{ id: 'bulbs', name: 'Light bulbs', use: 'Science and invention.', file: f('FactsBulbs'), Component: FactsBulbs },
{ id: 'dated', name: 'Dated facts', use: 'Facts tied to moments.', file: f('FactsDated'), Component: FactsDated }];