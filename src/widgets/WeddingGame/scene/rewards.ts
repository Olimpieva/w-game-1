import type { Reward } from "entities/stage";

import type { Images } from "./images";

import tokens from "shared/styles/tokens.module.scss";

export const drawReward = (
  ctx: CanvasRenderingContext2D,
  images: Images,
  reward: Reward,
  x: number,
  baseline: number,
  heroSize: number,
  time: number,
) => {
  const y = baseline - heroSize * (0.56 + 0.022 * Math.sin(time * 3.2));
  const size = heroSize * (reward === "bear" ? 0.3 : 0.43);
  const image = images[reward];
  const scale = size / Math.max(image.width, image.height);
  const width = image.width * scale;
  const height = image.height * scale;

  ctx.save();
  ctx.shadowColor = tokens.diplomaGlow;
  ctx.shadowBlur = 12;
  ctx.drawImage(image, x - width / 2, y - height / 2, width, height);
  ctx.restore();

  ctx.drawImage(images.spark, x - size * 0.68, y - size * 0.44, size * 0.24, size * 0.24);
  ctx.drawImage(images.spark, x + size * 0.33, y + size * 0.22, size * 0.17, size * 0.17);
};

export const drawPickupEffect = (
  ctx: CanvasRenderingContext2D,
  images: Images,
  x: number,
  baseline: number,
  heroSize: number,
  elapsed: number,
) => {
  const duration = 0.85;

  if (elapsed >= duration) return;

  const progress = elapsed / duration;
  const size = heroSize * 0.115;

  ctx.save();
  ctx.globalAlpha = 1 - progress;
  ctx.translate(x, baseline - heroSize / 2);

  for (let i = 0; i < 10; i++) {
    ctx.rotate(Math.PI / 5);
    ctx.drawImage(images.spark, heroSize * (0.2 + progress * 0.68), -size / 2, size, size);
  }

  ctx.restore();
};
