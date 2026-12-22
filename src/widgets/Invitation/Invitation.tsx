import cn from "classnames";

import chevron from "assets/ui/chevron.png";
import calendar from "assets/ui/date.png";
import pin from "assets/ui/pin.png";
import spark from "assets/ui/spark.png";
import wings from "assets/ui/wings.png";
import { weddingData } from "config/wedding";
import { PixelButton } from "shared/ui";

import { WeddingDetails } from "./components/WeddingDetails";

import css from "./Invitation.module.scss";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const Invitation = ({ open, onOpenChange }: Props) => (
  <>
    <header className={cn("stack gap-0 text-center", css.header)}>
      <div className={css.emblem} aria-hidden="true">
        <img className={css.wings} src={wings} alt="" />
        {[0, 1, 2].map(n => (
          <img className={css.star} key={n} src={spark} alt="" />
        ))}
      </div>

      <p className={css.intro}>Приглашаем на свадьбу!</p>

      <h1 className={css.names}>{weddingData.names}</h1>

      <p className={css.date}>
        <img src={calendar} alt="" />
        {weddingData.date} в {weddingData.schedule.guests.time}
      </p>

      <p className={css.venue}>
        <img src={pin} alt="" />
        {weddingData.venue}
      </p>

      <PixelButton
        className={css.details}
        onClick={() => onOpenChange(true)}
        aria-haspopup="dialog"
      >
        <span>Детали</span>
        <img src={chevron} alt="" />
      </PixelButton>
    </header>

    <WeddingDetails open={open} onClose={() => onOpenChange(false)} />
  </>
);
