import university from "assets/game/campus.png";
import daylight from "assets/game/daylight.png";
import karate from "assets/game/dojo.png";
import hero from "assets/game/hero.png";
import karateka from "assets/game/karateka.png";
import kindergarten from "assets/game/kindergarten.png";
import preschooler from "assets/game/preschooler.png";
import school from "assets/game/school.png";
import schoolboy from "assets/game/schoolboy.png";
import sign from "assets/game/sign.png";
import sunset from "assets/game/sky.png";
import bear from "assets/ui/bear.png";
import book from "assets/ui/book.png";
import cloud from "assets/ui/cloud.png";
import diploma from "assets/ui/diploma.png";
import medal from "assets/ui/medal.png";
import spark from "assets/ui/spark.png";

import { createPavement } from "./pavement";

const sources = {
  university,
  daylight,
  karate,
  hero,
  karateka,
  kindergarten,
  preschooler,
  school,
  schoolboy,
  sign,
  sunset,
  bear,
  book,
  cloud,
  diploma,
  medal,
  spark,
};

type Sprites = Record<keyof typeof sources, HTMLImageElement>;

export type Images = Sprites & {
  pavement: HTMLCanvasElement;
  sunsetPavement: HTMLCanvasElement;
};

const load = async (url: string) => {
  const img = new Image();

  img.src = url;
  await img.decode();

  return img;
};

export const loadImages = async (): Promise<Images> => {
  const images = await Promise.all(
    Object.entries(sources).map(async ([name, url]) => [name, await load(url)] as const),
  );

  return {
    ...(Object.fromEntries(images) as Sprites),
    pavement: createPavement("day"),
    sunsetPavement: createPavement("sunset"),
  };
};
