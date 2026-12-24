import { KARATE, KINDERGARTEN, stagesFromEnd, UNIVERSITY, WEDDING, WORK } from "./Stage.config";
import type { RewardStage } from "./Stage.types";

export const getStage = (x: number) =>
  stagesFromEnd.find(stage => x >= stage.start) ?? KINDERGARTEN;

export const getPickupX = (stage: RewardStage) => stage.start + stage.pickupOffset;

const transition = (x: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (x - from) / (to - from)));

export const getSunset = (x: number) => transition(x, getPickupX(KARATE), UNIVERSITY.start + 1000);

export const getDusk = (x: number) => transition(x, getPickupX(UNIVERSITY), WORK.start + 1000);

export const getNight = (x: number) => transition(x, getPickupX(WORK), WEDDING.start + 500);
