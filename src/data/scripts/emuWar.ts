import { StoryScript } from '../../types/script';

const IMG = {
  cover: "/images/stories/emu-war-lewis-gun.jpg",
  charge: "/images/stories/emu-charge.jpg",
  outbackWild: "/images/stories/emu-outback-wild.jpg",
  wheatFarmland: "/images/stories/emu-wheat-farmland.jpg",
  desertFlock: "/images/stories/emu-desert-flock.jpg",
  soldiers: "/images/stories/emu-war-lewis-gun.jpg"
};

export const emuWarScript: StoryScript = {
  slug: 'great-emu-war',
  soundscape: 'outback',
  soundLabel: 'outback wind and distant emu booms',
  displayFont: 'Anton',
  mascotMood: 'surprised',
  hero: {
    variant: 'scoreboard',
    image: IMG.desertFlock,
    imageAlt: 'A huge flock of emus sprinting across a dusty wheat field',
    eyebrow: 'Campion, Western Australia · November 1932',
    title: ['Army', 'vs', 'Birds'],
    sub: 'Australia sent soldiers with machine guns to fight emus. You already know how this ends. You don’t know how badly.',
    treatment: 'archival'
  },
  closing: { line: 'The emus won. Nobody has asked for a rematch.', sub: 'Western Australia · 1932' },
  scenes: [
  { kind: 'words', text: 'After the First World War, veterans were given farmland. Then 20,000 emus moved in.', accent: ['20,000', 'emus'] },
  { kind: 'chapter', id: 'problem', number: '01', title: 'The wheat problem', image: IMG.wheatFarmland, imageClassName: 'archival', kicker: 'Western Australia · 1932' },
  {
    kind: 'image',
    src: IMG.outbackWild,
    alt: 'Emus running across farmland',
    treatment: 'archival',
    lines: ['Wheat prices crash.', 'Then the emus arrive for breakfast.', 'Fences? They walk straight through them.'],
    label: 'Illustrative image'
  },
  {
    kind: 'stats',
    tone: 'accent',
    items: [
    { value: 20000, suffix: '+', label: 'emus, by the farmers’ count' },
    { value: 2, label: 'Lewis machine guns' },
    { value: 10000, label: 'rounds of ammunition' }],

    note: 'Figures from contemporary reports; the emu count was an estimate.'
  },
  { kind: 'chapter', id: 'major', number: '02', title: 'Enter the Major', tone: 'surface', kicker: 'Royal Australian Artillery' },
  {
    kind: 'image',
    src: IMG.soldiers,
    alt: 'Two soldiers beside a machine gun on a truck',
    treatment: 'archival',
    align: 'left',
    lines: ['Major G.P.W. Meredith.', 'Two soldiers. Two guns.', 'One very confident plan.'],
    label: 'Illustrative image'
  },
  { kind: 'special', component: 'emu-scoreboard' },
  {
    kind: 'clip',
    videoSrc: '/Videos/Emu War Story.mp4',
    label: 'Campion · November 1932 · Motion Sequence',
  },
  { kind: 'chapter', id: 'rounds', number: '03', title: 'The rounds', image: IMG.charge, imageClassName: 'archival', kicker: 'November – December 1932' },
  {
    kind: 'timeline',
    title: 'How it went',
    treatment: 'archival',
    items: [
    { year: '2 Nov', title: 'First ambush. The emus scatter out of range.', image: IMG.outbackWild, alt: 'Emus scattering' },
    { year: '4 Nov', title: 'A flock of 1,000 approaches. The gun jams.', image: IMG.soldiers, alt: 'Soldiers with a jammed gun' },
    { year: '8 Nov', title: 'Withdrawn. The press has a field day.', image: IMG.wheatFarmland, alt: 'Wheat fields in Campion' },
    { year: '13 Nov', title: 'Round two. Farmers asked nicely.', image: IMG.charge, alt: 'Emus on farmland' },
    { year: '10 Dec', title: 'Called off. For good.', image: IMG.cover, alt: 'Soldiers packing up' }]

  },
  {
    kind: 'quote',
    quote: 'If we had a military division with the bullet-carrying capacity of these birds, it would face any army in the world.',
    by: 'Major G.P.W. Meredith, as reported in 1932',
    tone: 'accent'
  },
  { kind: 'words', text: 'Somewhere in Parliament, a man asked if medals would be given to the emus.', accent: ['medals', 'emus.'] },
  { kind: 'chapter', id: 'after', number: '04', title: 'The emus win', tone: 'surface', kicker: 'and then what' },
  {
    kind: 'facts',
    items: [
      {
        hook: 'The army tried mounting a gun on a truck.',
        reveal: 'The ground was so rough the gunner couldn’t aim. The emus outran it anyway.',
        image: IMG.soldiers,
        imageAlt: 'Two soldiers with a machine gun on a truck during the Emu War',
      },
      {
        hook: 'Emus can run about 50 km/h.',
        reveal: 'Faster than the trucks on those roads. Not ideal for a chase.',
        image: IMG.desertFlock,
        imageAlt: 'Flock of emus sprinting at high speed across the outback',
      },
      {
        hook: 'Farmers asked for help again. Many times.',
        reveal: 'In later years, the government gave them ammunition instead of soldiers.',
        image: IMG.wheatFarmland,
        imageAlt: 'Western Australian wheat fields in Campion',
      },
      {
        hook: 'The emu is on Australia’s coat of arms.',
        reveal: 'Right there next to the kangaroo. Victory has its perks.',
        image: IMG.outbackWild,
        imageAlt: 'Wild Australian emus roaming the open terrain',
      },
    ],
  }],

};