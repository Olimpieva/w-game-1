import {
  KARATE,
  locations,
  ROUTE,
  stages,
  stagesFromEnd,
  UNIVERSITY,
  WEDDING,
  WORK,
} from "./WeddingGame.config";
import type { Input, Outfit, Player } from "./WeddingGame.types";

export const createPlayer = (): Player => ({
  x: ROUTE.start,
  facing: 1,
  moving: false,
  stride: 0,
  lastReward: null,
  collected: 0,
  pickupTime: null,
});

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export const getStage = (x: number) => stagesFromEnd.find(stage => x >= stage.start) ?? stages[0];

const transition = (x: number, from: number, to: number) => clamp((x - from) / (to - from), 0, 1);

export const getSunset = (x: number) => transition(x, KARATE.pickup, UNIVERSITY.start + 1000);

export const getDusk = (x: number) => transition(x, UNIVERSITY.pickup, WORK.start + 1000);

export const getNight = (x: number) => transition(x, WORK.pickup, WEDDING.start + 500);

export const getOutfit = (collected: number): Outfit => locations[collected]?.outfit ?? "groom";

export const advance = (player: Player, input: Input, dt: number, time: number): Player => {
  const { speed, left, right } = ROUTE;

  const direction = input.held || (Math.sign(input.step) as -1 | 0 | 1);
  const seconds = input.held ? dt : Math.min(Math.abs(input.step), dt);
  const x = clamp(player.x + direction * speed * seconds, left, right);

  // На обратном пути подсказки меняются, а собранные трофеи остаются.
  let passed = 0;

  while (passed < locations.length && x >= locations[passed].pickup - ROUTE.pickupDistance) {
    passed++;
  }

  const collected = x === WEDDING.pickup ? stages.length : Math.max(player.collected, passed);

  return {
    x,
    facing: direction || player.facing,
    moving: player.x !== x,
    stride: player.stride + Math.abs(x - player.x),
    lastReward: locations[passed - 1]?.reward ?? null,
    collected,
    pickupTime: collected !== player.collected ? time : player.pickupTime,
  };
};

export const getCamera = (position: number, width: number) => {
  const lead = Math.min(148, width * 0.23);

  // В конце пути камера останавливается по центру арки.
  return Math.max(0, Math.min(position + lead, WEDDING.arch) - width / 2);
};
