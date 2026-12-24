import arch from "assets/game/arch.png";
import bride from "assets/game/bride.png";
import daylight from "assets/game/daylight.png";
import dusk from "assets/game/dusk.png";
import groom from "assets/game/groom.png";
import hero from "assets/game/hero.png";
import karateka from "assets/game/karateka.png";
import night from "assets/game/night.png";
import preschooler from "assets/game/preschooler.png";
import schoolboy from "assets/game/schoolboy.png";
import sunset from "assets/game/sky.png";
import cloud from "assets/ui/cloud.png";
import love from "assets/ui/love.png";
import spark from "assets/ui/spark.png";
import { rewardStages, stages, type Reward, type Stage } from "entities/stage";

import { createPavement } from "./pavement";

const sources = {
  arch,
  bride,
  daylight,
  dusk,
  groom,
  hero,
  karateka,
  night,
  preschooler,
  schoolboy,
  sunset,
  cloud,
  love,
  spark,
};

const entries = [
  ...Object.entries(sources),
  ...stages.map(stage => [stage.id, stage.background]),
  ...rewardStages.map(stage => [stage.reward, stage.icon]),
];

type SpriteName = keyof typeof sources | Stage["id"] | Reward;
type Sprites = Record<SpriteName, HTMLImageElement>;

export type Images = Awaited<ReturnType<typeof loadImages>>;

const load = async (url: string) => {
  const img = new Image();

  img.src = url;
  await img.decode();

  return img;
};

export const loadImages = async () => {
  const images = await Promise.all(
    entries.map(async ([name, url]) => [name, await load(url)] as const),
  );

  const sprites = Object.fromEntries(images) as Sprites;

  return {
    ...sprites,
    skies: [sprites.daylight, sprites.sunset, sprites.dusk, sprites.night],
    pavements: (["day", "sunset", "dusk", "night"] as const).map(createPavement),
  };
};
