import { TemplateEntry } from '../../../types/aiStory';
import { MapDrawRoute } from './MapDrawRoute';
import { MapStepper } from './MapStepper';
import { MapCompass } from './MapCompass';
import { MapTreasure } from './MapTreasure';
import { MapGridRef } from './MapGridRef';
import { MapTransit } from './MapTransit';
import { MapDepartures } from './MapDepartures';
import { MapPinCards } from './MapPinCards';
import { MapGanganTravels } from './MapGanganTravels';
import { MapFoldout } from './MapFoldout';
import { MapPhotoPins } from './MapPhotoPins';
import { MapStickyMini } from './MapStickyMini';
import { MapNight } from './MapNight';
import { MapLocationTags } from './MapLocationTags';
import { MapDirections } from './MapDirections';

const f = (n: string) => `components/templates/map/${n}.tsx`;

export const mapMore: TemplateEntry[] = [
{ id: 'draw-route', name: 'Drawn route', use: 'Journeys; scroll-driven.', file: f('MapDrawRoute'), Component: MapDrawRoute },
{ id: 'stepper', name: 'Stop by stop', use: 'Exploring each place.', file: f('MapStepper'), Component: MapStepper },
{ id: 'compass', name: 'Compass', use: 'Exploration and navigation.', file: f('MapCompass'), Component: MapCompass },
{ id: 'treasure', name: 'Treasure map', use: 'Quests and legends.', file: f('MapTreasure'), Component: MapTreasure },
{ id: 'grid-ref', name: 'Atlas grid', use: 'Classrooms and reference.', file: f('MapGridRef'), Component: MapGridRef },
{ id: 'transit', name: 'Transit line', use: 'Linear journeys.', file: f('MapTransit'), Component: MapTransit },
{ id: 'departures', name: 'Departures board', use: 'Travel and migration.', file: f('MapDepartures'), Component: MapDepartures },
{ id: 'pin-cards', name: 'Pin cards', use: 'Places with detail.', file: f('MapPinCards'), Component: MapPinCards },
{ id: 'gangan-travels', name: 'Gangan travels', use: 'Younger readers.', file: f('MapGanganTravels'), Component: MapGanganTravels },
{ id: 'foldout', name: 'Folded map', use: 'Road trips, vintage feel.', file: f('MapFoldout'), Component: MapFoldout },
{ id: 'photo-pins', name: 'Photo pins', use: 'Image-rich place stories.', file: f('MapPhotoPins'), Component: MapPhotoPins },
{ id: 'sticky-mini', name: 'Sticky map', use: 'Long, place-by-place stories.', file: f('MapStickyMini'), Component: MapStickyMini },
{ id: 'night', name: 'Night map', use: 'Moody, atmospheric.', file: f('MapNight'), Component: MapNight },
{ id: 'location-tags', name: 'Travel feed', use: 'Social-native readers.', file: f('MapLocationTags'), Component: MapLocationTags },
{ id: 'directions', name: 'Directions', use: 'Walks and pilgrimages.', file: f('MapDirections'), Component: MapDirections }];