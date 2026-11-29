import { StoryScript } from '../../types/script';

const IMG = {
  cover: "/images/stories/dancing-plague-troffea.jpg",
  crowd: "/images/stories/dancing-plague-spindler.jpg",
  musicians: "/images/stories/dancing-plague-musicians.jpg",
  procession: "/images/stories/dancing-plague-procession.jpg",
  woodcut: "/images/stories/dancing-plague-1518.jpg"
};

export const dancingPlagueScript: StoryScript = {
  slug: 'dancing-plague',
  soundscape: 'medieval',
  soundLabel: 'pipes, drums and a tune that won’t stop',
  displayFont: "'Instrument Serif'",
  mascotMood: 'excited',
  hero: {
    variant: 'woodcut',
    image: IMG.crowd,
    imageAlt: 'Woodcut of townspeople dancing wildly in a square',
    eyebrow: 'Strasbourg · July 1518',
    title: ['She started', 'dancing.', 'She didn’t stop.'],
    sub: 'One woman. Then dozens. Then hundreds. The summer an entire city couldn’t stop moving, and nobody could explain why.'
  },
  closing: { line: 'The music stopped. The mystery didn’t.', sub: 'Strasbourg · Summer 1518' },
  scenes: [
  { kind: 'words', text: 'On a hot day in July, a woman named Frau Troffea stepped into the street and began to dance.', accent: ['Frau', 'Troffea', 'dance.'] },
  { kind: 'chapter', id: 'troffea', number: 'I', title: 'Frau Troffea', image: IMG.cover, kicker: '14 July 1518' },
  {
    kind: 'image',
    src: IMG.woodcut,
    alt: 'Woodcut of a woman dancing alone in a square',
    lines: ['No music.', 'No party.', 'Four to six days. Nonstop.'],
    label: 'Woodcut-style illustration'
  },
  { kind: 'special', component: 'dance-meter' },
  { kind: 'chapter', id: 'prescription', number: 'II', title: 'Prescription: more dancing', tone: 'surface', kicker: 'the council has a plan' },
  {
    kind: 'image',
    src: IMG.musicians,
    alt: 'Woodcut of musicians playing while dancers collapse',
    align: 'left',
    lines: ['The doctors said: hot blood.', 'The cure? Dance it out.', 'So the city hired a band.'],
    label: 'Woodcut-style illustration'
  },
  {
    kind: 'quote',
    quote: 'They built a stage, hired musicians and paid strong men to hold the dancers up.',
    by: 'Paraphrasing Strasbourg city records, 1518',
    tone: 'accent'
  },
  { kind: 'words', text: 'Plot twist: it made things worse.', accent: ['worse.'] },
  {
    kind: 'gallery',
    title: 'Strasbourg, that summer',
    items: [
    { src: IMG.crowd, alt: 'Crowd dancing in the square', caption: 'The horse market becomes a dance floor.', shape: 'wide' },
    { src: IMG.musicians, alt: 'Musicians on a stage', caption: 'Pipes and drums, on the city’s tab.', shape: 'square' },
      { src: IMG.cover, alt: 'A lone dancer', caption: 'Some danced for weeks.', shape: 'tall' }]
  },
  {
    kind: 'clip',
    videoSrc: '/Videos/Dancing Plague Story.mp4',
    label: 'Strasbourg · July 1518 · Motion Sequence',
  },
  { kind: 'chapter', id: 'end', number: 'III', title: 'The end (sort of)', image: IMG.procession, kicker: 'September 1518' },
  {
    kind: 'image',
    src: IMG.procession,
    alt: 'Pilgrims and dancers proceeding to the shrine of Saint Vitus',
    lines: ['Music is banned.', 'Dancers are taken to a mountain shrine.', 'Red shoes. Prayers. It stops.'],
    label: 'Woodcut-style illustration'
  },
  { kind: 'chapter', id: 'theories', number: 'IV', title: 'So… why?', tone: 'surface', kicker: 'historians still argue' },
  {
    kind: 'facts',
    title: 'The theories',
    items: [
      {
        hook: 'Theory 1: poisoned bread.',
        reveal: 'Ergot, a fungus on damp rye, can cause spasms. But not coordinated dancing for weeks.',
        image: IMG.woodcut,
        imageAlt: 'Woodcut illustration of townspeople afflicted by dancing in Strasbourg',
      },
      {
        hook: 'Theory 2: mass stress.',
        reveal: 'Famine, disease and fear were everywhere. Historian John Waller argues it was a mass psychogenic illness.',
        image: IMG.crowd,
        imageAlt: 'Crowd of townspeople dancing uncontrollably in the city square',
      },
      {
        hook: 'Theory 3: a curse.',
        reveal: 'Locals blamed St. Vitus, who was believed to punish sinners with dancing.',
        image: IMG.procession,
        imageAlt: 'Procession of afflicted citizens seeking healing at the shrine',
      },
      {
        hook: 'Were there really deaths?',
        reveal: 'Some later accounts say yes. Records from the time are less clear.',
        image: IMG.cover,
        imageAlt: 'Woodcut scene depicting the exhaustion and toll of the dancing epidemic',
      },
    ],
  }],

};