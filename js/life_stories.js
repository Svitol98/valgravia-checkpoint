// 500 Handcrafted Bilingual (IT / EN) 1982 Citizen Life Stories
// Gender-tagged ('M' | 'F' | 'A'), age-bounded, and mood-tagged (isWarm) for zero repeats across hundreds of shifts!

import { STORIES_1 } from './stories_1.js';
import { STORIES_2 } from './stories_2.js';
import { STORIES_3 } from './stories_3.js';
import { STORIES_4 } from './stories_4.js';
import { STORIES_5 } from './stories_5.js';

export const ALL_LIFE_STORIES = [
  ...STORIES_1,
  ...STORIES_2,
  ...STORIES_3,
  ...STORIES_4,
  ...STORIES_5
];

/**
 * Returns all 500 stories in [citizenLine, inspectorReply, gender, isWarm, minAge, maxAge] format for the active language.
 */
export function getLifeStories(lang = 'it') {
  const isEn = lang === 'en';
  return ALL_LIFE_STORIES.map(([itC, itI, enC, enI, g, w, minA, maxA]) => [
    isEn ? enC : itC,
    isEn ? enI : itI,
    g,
    !!w,
    minA,
    maxA
  ]);
}
