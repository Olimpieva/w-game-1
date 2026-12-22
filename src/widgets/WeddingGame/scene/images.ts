import campus from "assets/game/campus.png";
import hero from "assets/game/hero.png";
import sign from "assets/game/sign.png";
import sky from "assets/game/sky.png";
import cloud from "assets/ui/cloud.png";
import diploma from "assets/ui/diploma.png";
import spark from "assets/ui/spark.png";

const load = async (url: string) => {
  const img = new Image();

  img.src = url;
  await img.decode();

  return img;
};

export const loadImages = async () => {
  const [background, character, board, sunset, cloudImage, scroll, star] = await Promise.all(
    [campus, hero, sign, sky, cloud, diploma, spark].map(load),
  );

  return { background, character, board, sunset, cloudImage, scroll, star };
};

export type Images = Awaited<ReturnType<typeof loadImages>>;
