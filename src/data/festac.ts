import { ClipFrame, FactCard, GalleryItem, Stat } from '../types/story';

export const FESTAC_IMG = {
  stadium: "/images/festac/festac-durbar-hero.jpg",
  theatre: "/images/festac/national-theatre-festac.jpg",
  fashion: "/images/festac/festac-fashion-1977.jpg",
  musicians: "/images/festac/festac-musicians-1977.jpg",
  durbar: "/images/festac/festac-durbar-hero.jpg",
  mask: "/images/festac/queen-idia-mask.png",
  parade: "/images/festac/festac-regatta.jpg",
  shrine: "/images/festac/fela-shrine-widescreen.jpg"
};

export const festacCountries = ['Nigeria', 'Brazil', 'Senegal', 'Ghana', 'USA', 'Jamaica', 'Ethiopia', 'Cuba', 'Kenya', 'Trinidad', 'Mali', 'Guinea', 'Tanzania', 'Haiti', 'Congo', 'Zambia'];

export const festacStats: Stat[] = [
{ value: 16000, suffix: '+', label: 'artists, performers and scholars' },
{ value: 50, suffix: '+', label: 'countries and communities' },
{ value: 29, label: 'days of non-stop festival' }];


export const openingClip: ClipFrame[] = [
{ src: FESTAC_IMG.parade, alt: 'Delegations parading into the National Stadium', caption: '15 January 1977. The stadium is full.' },
{ src: FESTAC_IMG.stadium, alt: 'Dancers and masquerades performing in a stadium', caption: 'Masquerades can’t wait for the programme.' },
{ src: FESTAC_IMG.musicians, alt: 'A big band performing at night', caption: 'By night, a band on every corner.' },
{ src: FESTAC_IMG.durbar, alt: 'Horsemen charging at a durbar', caption: 'In Kaduna: a durbar of thousands of horsemen.' }];

export const festacVideoUrl: string = '/Videos/Festac 77 Story.mp4';


export const lookGallery: GalleryItem[] = [
{ src: FESTAC_IMG.fashion, alt: 'A woman in a bold wax-print dress and tall gele', caption: 'Geles reached new heights. Literally.', shape: 'tall' },
{ src: FESTAC_IMG.durbar, alt: 'Horsemen in colourful robes', caption: 'Cavalry, but make it couture.', shape: 'wide' },
{ src: FESTAC_IMG.musicians, alt: 'Horn section on stage', caption: 'Brass, sequins, flares.', shape: 'square' },
{ src: FESTAC_IMG.stadium, alt: 'Masquerades in a stadium', caption: 'Raffia and colour everywhere.', shape: 'tall' },
{ src: FESTAC_IMG.parade, alt: 'Parade of delegations', caption: 'Every delegation, dressed to win.', shape: 'wide' }];


export const festacPads = [
{ label: 'Talking drum', cue: 'dundun', color: '#9db4f0' },
{ label: 'Agogo bell', cue: 'agogo', color: '#f1f2f4' },
{ label: 'Shekere', cue: 'shekere', color: '#9db4f0' },
{ label: 'Crowd swell', cue: 'crowd', color: '#f1f2f4' }] as
const;

export const festacFacts: FactCard[] = [
  {
    hook: 'The festival’s face is still in London.',
    reveal: 'The Queen Idia mask, FESTAC’s emblem, was taken from Benin in 1897. The British Museum wouldn’t lend it. Nigeria made its own.',
    image: FESTAC_IMG.mask,
    imageAlt: 'The Queen Idia bronze mask',
  },
  {
    hook: 'It was meant to happen in 1970.',
    reveal: 'A civil war, two coups and a lot of committees later, it opened in January 1977.',
    image: FESTAC_IMG.stadium,
    imageAlt: 'FESTAC opening parade at National Stadium',
  },
  {
    hook: 'The theatre looks like a military cap.',
    reveal: 'The National Theatre’s roof resembles an officer’s cap. The government was military. Coincidence? Unconfirmed.',
    image: FESTAC_IMG.theatre,
    imageAlt: 'National Arts Theatre Iganmu Lagos',
  },
  {
    hook: 'FESTAC Town is a real neighbourhood.',
    reveal: 'The estate built for guests became one of Lagos’s best-known districts.',
    image: FESTAC_IMG.fashion,
    imageAlt: 'Festival village guest housing and participants',
  },
  {
    hook: 'A Brazilian legend went home inspired.',
    reveal: 'Gilberto Gil’s 1977 album Refavela was shaped by what he heard in Lagos.',
    image: FESTAC_IMG.musicians,
    imageAlt: 'FESTAC live musicians performance',
  },
  {
    hook: 'Fela didn’t come. Everyone went to him.',
    reveal: 'He boycotted the festival and played the Afrika Shrine instead. Many visitors went anyway.',
    image: FESTAC_IMG.shrine,
    imageAlt: 'The Afrika Shrine during FESTAC season',
  },
];