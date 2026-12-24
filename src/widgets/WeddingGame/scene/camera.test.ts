import { getPickupX, rewardStages, ROUTE, stages, WEDDING } from "entities/stage";

import { getCamera } from "./camera";

const widths = [540, 625, 1080, ROUTE.viewportWidth];

it("показывает героя внутри границ экрана", () => {
  const positions = [
    ROUTE.left,
    ROUTE.start,
    ...stages.slice(1).map(stage => stage.start),
    ...rewardStages.map(getPickupX),
    WEDDING.finishX,
  ];

  for (const width of widths) {
    for (const x of positions) {
      const camera = getCamera(x, width);

      expect(camera).toBeGreaterThanOrEqual(0);
      expect(camera + width).toBeLessThanOrEqual(ROUTE.width);
      expect(x - camera).toBeGreaterThan(80);
      expect(x - camera).toBeLessThan(width - 80);
    }
  }
});

it("останавливает камеру по центру арки при встрече с невестой", () => {
  for (const width of widths) {
    expect(getCamera(WEDDING.finishX, width) + width / 2).toBe(WEDDING.archX);
  }
});
