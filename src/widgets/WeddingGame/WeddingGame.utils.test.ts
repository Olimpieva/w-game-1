import { KARATE, KINDERGARTEN, ROUTE, SCHOOL, UNIVERSITY, WORK } from "./WeddingGame.config";
import {
  advance,
  createPlayer,
  getCamera,
  getDusk,
  getOutfit,
  getStage,
  getSunset,
} from "./WeddingGame.utils";

const forward = { held: 1, step: 0 } as const;
const backward = { held: -1, step: 0 } as const;

describe("Путь от детского сада до работы", () => {
  it.each([30, 60, 120])("сохраняет скорость при %i кадрах в секунду", fps => {
    let player = createPlayer();

    for (let i = 0; i < fps; i++) player = advance(player, forward, 1 / fps, i / fps);

    expect(player.x).toBeCloseTo(ROUTE.start + ROUTE.speed);
  });

  it("показывает героя внутри границ экрана", () => {
    const positions = [
      ROUTE.left,
      ROUTE.start,
      KINDERGARTEN.pickup,
      SCHOOL.start,
      SCHOOL.pickup,
      KARATE.start,
      KARATE.pickup,
      UNIVERSITY.start,
      UNIVERSITY.pickup,
      WORK.start,
      WORK.pickup,
      ROUTE.right,
    ];

    for (const width of [540, 625, 1080, ROUTE.viewportWidth]) {
      for (const x of positions) {
        const camera = getCamera(x, width);

        expect(camera).toBeGreaterThanOrEqual(0);
        expect(camera + width).toBeLessThanOrEqual(ROUTE.width);
        expect(x - camera).toBeGreaterThan(80);
        expect(x - camera).toBeLessThan(width - 80);
      }
    }
  });

  it("останавливается у границ маршрута", () => {
    const duration = ROUTE.width / ROUTE.speed;
    const left = advance(createPlayer(), backward, duration, duration);
    const right = advance(left, forward, duration, duration * 2);

    expect(left.x).toBe(ROUTE.left);
    expect(left.facing).toBe(-1);
    expect(advance(left, backward, 0.1, duration + 0.1).moving).toBe(false);
    expect(right.x).toBe(ROUTE.right);
    expect(advance(right, forward, 0.1, duration * 2 + 0.1).moving).toBe(false);
  });

  it("сохраняет дневной свет до медали и плавно меняет его по пути к университету и обратно", () => {
    const start = createPlayer();
    const halfwayX = (KARATE.pickup + UNIVERSITY.sign) / 2;
    const toHalfway = (halfwayX - start.x) / ROUTE.speed;
    const toCampus = (UNIVERSITY.sign - halfwayX) / ROUTE.speed;

    const halfway = advance(start, forward, toHalfway, toHalfway);
    const campus = advance(halfway, forward, toCampus, toHalfway + toCampus);
    const back = advance(campus, backward, toCampus, toHalfway + 2 * toCampus);

    expect(getStage(start.x)).toBe(KINDERGARTEN);
    expect(getSunset(start.x)).toBe(0);
    expect(getSunset(KINDERGARTEN.pickup)).toBe(0);
    expect(getStage(SCHOOL.start)).toBe(SCHOOL);
    expect(getSunset(SCHOOL.pickup)).toBe(0);
    expect(getStage(KARATE.start)).toBe(KARATE);
    expect(getSunset(KARATE.sign)).toBe(0);
    expect(getSunset(KARATE.pickup)).toBe(0);
    expect(getSunset(halfway.x)).toBeGreaterThan(0);
    expect(getSunset(halfway.x)).toBeLessThan(1);
    expect(getStage(campus.x)).toBe(UNIVERSITY);
    expect(getSunset(campus.x)).toBeCloseTo(1);
    expect(getSunset(back.x)).toBeCloseTo(getSunset(halfway.x));
    expect(getSunset(advance(back, backward, toHalfway, 2 * (toHalfway + toCampus)).x)).toBe(0);
  });

  it("переходит от заката к сумеркам после диплома и возвращает закат на обратном пути", () => {
    const toOffice = (WORK.sign - ROUTE.start) / ROUTE.speed;
    const toMidpoint = (WORK.sign - UNIVERSITY.pickup) / (2 * ROUTE.speed);

    const office = advance(createPlayer(), forward, toOffice, toOffice);
    const back = advance(office, backward, toMidpoint, toOffice + toMidpoint);
    const campus = advance(back, backward, toMidpoint, toOffice + 2 * toMidpoint);

    expect(getDusk(UNIVERSITY.sign)).toBe(0);
    expect(getDusk(UNIVERSITY.pickup)).toBe(0);
    expect(getStage(WORK.start)).toBe(WORK);
    expect(getDusk(office.x)).toBeCloseTo(1);
    expect(getDusk(WORK.pickup)).toBe(1);
    expect(getDusk(back.x)).toBeGreaterThan(0);
    expect(getDusk(back.x)).toBeLessThan(1);
    expect(getDusk(campus.x)).toBeCloseTo(0);
    expect(getSunset(campus.x)).toBeCloseTo(1);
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
      const duration = (stage.pickup - player.x) / ROUTE.speed;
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
    const duration = (WORK.pickup - ROUTE.start) / ROUTE.speed;
    const groom = advance(createPlayer(), forward, duration, duration);
    const back = advance(groom, backward, duration, 2 * duration);

    expect(groom.collected).toBe(5);
    expect(getStage(back.x)).toBe(KINDERGARTEN);
    expect(back.collected).toBe(5);
    expect(getOutfit(back.collected)).toBe("groom");
    expect(back.pickupTime).toBe(duration);
  });
});
