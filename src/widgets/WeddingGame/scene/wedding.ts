import type { Images } from "./images";

import tokens from "shared/styles/tokens.module.scss";

export const drawWedding = (
  ctx: CanvasRenderingContext2D,
  images: Images,
  x: number,
  width: number,
  baseline: number,
  size: number,
  clock: number,
  together: boolean,
) => {
  const archWidth = size * 2.12;
  const left = Math.round(x - archWidth / 2);

  if (left >= width) return false;

  const archHeight = (archWidth * images.arch.height) / images.arch.width;

  ctx.drawImage(images.arch, left, baseline - archHeight - size * 0.1, archWidth, archHeight);

  const brideWidth = (size * images.bride.width) / images.bride.height;

  ctx.fillStyle = tokens.heroShadow;
  ctx.fillRect(x - size * 0.04, baseline - size * 0.018, brideWidth, size * 0.028);
  ctx.drawImage(images.bride, x - size * 0.04, baseline - size, brideWidth, size);

  if (together) {
    const y = baseline - size * (1.29 + 0.02 * Math.sin(clock * 3));

    ctx.drawImage(images.love, x - size * 0.16, y, size * 0.21, size * 0.18);
  }

  return true;
};
