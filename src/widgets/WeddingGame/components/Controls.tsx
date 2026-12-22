import cn from "classnames";

import arrow from "assets/ui/arrow.png";
import { PixelButton } from "shared/ui";

import type { useGameLoop } from "../hooks/useGameLoop";
import type { useMovement } from "../hooks/useMovement";
import { stages } from "../WeddingGame.config";

import css from "./Controls.module.scss";

type Props = {
  progress: ReturnType<typeof useGameLoop>["progress"];
  bind: ReturnType<typeof useMovement>["bind"];
};

export const Controls = ({ progress, bind }: Props) => {
  const { stage, outfit } = progress;

  const getReward = (id: string) => {
    if (id === "school" && outfit !== "schoolboy") return "аттестат получен";
    if (id === "university" && outfit === "graduate") return "диплом получен";

    return null;
  };

  return (
    <footer className={css.bar}>
      <div className={css.panel}>
        <ol className={cn("row gap-0", css.progress)} aria-label="Этапы пути">
          {stages.map(({ id, title, icon }) => {
            const current = stage.id === id;
            const reward = getReward(id);

            return (
              <li
                key={id}
                aria-current={current ? "step" : undefined}
                className={cn(css.stage, current && css.current, reward && css.earned)}
              >
                <img src={icon} alt={reward ? `${title}, ${reward}` : title} draggable={false} />
              </li>
            );
          })}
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
};
