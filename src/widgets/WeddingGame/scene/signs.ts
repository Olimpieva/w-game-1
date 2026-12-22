import { weddingData } from "config/wedding";

import type { GameLocation } from "../WeddingGame.config";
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

const drawLegs = (ctx: Context, color: string) => {
  for (const x of [-60, 60]) {
    ctx.fillStyle = tokens.ink;
    ctx.fillRect(x - 7, -24, 14, 24);
    ctx.fillStyle = color;
    ctx.fillRect(x - 4, -24, 8, 21);
  }
};

const drawChalkboard = (ctx: Context) => {
  drawLegs(ctx, tokens.woodShadow);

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

const drawScoreboard = (ctx: Context) => {
  drawLegs(ctx, tokens.night);

  ctx.fillStyle = tokens.ink;
  ctx.fillRect(-90, -117, 180, 97);
  ctx.fillStyle = tokens.danger;
  ctx.fillRect(-86, -113, 172, 35);
  ctx.fillStyle = tokens.night;
  ctx.fillRect(-86, -75, 172, 51);

  ctx.fillStyle = tokens.paper;
  ctx.font = `12px ${tokens.pixelFont}`;
  ctx.fillText("Дата свадьбы", 0, -95);

  ctx.fillStyle = tokens.gold;
  ctx.font = `15px ${tokens.pixelFont}`;
  ctx.fillText(weddingData.date, 0, -48, 158);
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
  type: GameLocation["id"],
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
  else if (type === "karate") drawScoreboard(ctx);
  else drawPoster(ctx, images, time);

  ctx.restore();
};
