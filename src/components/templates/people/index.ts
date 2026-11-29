import { TemplateEntry } from '../../../types/aiStory';
import { PeoplePlaybill } from './PeoplePlaybill';
import { PeopleGroupChat } from './PeopleGroupChat';
import { PeopleTradingCards } from './PeopleTradingCards';
import { PeopleCarousel } from './PeopleCarousel';
import { PeopleQuoteWall } from './PeopleQuoteWall';
import { PeopleOrbit } from './PeopleOrbit';
import { PeopleTable } from './PeopleTable';
import { PeopleStamps } from './PeopleStamps';
import { PeopleHoverList } from './PeopleHoverList';
import { PeopleProfilePoster } from './PeopleProfilePoster';
import { PeopleMonograms } from './PeopleMonograms';
import { PeopleRoster } from './PeopleRoster';
import { PeopleSpotlight } from './PeopleSpotlight';
import { PeopleCredits } from './PeopleCredits';
import { PeopleTabs } from './PeopleTabs';
import { PeoplePrints } from './PeoplePrints';
import { PeopleNameWall } from './PeopleNameWall';
import { PeopleIdCards } from './PeopleIdCards';
import { PeopleWeb } from './PeopleWeb';
import { PeopleVoices } from './PeopleVoices';

const f = (n: string) => `components/templates/people/${n}.tsx`;

export const peopleTemplates: TemplateEntry[] = [
{ id: 'trading-cards', name: 'Trading cards', use: 'Authentic archival portraits with dossier cards.', file: 'components/templates/people/PeopleTradingCards.tsx', Component: PeopleTradingCards },
{ id: 'carousel', name: 'One by one', use: 'Few people, each with large portrait.', file: 'components/templates/people/PeopleCarousel.tsx', Component: PeopleCarousel },
{ id: 'monograms', name: 'Monograms', use: 'No real portraits available.', file: f('PeopleMonograms'), Component: PeopleMonograms },
{ id: 'roster', name: 'Roster', use: 'Fast, typographic overview.', file: f('PeopleRoster'), Component: PeopleRoster },
{ id: 'spotlight', name: 'Spotlight', use: 'One clear main character.', file: f('PeopleSpotlight'), Component: PeopleSpotlight },
{ id: 'credits', name: 'Credits', use: 'Cinematic story endings.', file: f('PeopleCredits'), Component: PeopleCredits },
{ id: 'tabs', name: 'Tabs', use: 'Interactive deep-dive per person.', file: f('PeopleTabs'), Component: PeopleTabs },
{ id: 'prints', name: 'Prints', use: 'Warm, personal stories.', file: f('PeoplePrints'), Component: PeoplePrints },
{ id: 'name-wall', name: 'Name wall', use: 'Bold and exploratory.', file: f('PeopleNameWall'), Component: PeopleNameWall },
{ id: 'id-cards', name: 'ID cards', use: 'Documentary or investigative tone.', file: f('PeopleIdCards'), Component: PeopleIdCards },
{ id: 'web', name: 'Web', use: 'Relationships around one person.', file: f('PeopleWeb'), Component: PeopleWeb },
{ id: 'voices', name: 'Voices', use: 'Playful, conversational stories.', file: f('PeopleVoices'), Component: PeopleVoices },
{ id: 'playbill', name: 'Playbill', use: 'Dramatic, cinematic stories.', file: 'components/templates/people/PeoplePlaybill.tsx', Component: PeoplePlaybill },
{ id: 'group-chat', name: 'Group chat', use: 'Light, funny stories.', file: 'components/templates/people/PeopleGroupChat.tsx', Component: PeopleGroupChat },
{ id: 'trading-cards', name: 'Trading cards', use: 'Sport, heroes, younger readers.', file: 'components/templates/people/PeopleTradingCards.tsx', Component: PeopleTradingCards },
{ id: 'carousel', name: 'One by one', use: 'Few people, each important.', file: 'components/templates/people/PeopleCarousel.tsx', Component: PeopleCarousel },
{ id: 'quote-wall', name: 'Quote wall', use: 'When what they said matters.', file: 'components/templates/people/PeopleQuoteWall.tsx', Component: PeopleQuoteWall },
{ id: 'orbit', name: 'Orbit', use: 'One central figure.', file: 'components/templates/people/PeopleOrbit.tsx', Component: PeopleOrbit },
{ id: 'table', name: 'Who’s who', use: 'Big casts; reference.', file: 'components/templates/people/PeopleTable.tsx', Component: PeopleTable },
{ id: 'stamps', name: 'Stamps', use: 'National figures and heroes.', file: 'components/templates/people/PeopleStamps.tsx', Component: PeopleStamps },
{ id: 'hover-list', name: 'Name list', use: 'Typographic, editorial.', file: 'components/templates/people/PeopleHoverList.tsx', Component: PeopleHoverList },
{ id: 'profile-poster', name: 'Profile poster', use: 'Biographies.', file: 'components/templates/people/PeopleProfilePoster.tsx', Component: PeopleProfilePoster }];