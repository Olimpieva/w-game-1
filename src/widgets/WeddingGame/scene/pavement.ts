import { ROUTE } from "../WeddingGame.config";

import tokens from "shared/styles/tokens.module.scss";

// Во всех панорамах тротуар начинается на одной высоте.
export const PAVEMENT_TOP = 611;

const PIXEL = 4;
const TILE_WIDTH = 36;

export const createPavement = (light: "day" | "sunset" | "dusk" | "night") => {
  const strip = document.createElement("canvas");

  strip.width = Math.ceil(ROUTE.width / PIXEL);
  strip.height = 28;

  const ctx = strip.getContext("2d");

  if (!ctx) throw new Error("Не удалось создать тротуар");

  const color = (part: string) => tokens[`pavement-${light}-${part}`];

  const band = (part: string, y: number, height: number) => {
    ctx.fillStyle = color(part);
    ctx.fillRect(0, y, strip.width, height);
  };

  band("tile", 0, 17);
  band("joint", 3, 1);
  band("joint", 13, 1);
  band("highlight", 17, 1);
  band("bevel", 18, 1);
  band("curb", 19, 4);
  band("shadow", 23, 1);
  band("base", 24, 4);

  // Швы всех плиток продолжаются на вертикальной грани бордюра.
  for (let x = 0; x < strip.width; x += TILE_WIDTH) {
    ctx.fillStyle = color("joint");

    for (let y = 0; y < 18; y += 2) {
      ctx.fillRect(x + y / 2, y, 1, 2);
    }

    ctx.fillStyle = color("shadow");
    ctx.fillRect(x + 9, 18, 1, 5);
  }

  return strip;
};
