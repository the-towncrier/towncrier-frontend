import { StoryScript } from '../../types/script';

const IMG = {
  cover: "/images/lagos/keep-right-drive.jpg",
  poster: "/images/stories/keep-right-poster.jpg",
  traffic: "/images/stories/keep-right-traffic.jpg",
  ghana: "/images/keepright-ghana.jpg",
};

export const keepRightScript: StoryScript = {
  slug: 'operation-keep-right',
  soundscape: 'city',
  soundLabel: 'traffic, horns and nervous drivers',
  displayFont: "'Archivo Black'",
  mascotMood: 'curious',
  hero: {
    variant: 'split-road',
    image: IMG.traffic,
    imageAlt: 'A policeman directing 1972 Lagos traffic',
    eyebrow: 'Operation Keep Right · 2 April 1972',
    title: ['Left.', 'Right.'],
    sub: 'On a Sunday morning in 1972, an entire country switched sides of the road. Overnight. Millions of drivers. What could possibly go wrong?',
    treatment: 'archival'
  },
  closing: { line: 'A whole country changed lanes. And kept going.', sub: 'Nigeria · 2 April 1972' },
  scenes: [
  { kind: 'words', text: 'Nigeria drove on the left, like Britain. Almost all its neighbours drove on the right. Something had to give.', accent: ['left,', 'right.'] },
  { kind: 'chapter', id: 'why', number: '01', title: 'Why switch?', image: IMG.cover, imageClassName: 'archival', kicker: 'the neighbours' },
  {
    kind: 'image',
    src: IMG.cover,
    alt: 'A 1972 Lagos road with a large arrow sign',
    treatment: 'archival',
    lines: ['Cross the border into Benin: switch sides.', 'Into Niger: switch sides.', 'Into Cameroon: switch sides.'],
    label: 'Illustrative image'
  },
  { kind: 'chapter', id: 'campaign', number: '02', title: 'The campaign', tone: 'surface', kicker: 'months of posters' },
  {
    kind: 'image',
    src: IMG.poster,
    alt: 'A 1972 style poster with an arrow pointing right',
    align: 'left',
    lines: ['Posters. Radio jingles. Newspaper ads.', 'Road signs covered, then flipped.', 'Everyone memorises one word: RIGHT.'],
    label: 'Illustrative poster'
  },
  { kind: 'special', component: 'keep-right' },
  { kind: 'chapter', id: 'zero', number: '03', title: 'Zero hour', image: IMG.traffic, imageClassName: 'archival', kicker: 'Sunday, 6 AM' },
  {
    kind: 'clip',
    videoSrc: '/Videos/Nigeria Switched Road Story.mp4',
    label: 'Lagos · 2 April 1972 · motion sequence',
    treatment: 'archival',
    frames: [
    { src: IMG.traffic, alt: 'Traffic at a roundabout', caption: '5:59 AM. Everyone on the left.' },
    { src: IMG.cover, alt: 'Road with arrow sign', caption: '6:00 AM. Everyone… moves.' },
    { src: IMG.poster, alt: 'Keep right poster', caption: '6:01 AM. Keep right. Keep right. Keep right.' }]
  },
  {
    kind: 'quote',
    quote: 'Keep right. It’s the law from today.',
    by: 'The message on repeat that morning',
    tone: 'accent'
  },
  { kind: 'chapter', id: 'after', number: '04', title: 'The morning after', tone: 'surface', kicker: 'and the years after' },
  {
    kind: 'facts',
    items: [
      {
        hook: 'Ghana did the same thing in 1974.',
        reveal: 'Two years later, Ghana ran its own switch, called Operation Keep Right too.',
        image: IMG.ghana,
        imageAlt: '1974 Operation Keep Right in Ghana with traffic switching to the right',
      },
      {
        hook: 'Sweden did it in 1967.',
        reveal: 'Dagen H: traffic stopped at 4:50 AM and restarted on the other side.',
        image: IMG.traffic,
        imageAlt: 'Cars and road traffic navigating the switch from left to right',
      },
      {
        hook: 'Buses had doors on the wrong side.',
        reveal: 'Passengers suddenly stepped out into traffic. Operators had to adapt their fleets.',
        image: IMG.cover,
        imageAlt: '1972 road traffic with commercial buses and passenger vehicles',
      },
      {
        hook: 'Driving schools had a boom year.',
        reveal: 'Everyone had to relearn roundabouts. In reverse.',
        image: IMG.poster,
        imageAlt: 'Operation Keep Right educational traffic sign and awareness campaign',
      },
    ],
  }],

};