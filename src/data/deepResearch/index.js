import { COURSES_SEM_1_2_DEEP } from './coursesSem1to2Deep.js';
import { COURSES_SEM_3_4_DEEP } from './coursesSem3to4Deep.js';
import { COURSES_SEM_5_6_DEEP } from './coursesSem5to6Deep.js';
import { COURSES_SEM_7_8_DEEP } from './coursesSem7to8Deep.js';
import { ELECTIVES_DEEP_1 } from './electivesDeep1.js';
import { ELECTIVES_DEEP_2 } from './electivesDeep2.js';
import { SKILLS_DEEP_1 } from './skillsDeep1.js';
import { SKILLS_DEEP_2 } from './skillsDeep2.js';

export const DEEP_RESEARCH_BY_ID = {
  ...COURSES_SEM_1_2_DEEP,
  ...COURSES_SEM_3_4_DEEP,
  ...COURSES_SEM_5_6_DEEP,
  ...COURSES_SEM_7_8_DEEP,
  ...ELECTIVES_DEEP_1,
  ...ELECTIVES_DEEP_2,
  ...SKILLS_DEEP_1,
  ...SKILLS_DEEP_2,
};

export function getDeepResearch(id) {
  return DEEP_RESEARCH_BY_ID[id] || null;
}
