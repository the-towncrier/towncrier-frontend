import { TemplateEntry } from '../../../types/aiStory';
import { EndingNextStory } from './EndingNextStory';
import { EndingShare } from './EndingShare';
import { EndingSources } from './EndingSources';
import { EndingInBrief } from './EndingInBrief';
import { EndingAskGangan } from './EndingAskGangan';
import { EndingSupport } from './EndingSupport';
import { EndingRelated } from './EndingRelated';
import { EndingCredits } from './EndingCredits';
import { EndingNewsletter } from './EndingNewsletter';
import { EndingTheEnd } from './EndingTheEnd';
import { EndingRecap } from './EndingRecap';
import { EndingTakeaway } from './EndingTakeaway';
import { EndingCertificate } from './EndingCertificate';
import { EndingQuoteCard } from './EndingQuoteCard';
import { EndingDiscuss } from './EndingDiscuss';
import { EndingCorrection } from './EndingCorrection';
import { EndingRequest } from './EndingRequest';
import { EndingGanganBye } from './EndingGanganBye';
import { EndingTryAnother } from './EndingTryAnother';
import { EndingChapterJump } from './EndingChapterJump';

const f = (n: string) => `components/templates/ending/${n}.tsx`;

export const endingTemplates: TemplateEntry[] = [
{ id: 'next-story', name: 'Next story', use: 'Keep readers moving.', file: f('EndingNextStory'), Component: EndingNextStory },
{ id: 'share', name: 'Share card', use: 'Viral, surprising stories.', file: f('EndingShare'), Component: EndingShare },
{ id: 'sources', name: 'Sources', use: 'Every story; builds trust.', file: f('EndingSources'), Component: EndingSources },
{ id: 'in-brief', name: 'In brief', use: 'Long stories; quick recap.', file: f('EndingInBrief'), Component: EndingInBrief },
{ id: 'ask-gangan', name: 'Ask Gangan', use: 'Hand off to AI Studio.', file: f('EndingAskGangan'), Component: EndingAskGangan },
{ id: 'support', name: 'Support', use: 'Research-heavy stories.', file: f('EndingSupport'), Component: EndingSupport },
{ id: 'related', name: 'Related', use: 'Discovery and rabbit holes.', file: f('EndingRelated'), Component: EndingRelated },
{ id: 'credits', name: 'Credits', use: 'Cinematic close.', file: f('EndingCredits'), Component: EndingCredits },
{ id: 'newsletter', name: 'Newsletter', use: 'Convert first-time readers.', file: f('EndingNewsletter'), Component: EndingNewsletter },
{ id: 'the-end', name: 'The end', use: 'A bold brand sign-off.', file: f('EndingTheEnd'), Component: EndingTheEnd },
{ id: 'recap', name: 'What you now know', use: 'Educational stories.', file: f('EndingRecap'), Component: EndingRecap },
{ id: 'takeaway', name: 'Take it with you', use: 'Printable summary.', file: f('EndingTakeaway'), Component: EndingTakeaway },
{ id: 'certificate', name: 'Certificate', use: 'Kids and classrooms.', file: f('EndingCertificate'), Component: EndingCertificate },
{ id: 'quote-card', name: 'Quote card', use: 'Stories with a great line.', file: f('EndingQuoteCard'), Component: EndingQuoteCard },
{ id: 'discuss', name: 'Talk about it', use: 'Schools and book clubs.', file: f('EndingDiscuss'), Component: EndingDiscuss },
{ id: 'correction', name: 'Corrections', use: 'Every AI story; builds trust.', file: f('EndingCorrection'), Component: EndingCorrection },
{ id: 'request', name: 'Request next', use: 'Grow the request queue.', file: f('EndingRequest'), Component: EndingRequest },
{ id: 'gangan-bye', name: 'Gangan signs off', use: 'Light, friendly close.', file: f('EndingGanganBye'), Component: EndingGanganBye },
{ id: 'try-another', name: 'Ask next', use: 'Drive AI Studio usage.', file: f('EndingTryAnother'), Component: EndingTryAnother },
{ id: 'chapter-jump', name: 'Chapter jump', use: 'Long stories.', file: f('EndingChapterJump'), Component: EndingChapterJump }];