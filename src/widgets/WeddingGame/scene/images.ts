import arch from "assets/game/arch.png";
import bride from "assets/game/bride.png";
import university from "assets/game/campus.png";
import daylight from "assets/game/daylight.png";
import karate from "assets/game/dojo.png";
import dusk from "assets/game/dusk.png";
import groom from "assets/game/groom.png";
import hero from "assets/game/hero.png";
import karateka from "assets/game/karateka.png";
import kindergarten from "assets/game/kindergarten.png";
import night from "assets/game/night.png";
import preschooler from "assets/game/preschooler.png";
import school from "assets/game/school.png";
import schoolboy from "assets/game/schoolboy.png";
import sunset from "assets/game/sky.png";
import wedding from "assets/game/wedding.png";
import work from "assets/game/work.png";
import bear from "assets/ui/bear.png";
import book from "assets/ui/book.png";
import briefcase from "assets/ui/case.png";
import cloud from "assets/ui/cloud.png";
import diploma from "assets/ui/diploma.png";
import love from "assets/ui/love.png";
import medal from "assets/ui/medal.png";
import spark from "assets/ui/spark.png";

import { createPavement } from "./pavement";

const sources = {
  arch,
  bride,
  university,
  daylight,
  karate,
  dusk,
  groom,
  hero,
  karateka,
  kindergarten,
  night,
  preschooler,
  school,
  schoolboy,
  sunset,
  wedding,
  work,
  bear,
  book,
  briefcase,
  cloud,
  diploma,
  love,
  medal,
  spark,
};

type Sprites = Record<keyof typeof sources, HTMLImageElement>;

export type Images = Awaited<ReturnType<typeof loadImages>>;

const load = async (url: string) => {
  const img = new Image();

  img.src = url;
  await img.decode();

  return img;
};

export const loadImages = async () => {
  const images = await Promise.all(
    Object.entries(sources).map(async ([name, url]) => [name, await load(url)] as const),
  );

  const sprites = Object.fromEntries(images) as Sprites;

  return {
    ...sprites,
    skies: [sprites.daylight, sprites.sunset, sprites.dusk, sprites.night],
    pavements: (["day", "sunset", "dusk", "night"] as const).map(createPavement),
  };
};
