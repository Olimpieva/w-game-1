import { weddingData } from "config/wedding";

import type { Images } from "./images";

import tokens from "shared/styles/tokens.module.scss";

type Context = CanvasRenderingContext2D;

const getDressCodeLines = (text: string) => {
  const lines: string[] = [];

  for (const word of text.split(" ")) {
    const line = lines.at(-1);

    if (line && line.length + 1 + word.length <= 20) {
      lines[lines.length - 1] += ` ${word}`;
    } else {
      lines.push(word);
    }
  }

  return lines;
};

const dressCodeLines = getDressCodeLines(weddingData.dressCode);

const drawChalkboard = (ctx: Context) => {
  for (const x of [-60, 60]) {
    ctx.fillStyle = tokens.ink;
    ctx.fillRect(x - 7, -24, 14, 24);
    ctx.fillStyle = tokens.woodShadow;
    ctx.fillRect(x - 4, -24, 8, 21);
  }

  ctx.fillStyle = tokens.ink;
  ctx.fillRect(-90, -126, 180, 106);
  ctx.fillStyle = tokens.wood;
  ctx.fillRect(-87, -123, 174, 100);
  ctx.fillStyle = tokens.woodShadow;
  ctx.fillRect(-87, -26, 174, 3);
  ctx.fillStyle = tokens.chalkboard;
  ctx.fillRect(-81, -117, 162, 88);

  ctx.fillStyle = tokens.gold;
  ctx.font = `16px ${tokens.pixelFont}`;
  ctx.fillText("Дресс-код", 0, -93);

  ctx.fillStyle = tokens.paper;
  ctx.font = `600 14px ${tokens.bodyFont}`;

  const step = Math.min(20, 48 / dressCodeLines.length);

  dressCodeLines.forEach((line, index) => {
    const y = -60 + (index - (dressCodeLines.length - 1) / 2) * step;

    ctx.fillText(line, 0, y, 150);
  });
};

const drawPoster = (ctx: Context, images: Images, time: number) => {
  const { time: start, title } = weddingData.schedule.guests;

  ctx.shadowColor = tokens.signGlow;
  ctx.shadowBlur = 12;
  ctx.drawImage(images.sign, -90, -165, 180, 165);

  ctx.shadowBlur = 0;
  ctx.fillStyle = tokens.signInk;
  ctx.strokeStyle = ctx.fillStyle;

  ctx.font = `26px ${tokens.pixelFont}`;
  ctx.lineWidth = 1.5;
  ctx.strokeText(start, 0, -99, 140);
  ctx.fillText(start, 0, -99, 140);

  ctx.font = `18px ${tokens.pixelFont}`;
  ctx.lineWidth = 0.65;
  ctx.strokeText(title, 0, -70, 140);
  ctx.fillText(title, 0, -70, 140);

  ctx.globalAlpha = 0.8 + 0.2 * Math.sin(time * 4);
  ctx.drawImage(images.spark, -89, -164, 16, 16);
  ctx.drawImage(images.spark, -100, -146, 12, 12);
  ctx.drawImage(images.spark, 83, -56, 16, 16);
};

export const drawSign = (
  ctx: Context,
  images: Images,
  type: "school" | "university",
  x: number,
  y: number,
  size: number,
  time: number,
) => {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(size / 180, size / 180);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (type === "school") drawChalkboard(ctx);
  else drawPoster(ctx, images, time);

  ctx.restore();
};
