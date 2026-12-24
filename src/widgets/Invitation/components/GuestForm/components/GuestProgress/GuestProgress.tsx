import cn from "classnames";

import love from "assets/ui/love.png";

import css from "./GuestProgress.module.scss";

type Props = {
  step: number;
  steps: readonly { id: string; icon: string }[];
};

export const GuestProgress = ({ step, steps }: Props) => {
  const title = step === steps.length ? "Готово!" : `Шаг ${step + 1} из ${steps.length}`;

  return (
    <div
      className={cn("text-center text-accent", css.progress)}
      role="progressbar"
      aria-label="Готовность"
      aria-valuenow={Math.round((step / steps.length) * 100)}
      aria-valuetext={title}
    >
      <span className="font-pixel">{title}</span>

      <div className={cn("row gap-0", css.trail)} aria-hidden="true">
        {steps.map(({ id, icon }, index) => (
          <span key={id} className={css.stop}>
            {index < step && <img src={love} alt="" />}
            {index === step && <img className={css.active} src={icon} alt="" />}
            {index > step && <span className={css.diamond} />}
          </span>
        ))}
      </div>
    </div>
  );
};
