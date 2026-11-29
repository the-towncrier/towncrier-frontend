import { TemplateEntry } from '../../../types/aiStory';
import { GameTimelineDrag } from './GameTimelineDrag';
import { GameTrueFalseRapid } from './GameTrueFalseRapid';
import { GameBingo } from './GameBingo';
import { GameHigherLower } from './GameHigherLower';
import { GameWordSearch } from './GameWordSearch';
import { GamePhotoGuess } from './GamePhotoGuess';
import { GamePlaceMatch } from './GamePlaceMatch';
import { GameYearMatch } from './GameYearMatch';
import { GameWhoAmI } from './GameWhoAmI';
import { GameOddOneOut } from './GameOddOneOut';
import { GameFinishQuote } from './GameFinishQuote';
import { GameTermMatch } from './GameTermMatch';
import { GameRevealTiles } from './GameRevealTiles';
import { GameScratchCard } from './GameScratchCard';
import { GameCategorySort } from './GameCategorySort';

const f = (n: string) => `components/templates/game/${n}.tsx`;

export const gameMore: TemplateEntry[] = [
{ id: 'timeline-drag', name: 'Drag to order', use: 'Chronology practice.', file: f('GameTimelineDrag'), Component: GameTimelineDrag },
{ id: 'true-false-rapid', name: 'True or false', use: 'Fast myth-busting.', file: f('GameTrueFalseRapid'), Component: GameTrueFalseRapid },
{ id: 'bingo', name: 'Story bingo', use: 'Read-along for kids.', file: f('GameBingo'), Component: GameBingo },
{ id: 'higher-lower', name: 'Earlier or later', use: 'Timeline-heavy stories.', file: f('GameHigherLower'), Component: GameHigherLower },
{ id: 'word-search', name: 'Word search', use: 'Vocabulary, younger readers.', file: f('GameWordSearch'), Component: GameWordSearch },
{ id: 'photo-guess', name: 'Zoom guess', use: 'Image-rich stories.', file: f('GamePhotoGuess'), Component: GamePhotoGuess },
{ id: 'place-match', name: 'Find the place', use: 'Geography.', file: f('GamePlaceMatch'), Component: GamePlaceMatch },
{ id: 'year-match', name: 'Match the year', use: 'Timeline recall.', file: f('GameYearMatch'), Component: GameYearMatch },
{ id: 'who-am-i', name: 'Who am I?', use: 'Stories with a cast.', file: f('GameWhoAmI'), Component: GameWhoAmI },
{ id: 'odd-one-out', name: 'Odd one out', use: 'Quick attention check.', file: f('GameOddOneOut'), Component: GameOddOneOut },
{ id: 'finish-quote', name: 'Finish the line', use: 'Famous quotes.', file: f('GameFinishQuote'), Component: GameFinishQuote },
{ id: 'term-match', name: 'Match the words', use: 'After a glossary.', file: f('GameTermMatch'), Component: GameTermMatch },
{ id: 'reveal-tiles', name: 'Reveal the picture', use: 'Quiz with a payoff.', file: f('GameRevealTiles'), Component: GameRevealTiles },
{ id: 'scratch-card', name: 'Scratch card', use: 'Tactile, mobile.', file: f('GameScratchCard'), Component: GameScratchCard },
{ id: 'category-sort', name: 'Sort it', use: 'Classrooms, recall.', file: f('GameCategorySort'), Component: GameCategorySort }];