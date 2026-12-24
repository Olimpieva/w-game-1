import {
  getDusk,
  getPickupX,
  getStage,
  getSunset,
  rewardStages,
  ROUTE,
  WEDDING,
} from "entities/stage";

import { MOVEMENT } from "./Player.config";
import { advance, createPlayer, getOutfit } from "./Player.utils";

const [KINDERGARTEN, SCHOOL, KARATE, UNIVERSITY, WORK] = rewardStages;

const forward = { held: 1, step: 0 } as const;
const backward = { held: -1, step: 0 } as const;

describe("Путь от детского сада до свадебной арки", () => {
  it.each([30, 60, 120])("сохраняет скорость при %i кадрах в секунду", fps => {
    let player = createPlayer();

    for (let i = 0; i < fps; i++) player = advance(player, forward, 1 / fps, i / fps);

    expect(player.x).toBeCloseTo(ROUTE.start + MOVEMENT.speed);
  });

  it("останавливается у границ маршрута", () => {
    const duration = ROUTE.width / MOVEMENT.speed;
    const left = advance(createPlayer(), backward, duration, duration);
    const right = advance(left, forward, duration, duration * 2);

    expect(left.x).toBe(ROUTE.left);
    expect(left.facing).toBe(-1);
    expect(advance(left, backward, 0.1, duration + 0.1).moving).toBe(false);
    expect(right.x).toBe(WEDDING.finishX);
    expect(advance(right, forward, 0.1, duration * 2 + 0.1).moving).toBe(false);
  });

  it("подбирает мишку на границе досягаемости и сохраняет его при шаге назад", () => {
    const pickup = getPickupX(KINDERGARTEN) - MOVEMENT.pickupDistance;
    const step = 1 / MOVEMENT.speed;
    const before = { ...createPlayer(), x: pickup - 2 };

    const near = advance(before, forward, step, step);
    const found = advance(near, forward, step, 2 * step);
    const back = advance(found, backward, step, 3 * step);

    expect(near.collected).toBe(0);
    expect(found.collected).toBe(1);
    expect(found.lastReward).toBe("bear");
    expect(back.lastReward).toBeNull();
    expect(back.collected).toBe(1);
  });

  it.each([
    { from: KARATE, to: UNIVERSITY, light: getSunset },
    { from: UNIVERSITY, to: WORK, light: getDusk },
  ])("возвращает прежнее освещение на обратном пути от $to.title", ({ from, to, light }) => {
    const start = { ...createPlayer(), x: getPickupX(from) };
    const step = (getPickupX(to) - start.x) / (2 * MOVEMENT.speed);

    const halfway = advance(start, forward, step, step);
    const end = advance(halfway, forward, step, 2 * step);
    const back = advance(end, backward, step, 3 * step);
    const returned = advance(back, backward, step, 4 * step);

    expect(light(end.x)).toBeCloseTo(1);
    expect(light(back.x)).toBeCloseTo(light(halfway.x));
    expect(light(returned.x)).toBeCloseTo(0);
  });

  it("встречает невесту у арки и сохраняет сердце при возврате", () => {
    const duration = (WEDDING.finishX - ROUTE.start) / MOVEMENT.speed;
    const groom = advance(createPlayer(), forward, duration + 1, duration + 1);
    const back = advance(groom, backward, 5, duration + 6);

    expect(getStage(groom.x)).toBe(WEDDING);
    expect(groom.collected).toBe(6);
    expect(getOutfit(groom.collected)).toBe("groom");

    expect(getStage(back.x)).toBe(WORK);
    expect(back.collected).toBe(6);
    expect(back.pickupTime).toBe(groom.pickupTime);
  });

  it("меняет образ героя только при первом подборе каждой награды", () => {
    let player = createPlayer();
    let time = 0;

    expect(player.collected).toBe(0);
    expect(getOutfit(player.collected)).toBe("preschooler");
    expect(player.pickupTime).toBeNull();

    const rewards = [
      { stage: KINDERGARTEN, count: 1, outfit: "schoolboy" },
      { stage: SCHOOL, count: 2, outfit: "karateka" },
      { stage: KARATE, count: 3, outfit: "student" },
      { stage: UNIVERSITY, count: 4, outfit: "graduate" },
      { stage: WORK, count: 5, outfit: "groom" },
    ];

    for (const { stage, count, outfit } of rewards) {
      const duration = (getPickupX(stage) - player.x) / MOVEMENT.speed;
      time += duration;
      player = advance(player, forward, duration, time);

      expect(getStage(player.x)).toBe(stage);
      expect(player.collected).toBe(count);
      expect(getOutfit(player.collected)).toBe(outfit);
      expect(player.pickupTime).toBe(time);

      const back = advance(player, backward, 1, time + 1);
      const again = advance(back, forward, 1, time + 2);

      expect(back.collected).toBe(count);
      expect(again.collected).toBe(count);
      expect(again.pickupTime).toBe(time);

      time += 2;
    }
  });

  it("собирает пять наград за один большой шаг и сохраняет их при возврате в детский сад", () => {
    const duration = (getPickupX(WORK) - ROUTE.start) / MOVEMENT.speed;
    const groom = advance(createPlayer(), forward, duration, duration);
    const back = advance(groom, backward, duration, 2 * duration);

    expect(groom.collected).toBe(5);
    expect(getStage(back.x)).toBe(KINDERGARTEN);
    expect(back.collected).toBe(5);
    expect(getOutfit(back.collected)).toBe("groom");
    expect(back.pickupTime).toBe(duration);
  });
});
