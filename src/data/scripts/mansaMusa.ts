import { StoryScript } from '../../types/script';

const IMG = {
  cover: "/images/stories/mansa-musa-catalan.jpg",
  caravanDawn: "/images/stories/mansa-caravan-dawn.jpg",
  cairoBazaar: "/images/stories/mansa-cairo-bazaar.jpg",
  timbuktu: "/images/stories/mansa-timbuktu-arch.jpg",
  gold: "/images/stories/mansa-musa-gold.jpg"
};

export const mansaMusaScript: StoryScript = {
  slug: 'mansa-musa',
  soundscape: 'desert',
  soundLabel: 'desert wind and caravan bells',
  displayFont: "'Bricolage Grotesque'",
  mascotMood: 'excited',
  hero: {
    variant: 'caravan',
    image: IMG.caravanDawn,
    imageAlt: 'A vast royal caravan crossing Saharan dunes at dawn',
    eyebrow: 'Niani → Cairo → Mecca · 1324',
    title: ['Mansa Musa', 'goes shopping'],
    sub: 'He left Mali with a caravan so big people wrote about it for centuries, spent so much gold in Cairo the market wobbled, and put West Africa on the map. Literally.'
  },
  closing: { line: 'He went shopping. The world took notes.', sub: 'Mali Empire · 1324' },
  scenes: [
  { kind: 'words', text: 'In 1324, the ruler of the richest empire on Earth decided to go on pilgrimage. He packed light. Just kidding.', accent: ['richest', 'kidding.'] },
  {
    kind: 'stats',
    tone: 'accent',
    items: [
    { value: 60000, label: 'people in the caravan, by some accounts' },
    { value: 100, label: 'camels carrying gold, reportedly' },
    { value: 6500, suffix: ' km', label: 'from Niani to Mecca' }],

    note: 'Numbers come from later Arab chroniclers and vary widely. Treat them as legend-sized.'
  },
  { kind: 'chapter', id: 'empire', number: '01', title: 'The empire', image: IMG.timbuktu, kicker: 'Mali, 14th century' },
  {
    kind: 'image',
    src: IMG.timbuktu,
    alt: 'Ancient earthen architecture of Djinguereber and Timbuktu',
    lines: ['Timbuktu. Gao. Niani.', 'Salt from the north. Gold from the south.', 'Mali sat right in the middle.'],
    label: 'Sahelian Empire'
  },
  { kind: 'chapter', id: 'caravan', number: '02', title: 'The caravan', tone: 'surface', kicker: 'across the Sahara' },
  {
    kind: 'clip',
    videoSrc: '/Videos/Mansa Musa Story.mp4',
    label: 'Across the Sahara · motion sequence',
    frames: [
    { src: IMG.caravanDawn, alt: 'Caravan at dawn', caption: 'Dawn. The caravan stretches to the horizon.' },
    { src: IMG.timbuktu, alt: 'Mansa Musa scholars', caption: 'Staff-bearers and scholars dressed in silk.' },
    { src: IMG.cairoBazaar, alt: 'Cairo market', caption: 'Months later: Cairo.' }]
  },
  { kind: 'chapter', id: 'cairo', number: '03', title: 'Cairo', image: IMG.cairoBazaar, kicker: 'July 1324' },
  {
    kind: 'image',
    src: IMG.cairoBazaar,
    alt: 'Cairo market with merchants weighing gold',
    align: 'left',
    lines: ['He gives gold to officials.', 'He buys everything.', 'Gold gets… less special.'],
    label: '14th-Century Cairo'
  },
  { kind: 'special', component: 'gold-scale' },
  {
    kind: 'quote',
    quote: 'Gold was at a high price in Egypt until they came in that year. It has not recovered to this day.',
    by: 'Al-Umari, writing about 12 years later',
    tone: 'accent'
  },
  { kind: 'chapter', id: 'map', number: '04', title: 'On the map', tone: 'surface', kicker: '1375' },
  {
    kind: 'image',
    src: IMG.cover,
    alt: 'Illustrated map with a king holding a gold nugget',
    lines: ['Fifty years later, a map is drawn in Majorca.', 'Right in West Africa: a king holding gold.', 'Europe got the message.'],
    label: 'The Catalan Atlas (1375)'
  },
  {
    kind: 'facts',
    items: [
      {
        hook: 'He reportedly had to borrow money on the way home.',
        reveal: 'After all that spending, chroniclers say he borrowed from Cairo lenders at high interest.',
        image: IMG.cairoBazaar,
        imageAlt: 'Merchants and moneylenders in 14th century Cairo market',
      },
      {
        hook: 'He brought back an architect.',
        reveal: 'Tradition credits Abu Ishaq al-Sahili with work on Timbuktu’s Djinguereber Mosque.',
        image: IMG.timbuktu,
        imageAlt: 'Ancient earthwork monument and architecture of West Africa',
      },
      {
        hook: '“Richest person ever” lists love him.',
        reveal: 'His wealth is basically impossible to calculate. That hasn’t stopped anyone trying.',
        image: IMG.gold,
        imageAlt: 'Mansa Musa depicted holding a nugget of pure gold in the Catalan Atlas',
      },
      {
        hook: 'Mansa is a title, not a name.',
        reveal: 'It means something like “king of kings”. His name was Musa.',
        image: IMG.cover,
        imageAlt: 'The royal Saharan caravan of Mansa Musa at sunrise',
      },
    ],
  }],

};