export type Direction = -1 | 1;

export type Outfit = "schoolboy" | "student" | "graduate";

export type Input = {
  held: Direction | 0;
  step: number;
};

export type Player = {
  x: number;
  facing: Direction;
  stride: number;
  moving: boolean;
  outfit: Outfit;
  pickupTime: number | null;
};
