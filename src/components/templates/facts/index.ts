import { TemplateEntry } from '../../../types/aiStory';
import { FactsFlip } from './FactsFlip';
import { FactsNumbered } from './FactsNumbered';
import { FactsAccordion } from './FactsAccordion';
import { FactsOneAtATime } from './FactsOneAtATime';
import { FactsStickies } from './FactsStickies';
import { FactsMythBuster } from './FactsMythBuster';
import { FactsGanganChat } from './FactsGanganChat';
import { FactsBlurReveal } from './FactsBlurReveal';
import { FactsSwipe } from './FactsSwipe';
import { FactsHeadlines } from './FactsHeadlines';
import { FactsScratch } from './FactsScratch';
import { FactsTicker } from './FactsTicker';
import { FactsBento } from './FactsBento';
import { FactsSlot } from './FactsSlot';
import { FactsTerminal } from './FactsTerminal';
import { FactsTape } from './FactsTape';
import { FactsCountdown } from './FactsCountdown';
import { FactsImageCards } from './FactsImageCards';
import { FactsEnvelope } from './FactsEnvelope';
import { FactsPoll } from './FactsPoll';

const f = (n: string) => `components/templates/facts/${n}.tsx`;

export const factsTemplates: TemplateEntry[] = [
{ id: 'flip', name: 'Flip cards', use: 'Hook and reveal pairs.', file: f('FactsFlip'), Component: FactsFlip },
{ id: 'numbered', name: 'Numbered list', use: '“5 things you didn’t know.”', file: f('FactsNumbered'), Component: FactsNumbered },
{ id: 'accordion', name: 'Accordion', use: 'FAQ-style curiosity.', file: f('FactsAccordion'), Component: FactsAccordion },
{ id: 'one-at-a-time', name: 'One at a time', use: 'Big, single-fact moments.', file: f('FactsOneAtATime'), Component: FactsOneAtATime },
{ id: 'stickies', name: 'Sticky notes', use: 'Research-board energy.', file: f('FactsStickies'), Component: FactsStickies },
{ id: 'myth-buster', name: 'Myth buster', use: 'Correcting misconceptions.', file: f('FactsMythBuster'), Component: FactsMythBuster },
{ id: 'gangan-chat', name: 'Gangan chat', use: 'Conversational, younger readers.', file: f('FactsGanganChat'), Component: FactsGanganChat },
{ id: 'blur-reveal', name: 'Blur reveal', use: 'Surprising answers.', file: f('FactsBlurReveal'), Component: FactsBlurReveal },
{ id: 'swipe', name: 'Swipe deck', use: 'Mobile-first and tactile.', file: f('FactsSwipe'), Component: FactsSwipe },
{ id: 'headlines', name: 'Headlines', use: 'Newsy, punchy facts.', file: f('FactsHeadlines'), Component: FactsHeadlines },
{ id: 'scratch', name: 'Scratch cards', use: 'Game-like reveals.', file: f('FactsScratch'), Component: FactsScratch },
{ id: 'ticker', name: 'Double ticker', use: 'High energy, quick hits.', file: f('FactsTicker'), Component: FactsTicker },
{ id: 'bento', name: 'Bento', use: 'One big fact plus support.', file: f('FactsBento'), Component: FactsBento },
{ id: 'slot', name: 'Fact machine', use: 'Random, replayable fun.', file: f('FactsSlot'), Component: FactsSlot },
{ id: 'terminal', name: 'Terminal', use: 'Tech-flavoured or AI-forward framing.', file: f('FactsTerminal'), Component: FactsTerminal },
{ id: 'tape', name: 'Tape strips', use: 'Bold, poster-like.', file: f('FactsTape'), Component: FactsTape },
{ id: 'countdown', name: 'Countdown', use: 'Ranked facts.', file: f('FactsCountdown'), Component: FactsCountdown },
{ id: 'image-cards', name: 'Image cards', use: 'Image-rich stories.', file: f('FactsImageCards'), Component: FactsImageCards },
{ id: 'envelope', name: 'Envelopes', use: 'Secrets and hidden histories.', file: f('FactsEnvelope'), Component: FactsEnvelope },
{ id: 'poll', name: 'Did you know?', use: 'Reader engagement.', file: f('FactsPoll'), Component: FactsPoll }];