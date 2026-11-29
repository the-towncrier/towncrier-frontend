import { TemplateEntry } from '../../../types/aiStory';
import { PeopleCircles } from './PeopleCircles';
import { PeoplePolaroids } from './PeoplePolaroids';
import { PeopleCover } from './PeopleCover';
import { PeopleLanyards } from './PeopleLanyards';
import { PeopleFlipCards } from './PeopleFlipCards';
import { PeopleDossier } from './PeopleDossier';
import { PeopleAvatarStack } from './PeopleAvatarStack';
import { PeoplePortraitWall } from './PeoplePortraitWall';
import { PeopleBusinessCards } from './PeopleBusinessCards';
import { PeopleVersus } from './PeopleVersus';
import { PeopleRoundTable } from './PeopleRoundTable';
import { PeopleMarquee } from './PeopleMarquee';
import { PeopleSpeechRow } from './PeopleSpeechRow';
import { PeopleEntrances } from './PeopleEntrances';
import { PeopleSwissGrid } from './PeopleSwissGrid';

const f = (n: string) => `components/templates/people/${n}.tsx`;

export const peopleMore: TemplateEntry[] = [
{ id: 'circles', name: 'Circles', use: 'Any cast; simple default.', file: f('PeopleCircles'), Component: PeopleCircles },
{ id: 'polaroids', name: 'Polaroids', use: 'Families and friends.', file: f('PeoplePolaroids'), Component: PeoplePolaroids },
{ id: 'cover', name: 'Magazine cover', use: 'Celebrities and icons.', file: f('PeopleCover'), Component: PeopleCover },
{ id: 'lanyards', name: 'Name badges', use: 'Teams and delegations.', file: f('PeopleLanyards'), Component: PeopleLanyards },
{ id: 'flip-cards', name: 'Flip cards', use: 'Playful discovery.', file: f('PeopleFlipCards'), Component: PeopleFlipCards },
{ id: 'dossier', name: 'Dossier', use: 'Spies, crimes, investigations.', file: f('PeopleDossier'), Component: PeopleDossier },
{ id: 'avatar-stack', name: 'Avatar stack', use: 'Compact cast list.', file: f('PeopleAvatarStack'), Component: PeopleAvatarStack },
{ id: 'portrait-wall', name: 'Portrait wall', use: 'Stories with real portraits.', file: f('PeoplePortraitWall'), Component: PeoplePortraitWall },
{ id: 'business-cards', name: 'Business cards', use: 'Founders and professionals.', file: f('PeopleBusinessCards'), Component: PeopleBusinessCards },
{ id: 'versus', name: 'Face to face', use: 'Rivals or partners.', file: f('PeopleVersus'), Component: PeopleVersus },
{ id: 'round-table', name: 'Round table', use: 'Councils and meetings.', file: f('PeopleRoundTable'), Component: PeopleRoundTable },
{ id: 'marquee', name: 'Name marquee', use: 'Big, famous names.', file: f('PeopleMarquee'), Component: PeopleMarquee },
{ id: 'speech-row', name: 'Speech row', use: 'Comic, younger readers.', file: f('PeopleSpeechRow'), Component: PeopleSpeechRow },
{ id: 'entrances', name: 'In order of appearance', use: 'Long stories with a growing cast.', file: f('PeopleEntrances'), Component: PeopleEntrances },
{ id: 'swiss-grid', name: 'Type grid', use: 'No portraits available.', file: f('PeopleSwissGrid'), Component: PeopleSwissGrid }];