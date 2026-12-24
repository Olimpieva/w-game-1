import { karate } from "./config/karate";
import { kindergarten } from "./config/kindergarten";
import { school } from "./config/school";
import { university } from "./config/university";
import { wedding } from "./config/wedding";
import { work } from "./config/work";

const blockWidth = 1840;
const panoramaWidth = 2172;

export const KINDERGARTEN = { ...kindergarten, start: 0 };
export const SCHOOL = { ...school, start: KINDERGARTEN.start + blockWidth };
export const KARATE = { ...karate, start: SCHOOL.start + blockWidth };
export const UNIVERSITY = { ...university, start: KARATE.start + blockWidth };
export const WORK = { ...work, start: UNIVERSITY.start + blockWidth };

const weddingStart = WORK.start + panoramaWidth;
const archX = weddingStart + wedding.archOffset;

export const WEDDING = {
  ...wedding,
  start: weddingStart,
  archX,
  finishX: archX - wedding.groomOffset,
};

export const rewardStages = [KINDERGARTEN, SCHOOL, KARATE, UNIVERSITY, WORK] as const;
export const stages = [...rewardStages, WEDDING] as const;
export const stagesFromEnd = [...stages].reverse();

export const ROUTE = {
  width: WEDDING.start + panoramaWidth,
  height: 724,
  viewportWidth: panoramaWidth,
  left: 310,
  start: 642,
};
