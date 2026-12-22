import { ROUTE, SCHOOL, UNIVERSITY } from "./WeddingGame.config";
import type { Input, Outfit, Player } from "./WeddingGame.types";

export const createPlayer = (): Player => ({
  x: ROUTE.start,
  facing: 1,
  moving: false,
  stride: 0,
  outfit: "schoolboy",
  pickupTime: null,
});

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export const getStage = (x: number) => (x < UNIVERSITY.start ? SCHOOL : UNIVERSITY);

export const getSunset = (x: number) =>
  clamp((x - SCHOOL.certificate) / (UNIVERSITY.sign - SCHOOL.certificate), 0, 1);

const getOutfit = (current: Outfit, x: number): Outfit => {
  if (x >= UNIVERSITY.diploma - ROUTE.pickupDistance) return "graduate";

  if (current === "schoolboy" && x >= SCHOOL.certificate - ROUTE.pickupDistance) return "student";

  return current;
};

export const advance = (player: Player, input: Input, dt: number, time: number): Player => {
  const { speed, left, right } = ROUTE;

  const direction = input.held || (Math.sign(input.step) as -1 | 0 | 1);
  const seconds = input.held ? dt : Math.min(Math.abs(input.step), dt);
  const x = clamp(player.x + direction * speed * seconds, left, right);
  const outfit = getOutfit(player.outfit, x);

  return {
    x,
    facing: direction || player.facing,
    moving: player.x !== x,
    stride: player.stride + Math.abs(x - player.x),
    outfit,
    pickupTime: outfit !== player.outfit ? time : player.pickupTime,
  };
};

export const getCamera = (position: number, width: number) => {
  const lead = Math.min(148, width * 0.23);

  return clamp(position + lead - width / 2, 0, Math.max(0, ROUTE.width - width));
};
