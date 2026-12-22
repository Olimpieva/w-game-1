import {
  locations,
  locationsFromEnd,
  ROUTE,
  SCHOOL,
  type GameLocation,
} from "../WeddingGame.config";
import type { Player } from "../WeddingGame.types";
import { getCamera, getOutfit, getSunset } from "../WeddingGame.utils";
import type { Images } from "./images";
import { PAVEMENT_TOP } from "./pavement";
import { signRenderers } from "./signs";

import tokens from "shared/styles/tokens.module.scss";

type Context = CanvasRenderingContext2D;

const characters = {
  preschooler: { sprite: "preschooler", row: 0, scale: 0.68 },
  schoolboy: { sprite: "schoolboy", row: 0, scale: 0.81 },
  karateka: { sprite: "karateka", row: 0, scale: 0.9 },
  student: { sprite: "hero", row: 0, scale: 1 },
  graduate: { sprite: "hero", row: 1, scale: 1 },
} as const;

const drawHero = (
  ctx: Context,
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
};

const drawTransition = (
  ctx: Context,
  day: CanvasImageSource,
  evening: CanvasImageSource,
  sunset: number,
  x: number,
  y: number,
  width: number,
  height: number,
) => {
  if (sunset < 1) ctx.drawImage(day, x, y, width, height);

  if (sunset > 0) {
    ctx.globalAlpha = sunset;
    ctx.drawImage(evening, x, y, width, height);
    ctx.globalAlpha = 1;
  }
};

const drawSky = (
  ctx: Context,
  images: Images,
  width: number,
  height: number,
  clock: number,
  camera: number,
  sunset: number,
) => {
  ctx.imageSmoothingEnabled = true;
  drawTransition(ctx, images.daylight, images.sunset, sunset, 0, 0, width, height);
  ctx.imageSmoothingEnabled = false;

  const top = height / 2;
  const w = Math.min(width * 0.32, top * 0.56);
  const drift = w * (0.09 * Math.sin(clock * 0.3) - (0.24 * camera) / ROUTE.width);

  ctx.drawImage(images.cloud, -w * 0.42 + drift, top * 0.14, w * 0.83, w * 0.31);
  ctx.drawImage(images.cloud, drift - w * 0.18, top * 0.81, w, w * 0.4);

  ctx.save();
  ctx.translate(width, 0);
  ctx.scale(-1, 1);
  ctx.drawImage(images.cloud, -w * 0.36 - drift, top * 0.1, w, w * 0.36);
  ctx.drawImage(images.cloud, -w * 0.32 - drift, top * 0.8, w * 0.83, w * 0.31);
  ctx.restore();
};

const drawReward = (
  ctx: Context,
  images: Images,
  reward: GameLocation["reward"],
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
  const scale = Math.max(sceneHeight / ROUTE.height, width / ROUTE.viewportWidth);
  const camera = getCamera(player.x, width / scale);
  const toScreen = (x: number) => Math.round((x - camera) * scale);
  const sunset = getSunset(player.x);

  const heroSize = Math.round(Math.min(sceneHeight * 0.357, width * 0.44));
  const baseline = top + sceneHeight * 0.921;
  const normalWidth = sceneHeight * 0.4;
  const signWidth = Math.min(Math.max(124, normalWidth), sceneHeight * 0.58, width * 0.47);

  drawSky(ctx, images, width, top + sceneHeight * 0.54, clock, camera, sunset);

  // Полупрозрачный правый край панорамы ложится поверх следующей улицы.
  for (const stage of locationsFromEnd) {
    const image = images[stage.id];
    const x = toScreen(stage.start);
    const sceneWidth = Math.ceil(image.width * scale);

    if (x >= width || x + sceneWidth <= 0) continue;

    ctx.drawImage(image, x, top, sceneWidth, sceneHeight);
  }

  const pavementY = top + Math.floor((PAVEMENT_TOP / ROUTE.height) * sceneHeight);

  drawTransition(
    ctx,
    images.pavement,
    images.sunsetPavement,
    sunset,
    toScreen(0),
    pavementY,
    Math.ceil(ROUTE.width * scale),
    height - pavementY,
  );

  for (const stage of locations) {
    if (!("sign" in stage)) continue;

    // На низких экранах увеличенная доска не должна закрывать название школы.
    const offset = stage === SCHOOL ? Math.max(0, signWidth - normalWidth) * 0.8 : 0;
    const x = toScreen(stage.sign) + offset;

    if (x + signWidth / 2 < 0 || x - signWidth / 2 > width) continue;

    ctx.save();
    ctx.translate(Math.round(x), Math.round(baseline - heroSize * 0.04));
    ctx.scale(signWidth / 180, signWidth / 180);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    signRenderers[stage.id](ctx, images, clock);

    ctx.restore();
  }

  for (let i = player.collected; i < locations.length; i++) {
    const { reward, pickup } = locations[i];
    const x = toScreen(pickup);

    if (x > width + heroSize) break;

    drawReward(ctx, images, reward, x, baseline, heroSize, clock);
  }

  drawHero(ctx, images, player, toScreen(player.x), baseline, heroSize);

  if (!reduced && player.pickupTime !== null && time - player.pickupTime < 0.85) {
    const progress = (time - player.pickupTime) / 0.85;
    const size = heroSize * 0.115;

    ctx.save();
    ctx.globalAlpha = 1 - progress;
    ctx.translate(toScreen(player.x), baseline - heroSize / 2);

    for (let i = 0; i < 10; i++) {
      ctx.rotate(Math.PI / 5);
      ctx.drawImage(images.spark, heroSize * (0.2 + progress * 0.68), -size / 2, size, size);
    }

    ctx.restore();
  }
};
