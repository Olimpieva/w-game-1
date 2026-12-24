import type { Player } from "entities/player";
import {
  getDusk,
  getNight,
  getPickupX,
  getSunset,
  rewardStages,
  ROUTE,
  stagesFromEnd,
  WEDDING,
} from "entities/stage";

import { drawSky, drawTransition } from "./background";
import { getCamera } from "./camera";
import { drawHero } from "./hero";
import type { Images } from "./images";
import { PAVEMENT_TOP } from "./pavement";
import { drawPickupEffect, drawReward } from "./rewards";
import { drawWedding } from "./wedding";

export const renderScene = (
  ctx: CanvasRenderingContext2D,
  images: Images,
  player: Player,
  width: number,
  height: number,
  time: number,
  { reduced, backgroundOnly }: { reduced: boolean; backgroundOnly: boolean },
) => {
  const clock = reduced ? 0 : time;
  const sceneHeight = Math.round(Math.min(height * 0.662, width * 1.24));
  const top = height - sceneHeight;
  const scale = Math.max(sceneHeight / ROUTE.height, width / ROUTE.viewportWidth);
  const camera = getCamera(player.x, width / scale);
  const toScreen = (x: number) => Math.round((x - camera) * scale);
  const light = getSunset(player.x) + getDusk(player.x) + getNight(player.x);

  drawSky(ctx, images, width, top + sceneHeight * 0.54, clock, camera, light);

  for (const stage of stagesFromEnd) {
    const image = images.backgrounds[stage.id];

    if (!image) continue;

    const x = toScreen(stage.start);
    const sceneWidth = Math.ceil(image.width * scale);

    if (x >= width || x + sceneWidth <= 0) continue;

    ctx.drawImage(image, x, top, sceneWidth, sceneHeight);
  }

  const pavementY = top + Math.floor((PAVEMENT_TOP / ROUTE.height) * sceneHeight);

  drawTransition(
    ctx,
    images.pavements,
    light,
    toScreen(0),
    pavementY,
    Math.ceil(ROUTE.width * scale),
    height - pavementY,
  );

  if (backgroundOnly) return undefined;

  const heroSize = Math.round(Math.min(sceneHeight * 0.357, width * 0.44));
  const baseline = top + sceneHeight * 0.921;

  const archVisible = drawWedding(
    ctx,
    images,
    toScreen(WEDDING.archX),
    width,
    baseline,
    heroSize,
    clock,
    player.x === WEDDING.finishX,
  );

  for (let i = player.collected; i < rewardStages.length; i++) {
    const stage = rewardStages[i];
    const x = toScreen(getPickupX(stage));

    if (x > width + heroSize) break;

    drawReward(ctx, images, stage.reward, x, baseline, heroSize, clock);
  }

  const heroX = toScreen(player.x);
  const heroTop = drawHero(ctx, images, player, heroX, baseline, heroSize);

  if (!reduced && player.pickupTime !== null) {
    drawPickupEffect(ctx, images, heroX, baseline, heroSize, time - player.pickupTime);
  }

  return {
    archVisible,
    hint: player.stride === 0 ? { x: heroX, y: heroTop } : undefined,
    viewEnd: camera + width / scale,
  };
};
