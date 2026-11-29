import { ClipFrame, FactCard, GalleryItem, Stat, TimelineStop } from '../types/story';

export const NOLLY_IMG = {
  vhs: "/images/nollywood/living-in-bondage-vhs.jpg",
  cinema: "/images/nollywood/colonial-cinema-hall.jpg",
  set: "/images/nollywood/nollywood-film-set.jpg",
  posterDrama: "/images/nollywood/poster-drama-vhs.jpg",
  posterComedy: "/images/nollywood/poster-comedy-vhs.jpg",
  premiere: "/images/nollywood/nollywood-premiere-90s.jpg",
  market: "/images/nollywood/alaba-market-tapes.jpg",
  weddingParty: "/images/nollywood/wedding-party-premiere.jpg",
  lionheart: "/images/nollywood/lionheart-netflix.jpg",
  tribeJudah: "/images/nollywood/tribe-called-judah-cinema.jpg",
  theatre1960s: "/images/nollywood/yoruba-theatre-1960s.jpg",
  ajaniOgun: "/images/nollywood/celluloid-strip-1976.jpg",
  orunMooru: "/images/nollywood/baba-sala-cinema-1982.jpg"
};

export const behindClip: ClipFrame[] = [
{ src: NOLLY_IMG.set, alt: 'A cameraman filming actors on a sofa', caption: 'Location: someone’s living room.' },
{ src: NOLLY_IMG.vhs, alt: 'VHS tapes beside a glowing TV', caption: 'Shot in a week. Duplicated overnight.' },
{ src: NOLLY_IMG.market, alt: 'A market stall stacked with films', caption: 'Box office: a market stall.' }];

export const nollywoodVideoUrl: string = '/Videos/Nollywood Story.mp4';


export const beforeTapes: TimelineStop[] = [
{ year: '1903', title: 'First paid film screening in Lagos, at Glover Hall.', image: NOLLY_IMG.cinema, alt: 'An old cinema hall' },
{ year: '1960s', title: 'Yoruba travelling theatre packs venues everywhere.', image: NOLLY_IMG.theatre1960s, alt: 'Ogunde Yoruba travelling theatre troupe on stage, 1966' },
{ year: '1976', title: 'Ajani Ogun is a hit on celluloid.', image: NOLLY_IMG.ajaniOgun, alt: 'Celluloid film reel for Ajani Ogun' },
{ year: '1982', title: 'Baba Sala’s Orun Mooru fills cinemas.', image: NOLLY_IMG.orunMooru, alt: 'Packed cinema auditorium for Baba Sala comedy classic' },
{ year: 'Late 80s', title: 'The camcorder arrives. Cheap. Fast. Unstoppable.', image: NOLLY_IMG.set, alt: 'A camcorder shoot' }];


export const marketGallery: GalleryItem[] = [
{ src: NOLLY_IMG.posterDrama, alt: 'Painted home-video cover art with a terrified man', caption: 'Living in Bondage, 1992 (illustrative cover).', shape: 'tall' },
{ src: NOLLY_IMG.market, alt: 'A film market stall', caption: 'Idumota, Alaba, Onitsha: the real studios.', shape: 'wide' },
{ src: NOLLY_IMG.posterComedy, alt: 'Painted comedy cover art', caption: 'Comedy covers: 60% face, 40% London.', shape: 'tall' },
{ src: NOLLY_IMG.vhs, alt: 'Stacks of VHS cassettes', caption: 'Please be kind, rewind.', shape: 'square' }];


export const nollyStats: Stat[] = [
{ value: 872, label: 'Nigerian feature films in 2006' },
{ value: 485, label: 'US feature films the same year' },
{ value: 1091, label: 'Indian films. Still #1.' }];


export const newNolly: TimelineStop[] = [
{ year: '2004', title: 'Multiplexes open. Cinemas are cool again.', image: NOLLY_IMG.premiere, alt: 'A red carpet premiere' },
{ year: '2016', title: 'The Wedding Party breaks box-office records.', image: NOLLY_IMG.weddingParty, alt: 'Star-studded red carpet premiere of The Wedding Party' },
{ year: '2018', title: 'Netflix buys Lionheart.', image: NOLLY_IMG.lionheart, alt: 'Lionheart international cinema screening' },
{ year: '2023', title: 'A Tribe Called Judah crosses ₦1 billion.', image: NOLLY_IMG.tribeJudah, alt: 'Packed Nigerian cinema multiplex for A Tribe Called Judah' }];


export const titleWords = {
  a: ['Blood', 'Billionaire', 'Village', 'Secret', 'Last', 'Wicked', 'Royal', 'Midnight', 'Golden'],
  b: ['Money', 'Wife', 'Oath', 'Palace', 'Tears', 'Inheritance', 'Sister', 'Covenant', 'Throne'],
  c: ['Part 1', 'Part 2', 'Part 3', 'The Return', 'The Final Chapter', 'Season 2', 'Reloaded']
};

export const nollyFacts: FactCard[] = [
  {
    hook: 'Nigeria’s Oscar entry was disqualified for speaking English.',
    reveal: 'In 2019 Lionheart was ruled out because most dialogue was in English, one of Nigeria’s official languages.',
    image: NOLLY_IMG.premiere,
    imageAlt: 'Cinema red carpet premiere',
  },
  {
    hook: 'Nollywood once out-produced Hollywood.',
    reveal: 'UNESCO counted 872 Nigerian films in 2006 vs 485 American. Only India made more.',
    image: NOLLY_IMG.market,
    imageAlt: 'Market stalls stacked with Nollywood films',
  },
  {
    hook: 'An American newspaper named it.',
    reveal: '“Nollywood” was popularised by a 2002 New York Times article.',
    image: NOLLY_IMG.set,
    imageAlt: 'Camcorder video film crew on set',
  },
  {
    hook: 'Living in Bondage got a sequel 27 years later.',
    reveal: 'Breaking Free (2019) brought Kenneth Okonkwo back as Andy.',
    image: NOLLY_IMG.posterDrama,
    imageAlt: 'Living in Bondage vintage poster art',
  },
  {
    hook: 'The blank-tape legend is only part of it.',
    reveal: 'Yoruba filmmakers were selling video films years before 1992.',
    image: NOLLY_IMG.vhs,
    imageAlt: 'Stacks of VHS video cassettes',
  },
  {
    hook: 'The theme song tells you the ending.',
    reveal: 'Classic home videos often opened with a song narrating the entire plot. Spoilers were a feature.',
    image: NOLLY_IMG.posterComedy,
    imageAlt: 'Classic Nollywood comedy movie cover art',
  },
];