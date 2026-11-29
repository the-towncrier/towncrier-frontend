import { TemplateEntry } from '../../../types/aiStory';
import { GameQuiz } from './GameQuiz';
import { GameRealOrNot } from './GameRealOrNot';
import { GameOrder } from './GameOrder';
import { GameGuessNumber } from './GameGuessNumber';
import { GameMapPin } from './GameMapPin';
import { GameMemory } from './GameMemory';
import { GameScramble } from './GameScramble';
import { GameDig } from './GameDig';
import { GameFillBlank } from './GameFillBlank';
import { GameDrumBeat } from './GameDrumBeat';
import { GameWhichFirst } from './GameWhichFirst';
import { GameWhoSaidIt } from './GameWhoSaidIt';
import { GameHangman } from './GameHangman';
import { GameSpeedRound } from './GameSpeedRound';
import { GameSpinWheel } from './GameSpinWheel';
import { GameJigsaw } from './GameJigsaw';
import { GameTwoTruths } from './GameTwoTruths';
import { GameMatchRoles } from './GameMatchRoles';
import { GameDecoder } from './GameDecoder';
import { GameDrumEcho } from './GameDrumEcho';

const f = (n: string) => `components/templates/game/${n}.tsx`;

export const gameTemplates: TemplateEntry[] = [
{ id: 'quiz', name: 'Quiz', use: 'End-of-story recall.', file: f('GameQuiz'), Component: GameQuiz },
{ id: 'real-or-not', name: 'Real or not?', use: 'Stories that sound fake.', file: f('GameRealOrNot'), Component: GameRealOrNot },
{ id: 'order', name: 'Put it in order', use: 'Sequence-heavy stories.', file: f('GameOrder'), Component: GameOrder },
{ id: 'guess-number', name: 'Guess the number', use: 'One jaw-dropping statistic.', file: f('GameGuessNumber'), Component: GameGuessNumber },
{ id: 'map-pin', name: 'Find it on the map', use: 'Journeys and places.', file: f('GameMapPin'), Component: GameMapPin },
{ id: 'memory', name: 'Memory match', use: 'Dates and events.', file: f('GameMemory'), Component: GameMemory },
{ id: 'scramble', name: 'Word scramble', use: 'Key names and places.', file: f('GameScramble'), Component: GameScramble },
{ id: 'dig', name: 'Archive dig', use: 'Image-led discovery.', file: f('GameDig'), Component: GameDig },
{ id: 'fill-blank', name: 'Finish the quote', use: 'Stories with a famous line.', file: f('GameFillBlank'), Component: GameFillBlank },
{ id: 'drum-beat', name: 'Talk to the drum', use: 'Gangan rhythm game; any story.', file: f('GameDrumBeat'), Component: GameDrumBeat },
{ id: 'which-first', name: 'Which came first?', use: 'Any story with a timeline.', file: f('GameWhichFirst'), Component: GameWhichFirst },
{ id: 'who-said-it', name: 'Who’s who?', use: 'Stories with a cast.', file: f('GameWhoSaidIt'), Component: GameWhoSaidIt },
{ id: 'hangman', name: 'Letter guess', use: 'Key names and words.', file: f('GameHangman'), Component: GameHangman },
{ id: 'speed-round', name: 'Speed round', use: 'Replayable, competitive.', file: f('GameSpeedRound'), Component: GameSpeedRound },
{ id: 'spin-wheel', name: 'Spin the wheel', use: 'Random discovery.', file: f('GameSpinWheel'), Component: GameSpinWheel },
{ id: 'jigsaw', name: 'Tile puzzle', use: 'One iconic image.', file: f('GameJigsaw'), Component: GameJigsaw },
{ id: 'two-truths', name: 'Two truths & a lie', use: 'Myths and surprises.', file: f('GameTwoTruths'), Component: GameTwoTruths },
{ id: 'match-roles', name: 'Who did what?', use: 'Roles and responsibilities.', file: f('GameMatchRoles'), Component: GameMatchRoles },
{ id: 'decoder', name: 'Crack the code', use: 'Secrets, wars and spies.', file: f('GameDecoder'), Component: GameDecoder },
{ id: 'drum-echo', name: 'Drum it back', use: 'Gangan memory game; any story.', file: f('GameDrumEcho'), Component: GameDrumEcho }];