import { CAMPUS } from "./WeddingGame.config";
import type { Input, Player } from "./WeddingGame.types";

export const createPlayer = (): Player => ({
  x: CAMPUS.start,
  facing: 1,
  moving: false,
  stride: 0,
  graduated: false,
  pickupTime: null,
});

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export const advance = (player: Player, input: Input, dt: number, time: number): Player => {
  const { speed, left, right, diploma } = CAMPUS;

  const direction = input.held || (Math.sign(input.step) as -1 | 0 | 1);
  const seconds = input.held ? dt : Math.min(Math.abs(input.step), dt);
  const x = clamp(player.x + direction * speed * seconds, left, right);
  const collected = !player.graduated && x >= diploma - 43;

  return {
    x,
    facing: direction || player.facing,
    moving: player.x !== x,
    stride: player.stride + Math.abs(x - player.x),
    graduated: player.graduated || collected,
    pickupTime: collected ? time : player.pickupTime,
  };
};

export const getCamera = (position: number, width: number) => {
  const lead = Math.min(148, width * 0.23);

  return clamp(position + lead - width / 2, 0, Math.max(0, CAMPUS.width - width));
};
