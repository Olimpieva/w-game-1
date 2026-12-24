import { ROUTE } from "entities/stage";

import type { Images } from "./images";

export const drawTransition = (
  ctx: CanvasRenderingContext2D,
  layers: CanvasImageSource[],
  light: number,
  x: number,
  y: number,
  width: number,
  height: number,
) => {
  const backgroundIndex = Math.floor(light);
  const nextBackgroundOpacity = light - backgroundIndex;

  ctx.drawImage(layers[backgroundIndex], x, y, width, height);

  if (nextBackgroundOpacity > 0) {
    ctx.globalAlpha = nextBackgroundOpacity;
    ctx.drawImage(layers[backgroundIndex + 1], x, y, width, height);
    ctx.globalAlpha = 1;
  }
};

const stars = [
  [0.09, 0.13],
  [0.23, 0.06],
  [0.8, 0.11],
  [0.94, 0.23],
  [0.06, 0.46],
  [0.88, 0.52],
  [0.28, 0.62],
  [0.71, 0.67],
];

export const drawSky = (
  ctx: CanvasRenderingContext2D,
  images: Images,
  width: number,
  height: number,
  clock: number,
  camera: number,
  light: number,
) => {
  const dusk = Math.min(1, Math.max(0, light - 1));

  ctx.imageSmoothingEnabled = true;
  drawTransition(ctx, images.skies, light, 0, 0, width, height);
  ctx.imageSmoothingEnabled = false;

  ctx.save();

  if (dusk > 0) {
    stars.forEach(([x, y], i) => {
      const size = i % 3 === 0 ? 9 : 5;

      ctx.globalAlpha = dusk * (0.7 + 0.3 * Math.sin(clock * 2 + i));
      ctx.drawImage(images.spark, width * x, height * y, size, size);
    });
  }

  const top = height / 2;
  const w = Math.min(width * 0.32, top * 0.56);
  const drift = w * (0.09 * Math.sin(clock * 0.3) - (0.24 * camera) / ROUTE.width);

  ctx.globalAlpha = 1 - dusk;
  ctx.drawImage(images.cloud, -w * 0.42 + drift, top * 0.14, w * 0.83, w * 0.31);
  ctx.drawImage(images.cloud, drift - w * 0.18, top * 0.81, w, w * 0.4);

  ctx.translate(width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(images.cloud, -w * 0.36 - drift, top * 0.1, w, w * 0.36);
  ctx.drawImage(images.cloud, -w * 0.32 - drift, top * 0.8, w * 0.83, w * 0.31);
  ctx.restore();
};
