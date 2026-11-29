import { StoryScript } from '../../types/script';

const IMG = {
  cover: "/images/stories/kano-groundnut-pyramids.jpg",
  workers: "/images/stories/groundnut-workers.jpg",
  trucks: "/images/stories/kano-groundnut-pyramids.jpg"
};

export const groundnutScript: StoryScript = {
  slug: 'groundnut-pyramids',
  soundscape: 'desert',
  soundLabel: 'Sahel wind and a slow market bell',
  displayFont: "'Archivo Black'",
  mascotMood: 'curious',
  hero: {
    variant: 'pyramid',
    image: IMG.cover,
    imageAlt: 'Giant pyramids built from sacks of groundnuts in Kano',
    eyebrow: 'Kano, Northern Nigeria · 1950s – 1970s',
    title: ['Nigeria', 'had', 'pyramids'],
    sub: 'They weren’t made of stone. They were made of peanuts. Thousands of sacks, stacked into towers, and then one day they were gone.'
  },
  closing: { line: 'Groundnuts built them. Oil made us forget.', sub: 'Kano · 1950s – 1970s' },
  scenes: [
  { kind: 'words', text: 'Egypt has pyramids of stone. Kano had pyramids of groundnuts. We know which ones tasted better.', accent: ['groundnuts.', 'tasted'] },
  { kind: 'chapter', id: 'gold', number: '01', title: 'Groundnut gold', image: IMG.trucks, kicker: 'the North’s cash crop' },
  {
    kind: 'image',
    src: IMG.trucks,
    alt: 'Lorries loaded with groundnut sacks beside giant pyramids',
    lines: ['Farmers across the North grow groundnuts.', 'The railway brings them to Kano.', 'Then the sacks pile up. And up.'],
    label: 'Illustrative image'
  },
  {
    kind: 'stats',
    tone: 'accent',
    items: [
    { value: 1912, label: 'the railway reaches Kano' },
    { value: 1, suffix: ' M+', label: 'tonnes exported in peak years' },
    { value: 15000, label: 'sacks in one pyramid, reportedly' }],

    note: 'Figures are approximate; accounts of pyramid sizes vary.'
  },
  { kind: 'chapter', id: 'build', number: '02', title: 'How to build one', tone: 'surface', kicker: 'no architect needed' },
  { kind: 'special', component: 'pyramid-builder' },
  {
    kind: 'image',
    src: IMG.workers,
    alt: 'Workers carrying sacks up a pyramid',
    align: 'left',
    lines: ['Workers carry each sack on their heads.', 'Up the steps. In the heat.', 'The pyramids become Kano’s postcard.'],
    label: 'Illustrative image'
  },
  {
    kind: 'gallery',
    title: 'The pyramid years',
    items: [
    { src: IMG.cover, alt: 'Groundnut pyramids', caption: 'A skyline of sacks.', shape: 'wide' },
    { src: IMG.workers, alt: 'Workers stacking sacks', caption: 'Every sack carried by hand.', shape: 'tall' },
      { src: IMG.trucks, alt: 'Lorries at the depot', caption: 'Next stop: the coast, then Europe.', shape: 'square' }]
  },
  {
    kind: 'clip',
    videoSrc: '/Videos/Groundnut Pyramid Story.mp4',
    label: 'Kano · Groundnut Pyramids · Motion Sequence',
  },
  { kind: 'chapter', id: 'oil', number: '03', title: 'Oil arrives', image: IMG.cover, kicker: '1970s' },
  { kind: 'words', text: 'Then came oil, drought and a disease called rosette. The pyramids shrank. Then they disappeared.', accent: ['oil,', 'disappeared.'] },
  {
    kind: 'facts',
    items: [
      {
        hook: 'The pyramids were on postcards and stamps.',
        reveal: 'For a while, they were one of Nigeria’s most photographed sights.',
        image: IMG.cover,
        imageAlt: 'The famous groundnut pyramids in Kano on an archival postcard view',
      },
      {
        hook: 'Groundnuts once funded the North.',
        reveal: 'Export earnings helped pay for schools, roads and regional government.',
        image: IMG.trucks,
        imageAlt: 'Lorries and railcars loaded with groundnuts at the Kano depot',
      },
      {
        hook: 'The Sahel drought hit hard.',
        reveal: 'Poor rains in the early 1970s devastated harvests across the region.',
        image: IMG.workers,
        imageAlt: 'Workers stacking heavy sacks of groundnuts in the Sahel heat',
      },
      {
        hook: 'People still talk about bringing them back.',
        reveal: 'Revival campaigns mention the pyramids as a symbol of what farming once did.',
        image: IMG.cover,
        imageAlt: 'Towering pyramids of peanut sacks standing over Kano',
      },
    ],
  }],

};