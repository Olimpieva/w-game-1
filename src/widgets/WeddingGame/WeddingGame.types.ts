import type { GameLocation } from "./WeddingGame.config";

export type Direction = -1 | 1;

export type Outfit = "preschooler" | "schoolboy" | "karateka" | "student" | "graduate" | "groom";

export type Input = {
  held: Direction | 0;
  step: number;
};

export type Player = {
  x: number;
  facing: Direction;
  stride: number;
  moving: boolean;
  lastReward: GameLocation["reward"] | null;
  collected: number;
  pickupTime: number | null;
};
