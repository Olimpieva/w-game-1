import { weddingData } from "config/wedding";

import { CAMPUS } from "../WeddingGame.config";
import type { Player } from "../WeddingGame.types";
import { getCamera } from "../WeddingGame.utils";
import type { Images } from "./images";

import tokens from "shared/styles/tokens.module.scss";

type Context = CanvasRenderingContext2D;

const drawSign = (
  ctx: Context,
  images: Images,
  x: number,
  y: number,
  size: number,
  time: number,
) => {
  const { time: start, title } = weddingData.schedule.ceremony;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(size / 180, size / 180);

  ctx.shadowColor = tokens.signGlow;
  ctx.shadowBlur = 12;
  ctx.drawImage(images.board, -90, -165, 180, 165);

  ctx.shadowBlur = 0;
  ctx.fillStyle = tokens.signInk;
  ctx.strokeStyle = ctx.fillStyle;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = `26px ${tokens.pixelFont}`;
  ctx.lineWidth = 1.5;
  ctx.strokeText(start, 0, -99, 140);
  ctx.fillText(start, 0, -99, 140);

  ctx.font = `18px ${tokens.pixelFont}`;
  ctx.lineWidth = 0.65;
  ctx.strokeText(title, 0, -70, 140);
  ctx.fillText(title, 0, -70, 140);

  ctx.globalAlpha = 0.8 + 0.2 * Math.sin(time * 4);
  ctx.drawImage(images.star, -89, -164, 16, 16);
  ctx.drawImage(images.star, -100, -146, 12, 12);
  ctx.drawImage(images.star, 83, -56, 16, 16);

  ctx.restore();
};

const drawHero = (
  ctx: Context,
  image: HTMLImageElement,
  player: Player,
  x: number,
  y: number,
  height: number,
) => {
  const frame = player.moving ? Math.floor(player.stride / 35) % 4 : 0;
  const width = Math.round(height * 0.625);

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(player.facing, 1);

  ctx.fillStyle = tokens.heroShadow;
  ctx.fillRect(-width * 0.53, -height * 0.018, width * 1.06, height * 0.028);

  ctx.drawImage(
    image,
    frame * 200,
    player.graduated ? 320 : 0,
    200,
    320,
    -width / 2,
    -height,
    width,
    height,
  );

  ctx.restore();
};

const drawSky = (
  ctx: Context,
  images: Images,
  width: number,
  top: number,
  clock: number,
  camera: number,
) => {
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(images.sunset, 0, 0, width, top + 1);
  ctx.imageSmoothingEnabled = false;

  const w = Math.min(width * 0.32, top * 0.56);
  const drift = w * 0.09 * Math.sin(clock * 0.3) - camera * 0.018;

  ctx.drawImage(images.cloudImage, -w * 0.42 + drift, top * 0.14, w * 0.83, w * 0.31);
  ctx.drawImage(images.cloudImage, drift - w * 0.18, top * 0.81, w, w * 0.4);

  ctx.save();
  ctx.translate(width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(images.cloudImage, -w * 0.36 - drift, top * 0.1, w, w * 0.36);
  ctx.drawImage(images.cloudImage, -w * 0.32 - drift, top * 0.8, w * 0.83, w * 0.31);

  ctx.restore();
};

export const renderScene = (
  ctx: Context,
  images: Images,
  player: Player,
  width: number,
  height: number,
  time: number,
  reduced: boolean,
) => {
  const clock = reduced ? 0 : time;
  const sceneHeight = Math.round(Math.min(height * 0.662, width * 1.24));
  const top = height - sceneHeight;
  const scale = Math.max(sceneHeight / CAMPUS.height, width / CAMPUS.width);
  const camera = getCamera(player.x, width / scale);
  const toScreen = (x: number) => (x - camera) * scale;

  const heroSize = Math.round(Math.min(sceneHeight * 0.357, width * 0.44));
  const baseline = top + sceneHeight * 0.921;

  drawSky(ctx, images, width, top, clock, camera);
  ctx.drawImage(
    images.background,
    Math.round(toScreen(0)),
    top,
    Math.ceil(CAMPUS.width * scale),
    sceneHeight,
  );

  const signWidth = Math.min(sceneHeight * 0.4, width * 0.47);

  drawSign(ctx, images, toScreen(CAMPUS.sign), baseline - heroSize * 0.04, signWidth, clock);

  if (!player.graduated) {
    const x = toScreen(CAMPUS.diploma);
    const y = baseline - heroSize * (0.56 + 0.022 * Math.sin(clock * 3.2));
    const size = heroSize * 0.43;

    ctx.save();
    ctx.shadowColor = tokens.diplomaGlow;
    ctx.shadowBlur = 12;
    ctx.drawImage(images.scroll, x - size / 2, y - size * 0.42, size, size * 0.84);

    ctx.restore();

    ctx.drawImage(images.star, x - size * 0.68, y - size * 0.44, size * 0.24, size * 0.24);
    ctx.drawImage(images.star, x + size * 0.33, y + size * 0.22, size * 0.17, size * 0.17);
  }

  drawHero(ctx, images.character, player, toScreen(player.x), baseline, heroSize);

  if (!reduced && player.pickupTime !== null && time - player.pickupTime < 0.85) {
    const progress = (time - player.pickupTime) / 0.85;
    const size = heroSize * 0.115;

    ctx.save();
    ctx.globalAlpha = 1 - progress;
    ctx.translate(toScreen(player.x), baseline - heroSize / 2);

    for (let i = 0; i < 10; i++) {
      ctx.rotate(Math.PI / 5);
      ctx.drawImage(images.star, heroSize * (0.2 + progress * 0.68), -size / 2, size, size);
    }

    ctx.restore();
  }
};
