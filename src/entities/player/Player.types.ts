import type { Reward, RewardStage } from "entities/stage";

export type Direction = -1 | 1;

export type Outfit = RewardStage["outfit"] | "groom";

export type Input = {
  held: Direction | 0;
  step: number;
};

export type Player = {
  x: number;
  facing: Direction;
  stride: number;
  moving: boolean;
  lastReward: Reward | null;
  collected: number;
  pickupTime: number | null;
};
