import { ClipFrame, FactCard, GalleryItem } from '../types/story';

export const LAGOS_IMG = {
  danfo: "/images/lagos/lagos-danfo-bus.jpg",
  skyline: "/images/lagos/lagos-skyline-broad-st.jpg",
  bridge: "/images/lagos/third-mainland-bridge.jpg",
  brazilian: "/images/lagos/lagos-brazilian-quarter.jpg",
  night: "/images/lagos/lagos-night-life.jpg",
  market: "/images/lagos/balogun-market-crowd.jpg",
  okada: "/images/lagos/lagos-okada-traffic.jpg",
  aerialOld: "/images/lagos/lagos-aerial-1950s.jpg",
  marinaOld: "/images/lagos/lagos-marina-1950s.jpg",
  street60s: "/images/independence/lagos-celebrates-1960.jpg",
  keepRight: "/images/lagos/keep-right-drive.jpg",
  shrine: "/images/nollywood/fela-kuti.jpg"
};

export const neighbourhoods = [
{ name: 'Ikeja' }, { name: 'Yaba' }, { name: 'Surulere' }, { name: 'Oshodi' }, { name: 'Makoko' },
{ name: 'Lagos Island' }, { name: 'Ikoyi' }, { name: 'Victoria Island' }, { name: 'Lekki' }];


export const oldLagos: GalleryItem[] = [
{ src: LAGOS_IMG.brazilian, alt: 'An Afro-Brazilian style house', caption: 'Returnees from Brazil built the Brazilian Quarter.', shape: 'tall' },
{ src: LAGOS_IMG.marinaOld, alt: 'The Marina in the 1950s', caption: 'The Marina: colonial HQ.', shape: 'wide', treatment: 'archival' },
{ src: LAGOS_IMG.street60s, alt: 'A 1960s Lagos street', caption: 'The 60s: highlife and big dreams.', shape: 'square', treatment: 'archival' },
{ src: LAGOS_IMG.keepRight, alt: 'A 1972 road sign pointing right', caption: '1972: the whole country switches sides of the road.', shape: 'wide', treatment: 'archival' }];


export const population = [
{ year: '1950', m: 0.33 },
{ year: '1970', m: 1.41 },
{ year: '1990', m: 4.76 },
{ year: '2010', m: 10.44 },
{ year: '2020', m: 14.37 }];


export const dayClip: ClipFrame[] = [
{ src: LAGOS_IMG.danfo, alt: 'Yellow danfo buses in traffic', caption: '7:00 AM. Go-slow already.' },
{ src: LAGOS_IMG.market, alt: 'A crowded market', caption: '12:00 PM. Balogun sells everything.' },
{ src: LAGOS_IMG.okada, alt: 'Motorcycle taxis at golden hour', caption: '6:00 PM. Okada o!' },
{ src: LAGOS_IMG.night, alt: 'A packed club', caption: '2:00 AM. Still going.' }];

export const lagosVideoUrl: string = '/Videos/Lagos Story.mp4';


export const vehicles = [
  {
    name: 'Danfo',
    tag: 'Forever',
    quote: '“Obalende! Enter with your change!”',
    bg: '#1f3c88',
    fg: '#ffffff',
    image: LAGOS_IMG.danfo,
    imageAlt: 'Yellow Danfo buses navigating Lagos traffic',
  },
  {
    name: 'Molue',
    tag: 'RIP',
    quote: '“Shift! There’s space!” (There was not.)',
    bg: '#0f131c',
    fg: '#ffffff',
    image: '/images/molue.jpg',
    imageAlt: 'Classic yellow Bedford Molue bus packed with commuters in Lagos',
  },
  {
    name: 'Okada',
    tag: 'Restricted',
    quote: '“Oga, I fit carry you pass traffic.”',
    bg: '#1f3c88',
    fg: '#ffffff',
    image: LAGOS_IMG.okada,
    imageAlt: 'Commercial motorcycle taxi Okada at sunset in Lagos',
  },
  {
    name: 'Keke',
    tag: 'Still here',
    quote: '“Two for back, one for front.”',
    bg: '#1f3c88',
    fg: '#ffffff',
    image: '/images/keke.jpg',
    imageAlt: 'Yellow Keke Napep tricycles moving through Lagos market street',
  },
  {
    name: 'BRT',
    tag: '2008',
    quote: '“Please tap your card.” Revolutionary.',
    bg: '#0f131c',
    fg: '#ffffff',
    image: '/images/brt.jpg',
    imageAlt: 'Blue high-capacity Lagos BRT bus on dedicated transit corridor',
  },
  {
    name: 'Blue Line',
    tag: '2023',
    quote: '“Next station: Marina.” Trains! In Lagos!',
    bg: '#1f3c88',
    fg: '#ffffff',
    image: '/images/blue-line.jpg',
    imageAlt: 'Modern electric passenger train on the Lagos Rail Mass Transit Blue Line elevated bridge',
  },
];


export const lagosFacts: FactCard[] = [
  {
    hook: 'Lagos is named after a town in Portugal.',
    reveal: 'Portuguese sailors called it Lagos (“lakes”). The Portuguese Lagos has ~30,000 people. This one got slightly bigger.',
    image: LAGOS_IMG.marinaOld,
    imageAlt: 'The Marina in the 1950s',
  },
  {
    hook: 'Go-slow is not a speed. It’s a lifestyle.',
    reveal: '“Go-slow” means traffic jam. There are hawkers selling everything in it.',
    image: LAGOS_IMG.danfo,
    imageAlt: 'Yellow Danfo buses in traffic',
  },
  {
    hook: 'The Third Mainland Bridge is nearly 12 km.',
    reveal: 'Opened in 1990, it was long among Africa’s longest bridges.',
    image: LAGOS_IMG.bridge,
    imageAlt: 'The Third Mainland Bridge',
  },
  {
    hook: 'Lagos stopped being the capital in 1991.',
    reveal: 'The capital moved to Abuja. Lagos did not seem to notice.',
    image: LAGOS_IMG.skyline,
    imageAlt: 'Lagos commercial skyline and lagoon',
  },
  {
    hook: 'A 150-year-old landmark vanished in a weekend.',
    reveal: 'Ilojo Bar, an Afro-Brazilian national monument, was demolished in 2016.',
    image: LAGOS_IMG.brazilian,
    imageAlt: 'Afro-Brazilian architecture in Lagos',
  },
  {
    hook: 'The city slogan is a promise.',
    reveal: '“Eko o ni baje”: Lagos will not spoil.',
    image: LAGOS_IMG.night,
    imageAlt: 'Lagos nightlife at 2 AM',
  },
];