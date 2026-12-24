import cn from "classnames";

import emptyHeart from "assets/ui/heart-empty.svg";
import love from "assets/ui/love.png";
import type { Question } from "config/wedding.types";

import css from "./GuestProgress.module.scss";

type Props = {
  step: number;
  steps: Question[];
};

export const GuestProgress = ({ step, steps }: Props) => {
  const current = Math.min(step + 1, steps.length);
  const title = step === steps.length ? "Готово!" : `Шаг ${current} из ${steps.length}`;

  return (
    <div
      className={cn("row gap-8", css.progress)}
      role="progressbar"
      aria-label="Готовность"
      aria-valuenow={Math.round((current / steps.length) * 100)}
      aria-valuetext={title}
    >
      {steps.map(({ id }, index) => (
        <img
          key={id}
          src={index < current ? love : emptyHeart}
          className={index === step ? css.active : undefined}
          alt=""
          draggable={false}
        />
      ))}
    </div>
  );
};
