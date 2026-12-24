import { getPickupX, rewardStages, ROUTE, stages, WEDDING } from "entities/stage";

import { MOVEMENT } from "./Player.config";
import type { Direction, Input, Outfit, Player } from "./Player.types";

export const createPlayer = (): Player => ({
  x: ROUTE.start,
  facing: 1,
  moving: false,
  stride: 0,
  lastReward: null,
  collected: 0,
  pickupTime: null,
});

export const getOutfit = (collected: number): Outfit => rewardStages[collected]?.outfit ?? "groom";

export const advance = (
  player: Player,
  input: Input,
  dt: number,
  time: number,
  limit = Infinity,
): Player => {
  const direction = input.held || (Math.sign(input.step) as Direction | 0);
  const seconds = input.held ? dt : Math.min(Math.abs(input.step), dt);
  const nextX = player.x + direction * MOVEMENT.speed * seconds;
  const x = Math.min(WEDDING.finishX, Math.max(player.x, limit), Math.max(ROUTE.left, nextX));

  let passed = 0;

  while (
    passed < rewardStages.length &&
    x >= getPickupX(rewardStages[passed]) - MOVEMENT.pickupDistance
  ) {
    passed++;
  }

  const collected = x === WEDDING.finishX ? stages.length : Math.max(player.collected, passed);

  return {
    x,
    facing: direction || player.facing,
    moving: player.x !== x,
    stride: player.stride + Math.abs(x - player.x),
    lastReward: rewardStages[passed - 1]?.reward ?? null,
    collected,
    pickupTime: collected !== player.collected ? time : player.pickupTime,
  };
};
