import { StoryScript } from '../../types/script';
import { emuWarScript } from './emuWar';
import { dancingPlagueScript } from './dancingPlague';
import { mansaMusaScript } from './mansaMusa';
import { groundnutScript } from './groundnutPyramids';
import { keepRightScript } from './keepRight';

export const storyScripts: Record<string, StoryScript> = {
  [emuWarScript.slug]: emuWarScript,
  [dancingPlagueScript.slug]: dancingPlagueScript,
  [mansaMusaScript.slug]: mansaMusaScript,
  [groundnutScript.slug]: groundnutScript,
  [keepRightScript.slug]: keepRightScript
};