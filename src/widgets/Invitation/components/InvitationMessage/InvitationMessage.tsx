import chevron from "assets/ui/chevron.png";
import calendar from "assets/ui/date.png";
import { weddingData, weddingDate } from "config/wedding";
import type { Checkpoint } from "entities/stage";
import { PixelButton } from "shared/ui";

import { DressCodePalette } from "../DressCodePalette";

import css from "./InvitationMessage.module.scss";

type Props = {
  checkpoint: Checkpoint;
  onConfirm: () => void;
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
      <p className={css.caption}>{weddingData.address}</p>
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

export const InvitationMessage = ({ checkpoint, onConfirm }: Props) => (
  <div aria-live="polite" aria-atomic="true">
    <div key={checkpoint} className={css.message}>
      {checkpoint === "wedding" ? (
        <PixelButton
          className={css.confirm}
          tone="green"
          onClick={onConfirm}
          aria-haspopup="dialog"
        >
          Подтвердить присутствие
          <img src={chevron} alt="" />
        </PixelButton>
      ) : (
        messages[checkpoint]
      )}
    </div>
  </div>
);
