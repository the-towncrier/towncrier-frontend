import { TemplateEntry } from '../../../types/aiStory';
import { LegacyRipples } from './LegacyRipples';
import { LegacyForward } from './LegacyForward';
import { LegacyStatement } from './LegacyStatement';
import { LegacyCauseEffect } from './LegacyCauseEffect';
import { LegacyToday } from './LegacyToday';
import { LegacyDominoes } from './LegacyDominoes';
import { LegacyGanganVerdict } from './LegacyGanganVerdict';
import { LegacyBranches } from './LegacyBranches';
import { LegacyTicker } from './LegacyTicker';
import { LegacyScale } from './LegacyScale';

const f = (n: string) => `components/templates/legacy/${n}.tsx`;

export const legacyTemplates: TemplateEntry[] = [
{ id: 'ripples', name: 'Ripples', use: 'Brand-forward impact moment.', file: f('LegacyRipples'), Component: LegacyRipples },
{ id: 'forward', name: 'What happened next', use: 'Clear chronology after the event.', file: f('LegacyForward'), Component: LegacyForward },
{ id: 'statement', name: 'Why it matters', use: 'Reflective close.', file: f('LegacyStatement'), Component: LegacyStatement },
{ id: 'cause-effect', name: 'Cause → effect', use: 'Explainers.', file: f('LegacyCauseEffect'), Component: LegacyCauseEffect },
{ id: 'today', name: 'Still here', use: 'Places and objects that survive.', file: f('LegacyToday'), Component: LegacyToday },
{ id: 'dominoes', name: 'Dominoes', use: 'Chains of consequence.', file: f('LegacyDominoes'), Component: LegacyDominoes },
{ id: 'gangan-verdict', name: 'Gangan’s verdict', use: 'Light, friendly tone.', file: f('LegacyGanganVerdict'), Component: LegacyGanganVerdict },
{ id: 'branches', name: 'Branches', use: 'One event, many outcomes.', file: f('LegacyBranches'), Component: LegacyBranches },
{ id: 'ticker', name: 'Ticker', use: 'Punchy, newsy close.', file: f('LegacyTicker'), Component: LegacyTicker },
{ id: 'scale', name: 'Growing reach', use: 'Local-to-global impact.', file: f('LegacyScale'), Component: LegacyScale }];