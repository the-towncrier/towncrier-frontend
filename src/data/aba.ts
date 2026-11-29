import { ClipFrame, FactCard, Stat, TimelineStop } from '../types/story';

export const ABA_IMG = {
  hero: "/images/aba/aba-women-hero.jpg",
  procession: "/images/aba/aba-women-procession.jpg",
  sitting: "/images/aba/aba-women-sitting.jpg",
  gathering: "/images/aba/aba-women-hero.jpg",
  court: "/images/aba/aba-warrant-chief-court.jpg",
  market: "/images/aba/aba-palm-oil-trade.jpg"
};

export const spreadStops = [
{ id: 'stop-oloko', place: 'Oloko', x: 205, y: 215, date: 'Late November', text: 'Thousands of women surround warrant chief Okugo’s compound.' },
{ id: 'stop-owerri', place: 'Owerri', x: 130, y: 175, date: 'Days later', text: 'Palm fronds pass town to town: gather.' },
{ id: 'stop-umuahia', place: 'Umuahia', x: 250, y: 150, date: 'Early December', text: 'Native courts, the symbol of the system, are targeted.' },
{ id: 'stop-aba', place: 'Aba', x: 225, y: 290, date: 'Mid-December', text: 'Crowds reach Aba. The British name the uprising after it.' },
{ id: 'stop-opobo', place: 'Opobo', x: 270, y: 420, date: '16 December', text: 'Women gather at the District Office. Troops open fire.' }];


export const abaStats: Stat[] = [
{ value: 6000, prefix: '~', label: 'square miles of the southeast involved' },
{ value: 2, suffix: 'M', label: 'people living in the affected region' },
{ value: 0, label: 'leaders or headquarters. Just networks of women.' }];


export const abaClip: ClipFrame[] = [
{ src: ABA_IMG.market, alt: 'Traditional palm oil extraction and processing in southeastern Nigeria', caption: 'Markets were women’s business.' },
{ src: ABA_IMG.sitting, alt: 'A large gathering of women singing in defiance outside the compound', caption: 'Markets became meeting points.' },
{ src: ABA_IMG.procession, alt: 'A procession of women marching with palm fronds along a rural road', caption: 'Meeting points became a movement.' }];

export const abaVideoUrl: string = '/Videos/Aba Women Story.mp4';


export const afterAba: TimelineStop[] = [
  { year: '1930', title: 'Two inquiries. Officials finally listen to the women.', image: ABA_IMG.court, alt: 'Memorial monument of the 1929 Women’s War at Opobo' },
  { year: '1930s', title: 'The warrant chief system is dismantled.', image: ABA_IMG.procession, alt: 'Women marching with palm fronds in solidarity' },
  { year: '1930s', title: 'Some native courts appoint women members.', image: ABA_IMG.sitting, alt: 'Women assembled outside the compound' },
  { year: 'Never', title: 'The tax on women never comes.', image: ABA_IMG.hero, alt: 'A large victory gathering of women' },
  { year: '1940s', title: 'Abeokuta women, led by Funmilayo Ransome-Kuti, rise too.', image: '/images/independence/funmilayo-ransome-kuti.jpg', alt: 'Portrait of activist Funmilayo Ransome-Kuti' }
];


export const abaFacts: FactCard[] = [
  {
    hook: 'The British called it a riot. The women called it a war.',
    reveal: 'Colonial files say “Aba Riots”. In Igbo it is Ogu Umunwanyi, the Women’s War.',
    image: ABA_IMG.procession,
    imageAlt: 'Procession of women holding palm fronds',
  },
  {
    hook: 'Palm fronds were the group chat.',
    reveal: 'Young fronds passed between towns signalled women to gather. No central leader needed.',
    image: ABA_IMG.gathering,
    imageAlt: 'A large gathering of women',
  },
  {
    hook: 'It started over counting goats.',
    reveal: 'The census taker came to count Nwanyeruwa’s livestock, the kind of count that came before men were taxed.',
    image: ABA_IMG.market,
    imageAlt: 'Traditional palm oil production vat and harvest in southeastern Nigeria',
  },
  {
    hook: 'The warrant chief went to prison.',
    reveal: 'Okugo was tried and jailed. Exactly what the women demanded.',
    image: ABA_IMG.court,
    imageAlt: 'Memorial monument marking where the 1929 uprising reached its climax at Opobo',
  },
];