import { TemplateEntry } from '../../../types/aiStory';
import { QuotePost } from './QuotePost';
import { QuoteBillboard } from './QuoteBillboard';
import { QuoteLowerThird } from './QuoteLowerThird';
import { QuoteAnnotated } from './QuoteAnnotated';
import { QuoteEngraved } from './QuoteEngraved';
import { QuotePullSide } from './QuotePullSide';
import { QuoteWordByWord } from './QuoteWordByWord';
import { QuoteBubble } from './QuoteBubble';
import { QuoteSticker } from './QuoteSticker';
import { QuoteBlock } from './QuoteBlock';
import { QuoteGiant } from './QuoteGiant';
import { QuoteOverImage } from './QuoteOverImage';
import { QuoteMarks } from './QuoteMarks';
import { QuotePortrait } from './QuotePortrait';
import { QuoteHighlight } from './QuoteHighlight';
import { QuoteDocument } from './QuoteDocument';
import { QuoteGangan } from './QuoteGangan';
import { QuoteMinimal } from './QuoteMinimal';
import { QuoteShout } from './QuoteShout';
import { QuoteStrips } from './QuoteStrips';

const f = (n: string) => `components/templates/quote/${n}.tsx`;

export const quoteTemplates: TemplateEntry[] = [
{ id: 'giant', name: 'Giant serif', use: 'Emotional, important lines.', file: f('QuoteGiant'), Component: QuoteGiant },
{ id: 'over-image', name: 'Over image', use: 'When the photo sets the mood.', file: f('QuoteOverImage'), Component: QuoteOverImage },
{ id: 'marks', name: 'Big marks', use: 'Graphic, confident openers.', file: f('QuoteMarks'), Component: QuoteMarks },
{ id: 'portrait', name: 'Portrait', use: 'When the speaker has a face.', file: f('QuotePortrait'), Component: QuotePortrait },
{ id: 'highlight', name: 'Highlight', use: 'Long quotes with one key phrase.', file: f('QuoteHighlight'), Component: QuoteHighlight },
{ id: 'document', name: 'Document', use: 'Chronicles, records and letters.', file: f('QuoteDocument'), Component: QuoteDocument },
{ id: 'gangan', name: 'Gangan reads', use: 'Lighter stories and younger readers.', file: f('QuoteGangan'), Component: QuoteGangan },
{ id: 'minimal', name: 'Minimal', use: 'A quiet beat after a busy section.', file: f('QuoteMinimal'), Component: QuoteMinimal },
{ id: 'shout', name: 'Shout', use: 'Short, punchy lines.', file: f('QuoteShout'), Component: QuoteShout },
{ id: 'strips', name: 'Paper strips', use: 'Playful, collage-style stories.', file: f('QuoteStrips'), Component: QuoteStrips },
{ id: 'post', name: 'As a post', use: 'Modern framing for young readers.', file: 'components/templates/quote/QuotePost.tsx', Component: QuotePost },
{ id: 'billboard', name: 'Billboard', use: 'Slogans and rallying cries.', file: 'components/templates/quote/QuoteBillboard.tsx', Component: QuoteBillboard },
{ id: 'lower-third', name: 'Lower third', use: 'Documentary tone.', file: 'components/templates/quote/QuoteLowerThird.tsx', Component: QuoteLowerThird },
{ id: 'annotated', name: 'Annotated', use: 'Quotes worth unpacking.', file: 'components/templates/quote/QuoteAnnotated.tsx', Component: QuoteAnnotated },
{ id: 'engraved', name: 'Inscription', use: 'Solemn, formal moments.', file: 'components/templates/quote/QuoteEngraved.tsx', Component: QuoteEngraved },
{ id: 'pull-side', name: 'Pull quote', use: 'Inside long text.', file: 'components/templates/quote/QuotePullSide.tsx', Component: QuotePullSide },
{ id: 'word-by-word', name: 'Word by word', use: 'Long quotes, read slowly.', file: 'components/templates/quote/QuoteWordByWord.tsx', Component: QuoteWordByWord },
{ id: 'bubble', name: 'Speech bubble', use: 'Playful, comic tone.', file: 'components/templates/quote/QuoteBubble.tsx', Component: QuoteBubble },
{ id: 'sticker', name: 'Sticky note', use: 'Scrapbook stories.', file: 'components/templates/quote/QuoteSticker.tsx', Component: QuoteSticker },
{ id: 'block', name: 'Type wall', use: 'Short, loud quotes.', file: 'components/templates/quote/QuoteBlock.tsx', Component: QuoteBlock }];