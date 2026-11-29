import { AiStory } from '../types/aiStory';
import { CI } from './campaignImages';

const IMG = {
  mosqueNow: "/8d9a420e-9f41-4251-a009-aff9046d32e4.jpg",
  mosqueEngraving: "/1b4f1d60-5e2f-44e2-8b9a-9e629aad8a34.jpg",
  catalanAtlas: "/c4fd8766-e3b0-4592-b8c6-a86a32d73a36.jpg",
  manuscripts: "/21084b6b-110d-4dd8-a634-83c9ef975d41.jpg",
  cairoMarket: "/5187a4e8-5cdf-46ec-a74f-9d69ec9f7269.jpg"
};

/**
 * One sample story in the shape AI Studio returns, used to preview every section template.
 * Facts are drawn from commonly cited sources but should be verified before publishing.
 * All images are recreations or illustrations.
 */
export const sampleStory: AiStory = {
  id: 'mansa-musa',
  prompt: 'Mansa Musa’s golden pilgrimage',
  title: 'The King Who Crashed the Price of Gold',
  short: 'Mansa Musa',
  kicker: 'People · Wealth',
  place: 'Mali Empire',
  coords: '16.8° N, 3.0° W',
  period: '1324 – 1325',
  year: '1324',
  hook: 'A pilgrimage from Mali to Mecca with so much gold that Cairo’s markets felt it for years.',
  summary: 'The caravan, the spending spree, and how one trip put West Africa on Europe’s maps.',
  image: CI.mansaMusa,
  imageAlt: 'A king in gold robes (recreation)',
  gallery: [CI.mansaMusa, IMG.cairoMarket, IMG.mosqueNow, CI.caravan],
  accent: 'crier',
  readMinutes: 18,
  chapters: [
  { title: 'The mansa of Mali', body: 'Musa took power around 1312, ruling an empire built on gold and salt.' },
  { title: 'A caravan like a city', body: 'Later accounts describe tens of thousands of travellers crossing the Sahara.' },
  { title: 'Cairo, 1324', body: 'He gave gold so freely that its value in Cairo fell.' },
  { title: 'Timbuktu rising', body: 'He came home with scholars and an architect, and Timbuktu changed.' },
  { title: 'On the map', body: 'By 1375, a European atlas showed him holding a gold nugget.' }],

  quote: {
    text: 'This man flooded Cairo with his benefactions. He left no court emir nor holder of a royal office without the gift of a load of gold.',
    by: 'Al-Umari',
    note: 'Writing in Cairo, c. 1340s (trans.)'
  },
  timeline: [
  { year: '1312', title: 'Musa becomes mansa', body: 'He inherits an empire rich in gold.' },
  { year: '1324', title: 'Cairo', body: 'The caravan reaches Cairo on the way to Mecca.' },
  { year: '1325', title: 'Home', body: 'He returns through Timbuktu with scholars in tow.' },
  { year: 'c. 1327', title: 'Djinguereber', body: 'The great mosque of Timbuktu is built.' },
  { year: '1375', title: 'The Catalan Atlas', body: 'A European map shows him holding gold.' }],

  stats: [
  { value: '1324', label: 'the year his caravan reached Cairo' },
  { value: '12', label: 'years later, al-Umari said gold still hadn’t recovered' },
  { value: '60,000', label: 'travellers in the caravan, by later accounts' },
  { value: '1375', label: 'the year Europe drew him on a map' }],

  people: [
  { name: 'Mansa Musa', role: 'Ruler of Mali', line: 'Spent like a legend. Became one.', image: CI.mansaMusa },
  { name: 'Abu Ishaq al-Sahili', role: 'Poet and architect', line: 'Came back with Musa; credited with Djinguereber.' },
  { name: 'Al-Umari', role: 'Chronicler in Cairo', line: 'Wrote down what Cairo remembered.' },
  { name: 'Abu Bakr II', role: 'His predecessor', line: 'Said by Musa to have sailed into the Atlantic.' }],

  photos: [
  { src: CI.mansaMusa, caption: 'Mansa Musa, as imagined in gold robes' },
  { src: CI.caravan, caption: 'A caravan crossing the Sahara' },
  { src: IMG.cairoMarket, caption: 'Cairo’s markets, where gold changed hands' },
  { src: IMG.catalanAtlas, caption: 'In the style of the Catalan Atlas, 1375' },
  { src: IMG.mosqueNow, caption: 'Djinguereber Mosque, Timbuktu, today' },
  { src: IMG.manuscripts, caption: 'Timbuktu’s manuscripts' }],

  facts: [
  { hook: 'He passed through Cairo in 1324.', reveal: 'He gave away so much gold that its value there dropped for years.' },
  { hook: 'A European map drew him in 1375.', reveal: 'The Catalan Atlas shows him enthroned, holding a gold nugget.' },
  { hook: 'He brought an architect home.', reveal: 'Abu Ishaq al-Sahili is credited with Timbuktu’s Djinguereber Mosque.' },
  { hook: 'He ran short of money on the way back.', reveal: 'Accounts say he borrowed from Cairo merchants for the journey home.' },
  { hook: 'His empire reached the ocean.', reveal: 'Mali stretched from the Atlantic coast deep into the Sahel.' }],

  claims: [
  { text: 'Gold lost value in Cairo after his visit.', real: true, why: 'Al-Umari reported prices still hadn’t recovered 12 years later.' },
  { text: 'He travelled to Mecca by ship.', real: false, why: 'He crossed the Sahara overland, through Egypt.' },
  { text: 'A 1375 European map shows him holding gold.', real: true, why: 'The Catalan Atlas, now in Paris.' },
  { text: 'He founded the city of Timbuktu.', real: false, why: 'Timbuktu already existed; he helped it flourish.' },
  { text: 'He borrowed money on the way home.', real: true, why: 'Accounts say he borrowed from Cairo merchants.' }],

  compare: {
    subject: 'Djinguereber Mosque, Timbuktu',
    then: { image: IMG.mosqueEngraving, year: 'c. 1327', caption: 'Built after Musa’s return, credited to al-Sahili' },
    now: { image: IMG.mosqueNow, year: 'Today', caption: 'Still standing, part of a UNESCO World Heritage Site' }
  },
  places: [
  { name: 'Niani', note: 'Often named as the capital of Mali', x: 12, y: 74 },
  { name: 'Walata', note: 'A Saharan trading town', x: 14, y: 52 },
  { name: 'Tuat', note: 'Oases on the desert route', x: 36, y: 32 },
  { name: 'Cairo', note: 'Where the gold flooded the market', x: 70, y: 28 },
  { name: 'Mecca', note: 'The destination of the hajj', x: 88, y: 54 }],

  routeNote: 'Approximate route. Not to scale; historians reconstruct it differently.',
  media: {
    title: 'The caravan crosses the Sahara',
    length: '2:40',
    seconds: 160,
    note: 'Sound design, not a historical recording.',
    transcript: [
    'Dawn. Camels kneel in the sand.',
    'Bells, voices, the creak of leather loads.',
    'Somewhere in the line: gold, carried by the ton.',
    'Ahead, months of desert. Behind, an empire.'],

    layers: ['Wind', 'Camel bells', 'Voices', 'Drums', 'Footsteps']
  },
  body: [
  'In 1324, the ruler of the Mali Empire set out for Mecca. Mali sat between the salt mines of the Sahara and the gold fields of the south, and it had grown rich on both.',
  'Writers in Cairo remembered the arrival for decades. Musa’s party is said to have given gold to officials, merchants and the poor, so freely that its value in the city fell.',
  'On the way home he brought scholars and the poet-architect Abu Ishaq al-Sahili. Timbuktu grew into a centre of learning, with mosques and libraries that outlasted the empire.',
  'Fifty years later, a mapmaker in Majorca drew Musa on the Catalan Atlas, crowned and holding a nugget of gold. West Africa had entered Europe’s imagination.'],

  takeaways: [
  'Mali grew rich by controlling the gold and salt trade.',
  'Musa’s spending in Cairo was remembered for decades.',
  'His return helped turn Timbuktu into a city of scholars.'],

  terms: [
  { term: 'Mansa', meaning: 'A Mandinka title meaning king or emperor.' },
  { term: 'Hajj', meaning: 'The pilgrimage to Mecca that Muslims make at least once if they can.' },
  { term: 'Sahel', meaning: 'The belt of dry grassland along the southern edge of the Sahara.' },
  { term: 'Caravan', meaning: 'A group of travellers and pack animals crossing long distances together.' },
  { term: 'Djinguereber', meaning: 'The great mud-brick mosque of Timbuktu, linked to Musa’s return.' },
  { term: 'Catalan Atlas', meaning: 'A 1375 map from Majorca that shows Musa holding gold.' }],

  legacy: [
  { title: 'A city of scholars', body: 'Timbuktu became known for its mosques, schools and manuscripts.', when: '14th–16th c.' },
  { title: 'On Europe’s maps', body: 'The Catalan Atlas showed West Africa as a land of gold and kings.', when: '1375' },
  { title: 'A name that stuck', body: 'Musa is still often called one of the richest people who ever lived.', when: 'Today' },
  { title: 'Manuscripts that survived', body: 'Families in Timbuktu still guard thousands of old manuscripts.', when: 'Today' }],

  quiz: [
  { q: 'In what year did Mansa Musa’s caravan reach Cairo?', options: ['1066', '1324', '1492', '1600'], answer: 1, why: 'He reached Cairo in 1324.' },
  { q: 'What happened to gold in Cairo after his visit?', options: ['Its value fell', 'It was banned', 'It doubled', 'Nothing'], answer: 0, why: 'So much arrived that it lost value.' },
  { q: 'Which map shows him holding gold?', options: ['Mappa Mundi', 'Catalan Atlas', 'Piri Reis map', 'Tabula Rogeriana'], answer: 1, why: 'The Catalan Atlas of 1375.' },
  { q: 'Which city’s great mosque is linked to his return?', options: ['Kano', 'Timbuktu', 'Cairo', 'Accra'], answer: 1, why: 'Djinguereber in Timbuktu.' }],

  guess: { question: 'How many people travelled in the caravan, by later accounts?', answer: 60000, min: 1000, max: 100000, unit: 'people', note: 'Later accounts. Numbers like this are hard to verify.' },
  words: [
  { word: 'TIMBUKTU', hint: 'The city that got a great mosque' },
  { word: 'CAIRO', hint: 'Where gold lost its value' },
  { word: 'CARAVAN', hint: 'How he crossed the Sahara' }],

  sources: [
  'Al-Umari, Masalik al-Absar, c. 1340s',
  'Ibn Khaldun, Kitab al-Ibar, 14th century',
  'The Catalan Atlas, 1375, Bibliothèque nationale de France',
  'Levtzion & Hopkins, Corpus of Early Arabic Sources for West African History, 1981'],

  related: [
  { title: 'The Walls of Benin', kicker: 'Places · Earthworks', image: CI.beninWalls },
  { title: 'Warrior Queen: Amina of Zazzau', kicker: 'People · Legend', image: CI.amina },
  { title: 'Faces from the Clay', kicker: 'Culture · Nok', image: CI.nok }]

};