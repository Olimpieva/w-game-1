import cn from "classnames";

import chevron from "assets/ui/chevron.png";
import calendar from "assets/ui/date.png";
import spark from "assets/ui/spark.png";
import wings from "assets/ui/wings.png";
import { weddingData, weddingDate } from "config/wedding";
import { PixelButton } from "shared/ui";
import type { Checkpoint } from "widgets/WeddingGame";

import { DressCodePalette } from "./components/DressCodePalette";
import { GuestForm } from "./components/GuestForm";
import { WeddingDetails } from "./components/WeddingDetails";

import css from "./Invitation.module.scss";

export type InvitationDialog = "details" | "guest" | null;

type Props = {
  checkpoint: Checkpoint;
  dialog: InvitationDialog;
  onDialogChange: (dialog: InvitationDialog) => void;
};

const { guests } = weddingData.schedule;

const messages = {
  start: (
    <p>
      Приглашаем вас
      <br />
      на нашу свадьбу!
    </p>
  ),
  bear: (
    <>
      <img className={css.calendar} src={calendar} alt="" />
      <p>{weddingDate}</p>
    </>
  ),
  book: (
    <>
      <p className={css.caption}>{weddingData.venueType}</p>
      <p>{weddingData.venue}</p>
      <p className={css.address}>{weddingData.address}</p>
    </>
  ),
  medal: (
    <p>
      {guests.title} в {guests.time}
    </p>
  ),
  diploma: (
    <div className={css.dressCode}>
      <p>Дресс-код</p>

      <DressCodePalette />
    </div>
  ),
  briefcase: (
    <p className={css.greeting}>
      Будем рады <br />
      вас видеть!
    </p>
  ),
};

export const Invitation = ({ checkpoint, dialog, onDialogChange }: Props) => {
  const confirm = () => onDialogChange("guest");
  const close = () => onDialogChange(null);

  return (
    <>
      <header className={cn("stack gap-0 text-center", css.header)}>
        <div className={css.emblem} aria-hidden="true">
          <img className={css.wings} src={wings} alt="" />
          {[0, 1, 2].map(n => (
            <img className={css.star} key={n} src={spark} alt="" />
          ))}
        </div>

        <h1 className={css.names}>{weddingData.names}</h1>

        <div aria-live="polite" aria-atomic="true">
          <div key={checkpoint} className={css.message}>
            {checkpoint === "wedding" ? (
              <PixelButton
                className={css.confirm}
                tone="green"
                onClick={confirm}
                aria-haspopup="dialog"
              >
                Подтвердить присутствие
              </PixelButton>
            ) : (
              messages[checkpoint]
            )}
          </div>
        </div>

        <PixelButton
          className={css.details}
          onClick={() => onDialogChange("details")}
          aria-haspopup="dialog"
        >
          <span>Детали свадьбы</span>
          <img src={chevron} alt="" />
        </PixelButton>
      </header>

      <WeddingDetails open={dialog === "details"} onClose={close} onConfirm={confirm} />
      <GuestForm open={dialog === "guest"} onClose={close} />
    </>
  );
};
