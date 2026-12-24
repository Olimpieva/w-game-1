import { getOutfit, type Player } from "entities/player";

import type { Images } from "./images";

import tokens from "shared/styles/tokens.module.scss";

const characters = {
  preschooler: { sprite: "preschooler", row: 0, scale: 0.68 },
  schoolboy: { sprite: "schoolboy", row: 0, scale: 0.81 },
  karateka: { sprite: "karateka", row: 0, scale: 0.9 },
  student: { sprite: "hero", row: 0, scale: 1 },
  graduate: { sprite: "hero", row: 1, scale: 1 },
  groom: { sprite: "groom", row: 0, scale: 1 },
} as const;

export const drawHero = (
  ctx: CanvasRenderingContext2D,
  images: Images,
  player: Player,
  x: number,
  y: number,
  size: number,
) => {
  const { sprite, row, scale } = characters[getOutfit(player.collected)];
  const height = Math.round(size * scale);
  const width = Math.round(height * 0.625);
  const frame = player.moving ? Math.floor(player.stride / 35) % 4 : 1;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(player.facing, 1);

  ctx.fillStyle = tokens.heroShadow;
  ctx.fillRect(-width * 0.53, -height * 0.018, width * 1.06, height * 0.028);

  ctx.drawImage(
    images[sprite],
    frame * 200,
    row * 320,
    200,
    320,
    -width / 2,
    -height,
    width,
    height,
  );

  ctx.restore();

  return Math.round(y) - height;
};
