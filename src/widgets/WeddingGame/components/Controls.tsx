import cn from "classnames";

import arrow from "assets/ui/arrow.png";
import { PixelButton } from "shared/ui";

import type { useMovement } from "../hooks/useMovement";
import { stages } from "../WeddingGame.config";

import css from "./Controls.module.scss";

const UNIVERSITY_INDEX = 3;

type Props = {
  graduated: boolean;
  bind: ReturnType<typeof useMovement>["bind"];
};

export const Controls = ({ graduated, bind }: Props) => (
  <footer className={css.bar}>
    <div className={css.panel}>
      <ol className={css.progress} aria-label="Этапы пути">
        {stages.map(({ title, icon }, i) => (
          <li
            key={title}
            aria-current={i === UNIVERSITY_INDEX ? "step" : undefined}
            className={cn(
              css.stage,
              i === UNIVERSITY_INDEX && css.current,
              graduated && i === UNIVERSITY_INDEX && css.earned,
            )}
          >
            <img
              src={icon}
              alt={graduated && i === UNIVERSITY_INDEX ? `${title}, диплом получен` : title}
              draggable={false}
            />
          </li>
        ))}
      </ol>

      <div className={css.arrows}>
        <PixelButton tone="purple" {...bind(-1)}>
          <img src={arrow} alt="" />
          <span className={css.label}>Назад</span>
        </PixelButton>

        <PixelButton tone="green" {...bind(1)}>
          <span className={css.label}>Вперёд</span>
          <img src={arrow} alt="" />
        </PixelButton>
      </div>
    </div>
  </footer>
);
