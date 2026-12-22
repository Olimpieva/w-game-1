import { KARATE, ROUTE, SCHOOL, UNIVERSITY } from "./WeddingGame.config";
import {
  advance,
  createPlayer,
  getCamera,
  getOutfit,
  getStage,
  getSunset,
} from "./WeddingGame.utils";

const forward = { held: 1, step: 0 } as const;
const backward = { held: -1, step: 0 } as const;

describe("Путь от школы через секцию карате до университета", () => {
  it.each([30, 60, 120])("сохраняет скорость при %i кадрах в секунду", fps => {
    let player = createPlayer();

    for (let i = 0; i < fps; i++) player = advance(player, forward, 1 / fps, i / fps);

    expect(player.x).toBeCloseTo(ROUTE.start + ROUTE.speed);
  });

  it("показывает героя внутри границ экрана", () => {
    const positions = [
      ROUTE.left,
      ROUTE.start,
      SCHOOL.pickup,
      KARATE.start,
      KARATE.pickup,
      UNIVERSITY.start,
      UNIVERSITY.pickup,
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

  it("сохраняет дневной свет у школы и секции и плавно меняет его по пути к университету и обратно", () => {
    const start = createPlayer();
    const halfwayX = (KARATE.pickup + UNIVERSITY.sign) / 2;
    const toHalfway = (halfwayX - start.x) / ROUTE.speed;
    const toCampus = (UNIVERSITY.sign - halfwayX) / ROUTE.speed;

    const halfway = advance(start, forward, toHalfway, toHalfway);
    const campus = advance(halfway, forward, toCampus, toHalfway + toCampus);
    const back = advance(campus, backward, toCampus, toHalfway + 2 * toCampus);

    expect(getStage(start.x)).toBe(SCHOOL);
    expect(getSunset(start.x)).toBe(0);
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

  it("меняет образ героя только при первом подборе каждой награды", () => {
    let player = createPlayer();
    let time = 0;

    expect(player.collected).toBe(0);
    expect(getOutfit(player.collected)).toBe("schoolboy");
    expect(player.pickupTime).toBeNull();

    const rewards = [
      { stage: SCHOOL, count: 1, outfit: "karateka" },
      { stage: KARATE, count: 2, outfit: "student" },
      { stage: UNIVERSITY, count: 3, outfit: "graduate" },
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

  it("собирает все три награды за один большой шаг и сохраняет их при возврате в школу", () => {
    const duration = (UNIVERSITY.pickup - ROUTE.start) / ROUTE.speed;
    const graduate = advance(createPlayer(), forward, duration, duration);
    const back = advance(graduate, backward, duration, 2 * duration);

    expect(graduate.collected).toBe(3);
    expect(getStage(back.x)).toBe(SCHOOL);
    expect(back.collected).toBe(3);
    expect(getOutfit(back.collected)).toBe("graduate");
    expect(back.pickupTime).toBe(duration);
  });
});
