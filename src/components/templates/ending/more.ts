import { TemplateEntry } from '../../../types/aiStory';
import { EndingProgress } from './EndingProgress';
import { EndingByTheNumbers } from './EndingByTheNumbers';
import { EndingPlacesVisited } from './EndingPlacesVisited';
import { EndingWordsYouMet } from './EndingWordsYouMet';
import { EndingRemember } from './EndingRemember';
import { EndingFollowTopics } from './EndingFollowTopics';
import { EndingCite } from './EndingCite';
import { EndingClassroom } from './EndingClassroom';
import { EndingAutoNext } from './EndingAutoNext';
import { EndingHearYe } from './EndingHearYe';
import { EndingQuizPrompt } from './EndingQuizPrompt';
import { EndingCopyLink } from './EndingCopyLink';
import { EndingSeries } from './EndingSeries';
import { EndingMinimalFooter } from './EndingMinimalFooter';
import { EndingWhoYouMet } from './EndingWhoYouMet';

const f = (n: string) => `components/templates/ending/${n}.tsx`;

export const endingMore: TemplateEntry[] = [
{ id: 'progress', name: 'You finished', use: 'Reward completion.', file: f('EndingProgress'), Component: EndingProgress },
{ id: 'by-the-numbers', name: 'By the numbers', use: 'Stories with strong figures.', file: f('EndingByTheNumbers'), Component: EndingByTheNumbers },
{ id: 'places-visited', name: 'Places visited', use: 'Journeys and travel stories.', file: f('EndingPlacesVisited'), Component: EndingPlacesVisited },
{ id: 'words-you-met', name: 'Words you met', use: 'Learning-focused stories.', file: f('EndingWordsYouMet'), Component: EndingWordsYouMet },
{ id: 'remember', name: 'Remember this', use: 'Learning-focused stories.', file: f('EndingRemember'), Component: EndingRemember },
{ id: 'follow-topics', name: 'Follow topics', use: 'Personalise the feed.', file: f('EndingFollowTopics'), Component: EndingFollowTopics },
{ id: 'cite', name: 'Cite this', use: 'Students and research.', file: f('EndingCite'), Component: EndingCite },
{ id: 'classroom', name: 'Talk about it', use: 'Teachers and families.', file: f('EndingClassroom'), Component: EndingClassroom },
{ id: 'auto-next', name: 'Up next', use: 'Binge reading.', file: f('EndingAutoNext'), Component: EndingAutoNext },
{ id: 'hear-ye', name: 'Hear ye', use: 'Signature Towncrier sign-off.', file: f('EndingHearYe'), Component: EndingHearYe },
{ id: 'quiz-prompt', name: 'Test yourself', use: 'Lead into a game.', file: f('EndingQuizPrompt'), Component: EndingQuizPrompt },
{ id: 'copy-link', name: 'Copy link', use: 'Simple sharing.', file: f('EndingCopyLink'), Component: EndingCopyLink },
{ id: 'series', name: 'Series', use: 'Multi-part topics.', file: f('EndingSeries'), Component: EndingSeries },
{ id: 'minimal-footer', name: 'Minimal footer', use: 'Quiet close.', file: f('EndingMinimalFooter'), Component: EndingMinimalFooter },
{ id: 'who-you-met', name: 'Who you met', use: 'Stories with a cast.', file: f('EndingWhoYouMet'), Component: EndingWhoYouMet }];