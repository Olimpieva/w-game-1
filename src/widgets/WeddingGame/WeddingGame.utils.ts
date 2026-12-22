import {
  KARATE,
  locations,
  locationsFromEnd,
  ROUTE,
  SCHOOL,
  UNIVERSITY,
} from "./WeddingGame.config";
import type { Input, Outfit, Player } from "./WeddingGame.types";

export const createPlayer = (): Player => ({
  x: ROUTE.start,
  facing: 1,
  moving: false,
  stride: 0,
  collected: 0,
  pickupTime: null,
});

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export const getStage = (x: number) => locationsFromEnd.find(stage => x >= stage.start) ?? SCHOOL;

export const getSunset = (x: number) =>
  clamp((x - KARATE.pickup) / (UNIVERSITY.sign - KARATE.pickup), 0, 1);

export const getOutfit = (collected: number): Outfit => locations[collected]?.outfit ?? "graduate";

export const advance = (player: Player, input: Input, dt: number, time: number): Player => {
  const { speed, left, right } = ROUTE;

  const direction = input.held || (Math.sign(input.step) as -1 | 0 | 1);
  const seconds = input.held ? dt : Math.min(Math.abs(input.step), dt);
  const x = clamp(player.x + direction * speed * seconds, left, right);

  let collected = player.collected;

  while (collected < locations.length && x >= locations[collected].pickup - ROUTE.pickupDistance) {
    collected++;
  }

  return {
    x,
    facing: direction || player.facing,
    moving: player.x !== x,
    stride: player.stride + Math.abs(x - player.x),
    collected,
    pickupTime: collected !== player.collected ? time : player.pickupTime,
  };
};

export const getCamera = (position: number, width: number) => {
  const lead = Math.min(148, width * 0.23);

  return clamp(position + lead - width / 2, 0, Math.max(0, ROUTE.width - width));
};
