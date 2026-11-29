import { AiStory } from '../types/aiStory';
import { sampleStory } from './aiStories';

/** A thin story: one person, short lists, no images. Tests every template's fallbacks. */
export const minimalStory: AiStory = {
  id: 'minimal',
  prompt: 'Who invented the talking drum?',
  title: 'The drum that could talk',
  short: 'Talking Drum',
  kicker: 'Music & heritage',
  place: 'Oyo, Nigeria',
  coords: '7.85° N, 3.93° E',
  period: 'Centuries ago',
  year: '1400',
  hook: 'Long before phones, a drum carried messages between towns.',
  summary: 'The dùndún, or talking drum, copies the rise and fall of Yoruba speech, so skilled drummers can send words, praise and warnings across distances.',
  image: '',
  imageAlt: 'A talking drum',
  gallery: [],
  accent: 'crier',
  readMinutes: 3,
  chapters: [{ title: 'A drum that speaks', body: 'Yoruba is a tonal language. By squeezing the drum’s cords, a drummer changes its pitch to match spoken words.' }],
  quote: { text: '', by: '', note: '' },
  timeline: [{ year: '1400s', title: 'Drums at court', body: 'Talking drums announce kings and ceremonies in Oyo.' }],
  stats: [{ value: '2', label: 'heads on a dùndún' }],
  people: [{ name: 'The Ayan drummers', role: 'Hereditary drum lineage', line: 'Drumming is handed down through families.' }],
  photos: [],
  facts: [{ hook: 'The drum can be heard for miles.', reveal: 'On a still day, messages could travel between nearby towns.' }],
  claims: [],
  compare: { subject: 'The talking drum', then: { image: '', year: '1400s', caption: 'Played at court' }, now: { image: '', year: 'Today', caption: 'Played worldwide' } },
  places: [{ name: 'Oyo', note: 'Heart of the old Oyo Empire.', x: 40, y: 55 }],
  routeNote: 'Stylised map, not to scale.',
  media: { title: 'The drum speaks', length: '0:45', seconds: 45, note: 'Read aloud by your device', transcript: [] },
  body: ['Yoruba is a tonal language, and the talking drum copies its tones.'],
  takeaways: ['A drum can imitate speech.'],
  terms: [{ term: 'Dùndún', meaning: 'An hourglass-shaped Yoruba talking drum.' }],
  legacy: [{ title: 'Still played today', body: 'Talking drums feature in jùjú and Afrobeats.' }],
  quiz: [{ q: 'What does the talking drum imitate?', options: ['Speech', 'Birds', 'Rain'], answer: 0, why: 'It copies the tones of spoken Yoruba.' }],
  guess: { question: 'How many heads does a dùndún have?', answer: 2, min: 1, max: 6, unit: 'heads', note: 'One at each end, laced together.' },
  words: [{ word: 'Dundun', hint: 'The drum’s Yoruba name' }],
  sources: [],
  related: []
};

/** The full sample story with every image removed: shows placeholders everywhere. */
export const imagelessStory: AiStory = {
  ...sampleStory,
  id: `${sampleStory.id}-noimg`,
  image: '',
  gallery: [],
  photos: sampleStory.photos.map((p) => ({ ...p, src: '' })),
  people: sampleStory.people.map((p) => ({ ...p, image: undefined })),
  compare: { ...sampleStory.compare, then: { ...sampleStory.compare.then, image: '' }, now: { ...sampleStory.compare.now, image: '' } },
  related: sampleStory.related.map((r) => ({ ...r, image: '' }))
};