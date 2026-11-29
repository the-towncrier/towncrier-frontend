import { TemplateEntry } from '../../../types/aiStory';
import { QuoteTicker } from './QuoteTicker';
import { QuoteStencil } from './QuoteStencil';
import { QuoteTelegram } from './QuoteTelegram';
import { QuoteSplitTone } from './QuoteSplitTone';
import { QuoteDiagonal } from './QuoteDiagonal';
import { QuoteSquare } from './QuoteSquare';
import { QuoteSideBar } from './QuoteSideBar';
import { QuoteEcho } from './QuoteEcho';
import { QuoteHandwritten } from './QuoteHandwritten';
import { QuotePlacard } from './QuotePlacard';
import { QuoteContext } from './QuoteContext';
import { QuoteFrame } from './QuoteFrame';
import { QuoteTiles } from './QuoteTiles';
import { QuoteBookmark } from './QuoteBookmark';
import { QuotePlain } from './QuotePlain';

const f = (n: string) => `components/templates/quote/${n}.tsx`;

export const quoteMore: TemplateEntry[] = [
{ id: 'ticker', name: 'Ticker', use: 'Short, famous lines.', file: f('QuoteTicker'), Component: QuoteTicker },
{ id: 'stencil', name: 'Stencil', use: 'Graphic, one key word.', file: f('QuoteStencil'), Component: QuoteStencil },
{ id: 'telegram', name: 'Telegram', use: 'Early-1900s and wartime stories.', file: f('QuoteTelegram'), Component: QuoteTelegram },
{ id: 'split-tone', name: 'Split tone', use: 'Speaker matters as much as words.', file: f('QuoteSplitTone'), Component: QuoteSplitTone },
{ id: 'diagonal', name: 'Diagonal band', use: 'High-energy moments.', file: f('QuoteDiagonal'), Component: QuoteDiagonal },
{ id: 'square', name: 'Share card', use: 'Lines worth sharing.', file: f('QuoteSquare'), Component: QuoteSquare },
{ id: 'side-bar', name: 'Side rule', use: 'Quiet default.', file: f('QuoteSideBar'), Component: QuoteSideBar },
{ id: 'echo', name: 'Echo', use: 'Words that lasted.', file: f('QuoteEcho'), Component: QuoteEcho },
{ id: 'handwritten', name: 'Handwritten', use: 'Personal, diary-like.', file: f('QuoteHandwritten'), Component: QuoteHandwritten },
{ id: 'placard', name: 'Placard', use: 'Protests and movements.', file: f('QuotePlacard'), Component: QuotePlacard },
{ id: 'context', name: 'With context', use: 'Quotes that need background.', file: f('QuoteContext'), Component: QuoteContext },
{ id: 'frame', name: 'Ornate frame', use: 'Royalty and ceremony.', file: f('QuoteFrame'), Component: QuoteFrame },
{ id: 'tiles', name: 'Letterpress tiles', use: 'Short, punchy lines.', file: f('QuoteTiles'), Component: QuoteTiles },
{ id: 'bookmark', name: 'Bookmark', use: 'Let readers save it.', file: f('QuoteBookmark'), Component: QuoteBookmark },
{ id: 'plain', name: 'Original / meaning', use: 'Old or difficult language.', file: f('QuotePlain'), Component: QuotePlain }];