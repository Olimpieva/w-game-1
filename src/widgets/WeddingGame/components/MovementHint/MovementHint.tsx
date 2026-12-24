import type { CSSProperties } from "react";

import arrow from "assets/ui/arrow.png";
import { weddingData } from "config/wedding";

import css from "./MovementHint.module.scss";

type Props = {
  x: number;
  y: number;
};

export const MovementHint = ({ x, y }: Props) => (
  <p className={css.hint} style={{ "--hero-x": `${x}px`, top: y } as CSSProperties}>
    Удерживайте{" "}
    <kbd className={css.forward}>
      Вперёд
      <img src={arrow} alt="" />
    </kbd>
    ,
    <br />
    чтобы {weddingData.groom} дошёл до {weddingData.brideGenitive}.
  </p>
);
