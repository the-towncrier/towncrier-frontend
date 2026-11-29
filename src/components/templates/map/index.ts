import { TemplateEntry } from '../../../types/aiStory';
import { MapRoute } from './MapRoute';
import { MapPinList } from './MapPinList';
import { MapJourney } from './MapJourney';
import { MapCoordinates } from './MapCoordinates';
import { MapDistance } from './MapDistance';
import { MapChart } from './MapChart';
import { MapRadar } from './MapRadar';
import { MapPostcards } from './MapPostcards';
import { MapSplitPlace } from './MapSplitPlace';
import { MapBigPlace } from './MapBigPlace';
import { MapBoardingPass } from './MapBoardingPass';
import { MapSignposts } from './MapSignposts';
import { MapPassport } from './MapPassport';
import { MapOverImage } from './MapOverImage';
import { MapTabs } from './MapTabs';
import { MapLegend } from './MapLegend';
import { MapZoom } from './MapZoom';
import { MapItinerary } from './MapItinerary';
import { MapTable } from './MapTable';
import { MapPlaceCards } from './MapPlaceCards';

const f = (n: string) => `components/templates/map/${n}.tsx`;

export const mapTemplates: TemplateEntry[] = [
{ id: 'route', name: 'Route', use: 'Journeys at a glance.', file: f('MapRoute'), Component: MapRoute },
{ id: 'pin-list', name: 'Pins + index', use: 'Several places worth explaining.', file: f('MapPinList'), Component: MapPinList },
{ id: 'journey', name: 'Journey', use: 'Interactive, stop by stop.', file: f('MapJourney'), Component: MapJourney },
{ id: 'coordinates', name: 'Coordinates', use: 'One place, typographic.', file: f('MapCoordinates'), Component: MapCoordinates },
{ id: 'distance', name: 'Line diagram', use: 'Order matters more than geography.', file: f('MapDistance'), Component: MapDistance },
{ id: 'chart', name: 'Old chart', use: 'Exploration and trade stories.', file: f('MapChart'), Component: MapChart },
{ id: 'radar', name: 'Radar', use: 'A single place as a moment.', file: f('MapRadar'), Component: MapRadar },
{ id: 'postcards', name: 'Postcards', use: 'Warm, travel-style stories.', file: f('MapPostcards'), Component: MapPostcards },
{ id: 'split-place', name: 'Map + photo', use: 'Places with strong images.', file: f('MapSplitPlace'), Component: MapSplitPlace },
{ id: 'big-place', name: 'Big names', use: 'When the names themselves are evocative.', file: f('MapBigPlace'), Component: MapBigPlace },
{ id: 'boarding-pass', name: 'Boarding passes', use: 'Journeys with clear legs.', file: f('MapBoardingPass'), Component: MapBoardingPass },
{ id: 'signposts', name: 'Signpost', use: 'Playful, younger readers.', file: f('MapSignposts'), Component: MapSignposts },
{ id: 'passport', name: 'Passport stamps', use: 'Travel and migration.', file: f('MapPassport'), Component: MapPassport },
{ id: 'over-image', name: 'Route over image', use: 'Atmospheric, landscape stories.', file: f('MapOverImage'), Component: MapOverImage },
{ id: 'tabs', name: 'Place tabs', use: 'Exploring places one by one.', file: f('MapTabs'), Component: MapTabs },
{ id: 'legend', name: 'Legend', use: 'Printed-guide feel.', file: f('MapLegend'), Component: MapLegend },
{ id: 'zoom', name: 'Zoom in', use: 'Interactive exploration.', file: f('MapZoom'), Component: MapZoom },
{ id: 'itinerary', name: 'Itinerary', use: 'Mobile-friendly route list.', file: f('MapItinerary'), Component: MapItinerary },
{ id: 'table', name: 'Gazetteer', use: 'Reference and classrooms.', file: f('MapTable'), Component: MapTable },
{ id: 'place-cards', name: 'Place cards', use: 'Places, not routes.', file: f('MapPlaceCards'), Component: MapPlaceCards }];