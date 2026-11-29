import { ClipFrame, Face, FactCard, GalleryItem, TimelineStop } from '../types/story';

export const IMG = {
  hero: "/images/independence/balewa-independence-hero.jpg",
  colonialLagos: "/images/independence/ahmadu-bello-lagos.jpg",
  rally: "/images/independence/lagos-celebrates-1960.jpg",
  flag: "/images/independence/nigeria-flag-1960.jpg",
  celebration: "/images/independence/lagos-celebrates-1960.jpg",
  strike: "/images/independence/lagos-strike-1945.jpg",
  macaulay: "/images/independence/herbert-macaulay.jpg",
  street60s: "/images/independence/lagos-street-1960s.jpg"
};

export const roadStops: TimelineStop[] = [
{ year: '1914', title: 'North + South glued into one colony. Mostly for the budget.', image: IMG.colonialLagos, alt: 'Colonial Lagos waterfront' },
{ year: '1923', title: 'Herbert Macaulay’s party wins Lagos’s first elections.', image: IMG.macaulay, alt: 'Portrait of Herbert Macaulay' },
{ year: '1945', title: 'A general strike shuts the colony down for 44 days.', image: IMG.strike, alt: 'Striking workers marching in Lagos' },
{ year: '1953', title: 'A motion for self-rule in 1956. Walkouts. Riots.', image: IMG.rally, alt: 'A political rally in the 1950s' },
{ year: '1957', title: 'West and East govern themselves. Balewa becomes PM.', image: IMG.street60s, alt: 'A busy Lagos street' },
{ year: '1960', title: 'Parliament asks. Britain agrees. 1 October it is.', image: IMG.flag, alt: 'The new flag on a flagpole' }];


export const cast: Face[] = [
{ name: 'Tafawa Balewa', role: 'Prime Minister', image: "/images/independence/balewa-portrait.jpg", line: 'The quiet teacher from Bauchi who gave the Independence Day speech.' },
{ name: 'Nnamdi Azikiwe', role: 'Journalist · “Zik”', image: "/images/independence/nnamdi-azikiwe.jpg", line: 'His newspapers taught a generation to argue for freedom. Became Governor-General.' },
{ name: 'Obafemi Awolowo', role: 'Premier, Western Region', image: "/images/independence/obafemi-awolowo.jpg", line: 'Built the Action Group. Bet big on free primary education.' },
{ name: 'Ahmadu Bello', role: 'Sardauna of Sokoto', image: "/images/independence/ahmadu-bello-lagos.jpg", line: 'The most powerful man in the North. Chose to stay in Kaduna.' },
{ name: 'Funmilayo Ransome-Kuti', role: 'Activist', image: "/images/independence/funmilayo-ransome-kuti.jpg", line: 'Led thousands of market women against unfair taxes.' }];


export const finalDaysClip: ClipFrame[] = [
{ src: IMG.street60s, alt: 'A busy Lagos street in the early 1960s', caption: 'Bunting goes up on every street that can hold it.' },
{ src: IMG.celebration, alt: 'People dancing in a Lagos street at night', caption: 'Rehearsals. Then more rehearsals.' },
{ src: IMG.hero, alt: 'A vast crowd at the Race Course under floodlights', caption: '30 September. The Race Course fills before dark.' }];

// Local public video URL for Independence story
export const independenceVideoUrl: string = '/Videos/Nigeria Independent Story.mp4';


export const sawGallery: GalleryItem[] = [
{ src: IMG.celebration, alt: 'Crowds dancing in a Lagos street at night', caption: 'Nobody slept. Nobody wanted to.', shape: 'wide', treatment: 'archival' },
{ src: IMG.flag, alt: 'The new flag on a floodlit flagpole', caption: 'Green, white, green.', shape: 'tall', treatment: 'archival' },
{ src: IMG.hero, alt: 'Fireworks over the Race Course', caption: 'Fireworks over the Race Course.', shape: 'wide', treatment: 'archival' },
{ src: IMG.street60s, alt: 'A Lagos street the morning after', caption: 'The morning after. Back to work. Mostly.', shape: 'square', treatment: 'archival' }];


export const afterStops: TimelineStop[] = [
  { year: '7 Oct 1960', title: 'Nigeria joins the UN as member number 99.', image: IMG.flag, alt: 'The new Nigerian flag flying at the UN' },
  { year: '1963', title: 'Nigeria becomes a republic. Azikiwe is President.', image: "/images/independence/nnamdi-azikiwe.jpg", alt: 'President Nnamdi Azikiwe' },
  { year: '1966', title: 'The first coup. Balewa and Bello are killed.', image: "/images/independence/balewa-portrait.jpg", alt: 'Sir Abubakar Tafawa Balewa' },
  { year: '1967–70', title: 'Civil war. Hundreds of thousands die.', image: IMG.rally, alt: 'Archival crowd in 1960s Nigeria' },
  { year: 'Today', title: 'Every 1 October: green, white, and loud debate.', image: IMG.celebration, alt: 'Modern celebrations and gatherings' },
];


export const independenceFacts: FactCard[] = [
  {
    hook: 'The flag was designed by a student.',
    reveal: 'Michael Taiwo Akinkunmi, 23, studying in London, won the 1958 competition. His design had a red sun in the middle. The judges removed it.',
    image: IMG.flag,
    imageAlt: 'The Nigerian flag on flagpole',
  },
  {
    hook: 'A journalist named the country.',
    reveal: 'Flora Shaw suggested “Nigeria” in The Times in 1897. She later married Lugard, the man who merged it.',
    image: IMG.colonialLagos,
    imageAlt: 'Colonial Lagos waterfront',
  },
  {
    hook: 'The Queen didn’t come.',
    reveal: 'Princess Alexandra of Kent came instead and handed over the constitutional instruments.',
    image: IMG.hero,
    imageAlt: 'Race Course ceremony under floodlights',
  },
  {
    hook: 'It was nearly 1956.',
    reveal: 'That was the date in Enahoro’s 1953 motion. The North wasn’t ready. It slipped to 1960.',
    image: IMG.rally,
    imageAlt: 'Political rally in the 1950s',
  },
  {
    hook: 'The first anthem was written by a Brit.',
    reveal: '“Nigeria, We Hail Thee” had lyrics by Lillian Jean Williams. Replaced in 1978, restored in 2024.',
    image: IMG.celebration,
    imageAlt: 'Crowds celebrating at midnight',
  },
  {
    hook: 'Zik’s paper had a mission statement.',
    reveal: 'The West African Pilot’s motto: “Show the light and the people will find the way.”',
    image: '/images/independence/nnamdi-azikiwe.jpg',
    imageAlt: 'Nnamdi Azikiwe with print newspapers',
  },
];