export type Direction = -1 | 1;

export type Input = {
  held: Direction | 0;
  step: number;
};

export type Player = {
  x: number;
  facing: Direction;
  stride: number;
  moving: boolean;
  graduated: boolean;
  pickupTime: number | null;
};
