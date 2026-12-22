import { CAMPUS } from "./WeddingGame.config";
import { advance, createPlayer, getCamera } from "./WeddingGame.utils";

describe("Университет", () => {
  it.each([30, 60, 120])("сохраняет скорость при %i кадрах в секунду", fps => {
    let player = createPlayer();

    for (let i = 0; i < fps; i++) player = advance(player, { held: 1, step: 0 }, 1 / fps, i / fps);

    expect(player.x).toBeCloseTo(CAMPUS.start + CAMPUS.speed);
  });

  it("показывает героя внутри границ экрана", () => {
    for (const width of [540, 625, 1080, CAMPUS.width]) {
      for (const x of [CAMPUS.left, CAMPUS.start, CAMPUS.diploma, CAMPUS.right]) {
        const camera = getCamera(x, width);

        expect(camera).toBeGreaterThanOrEqual(0);
        expect(camera + width).toBeLessThanOrEqual(CAMPUS.width);
        expect(x - camera).toBeGreaterThan(80);
        expect(x - camera).toBeLessThan(width - 80);
      }
    }
  });

  it("останавливается у границ экрана", () => {
    const start = createPlayer();
    const left = advance(start, { held: -1, step: 0 }, 10, 10);

    expect(left.x).toBe(CAMPUS.left);
    expect(left.facing).toBe(-1);
    expect(advance(left, { held: -1, step: 0 }, 0.1, 10.1).moving).toBe(false);
    expect(advance(left, { held: 1, step: 0 }, 10, 20).x).toBe(CAMPUS.right);
  });

  it("собирает диплом один раз", () => {
    const forward = { held: 1, step: 0 } as const;
    const player = advance(createPlayer(), forward, 3, 3);

    expect(player.graduated).toBe(true);

    const back = advance(player, { held: -1, step: 0 }, 2, 5);

    expect(back.graduated).toBe(true);
    expect(advance(back, forward, 2, 7).pickupTime).toBe(3);
  });
});
