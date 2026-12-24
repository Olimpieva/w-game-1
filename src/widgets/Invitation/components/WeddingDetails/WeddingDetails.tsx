import cn from "classnames";

import cake from "assets/ui/cake.png";
import cloche from "assets/ui/cloche.png";
import calendar from "assets/ui/date.png";
import envelope from "assets/ui/envelope.png";
import notes from "assets/ui/notes.png";
import pin from "assets/ui/pin.png";
import rings from "assets/ui/rings.png";
import { weddingData, weddingDate } from "config/wedding";
import { Modal, PixelButton } from "shared/ui";

import { DressCodePalette } from "../DressCodePalette";
import { WeddingEmblem } from "../WeddingEmblem";

import css from "./WeddingDetails.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const icons = { guests: envelope, ceremony: rings, party: cloche, dance: notes, cake };
const events = Object.keys(weddingData.schedule) as (keyof typeof weddingData.schedule)[];

export const WeddingDetails = ({ open, onClose, onConfirm }: Props) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Детали свадьбы"
    icon={<WeddingEmblem />}
    actions={
      <PixelButton tone="green" onClick={onConfirm} aria-haspopup="dialog">
        Подтвердить присутствие
      </PixelButton>
    }
  >
    <div className={cn("font-plex", css.details)}>
      <div className={cn("row fw-600", css.date)}>
        <img src={calendar} alt="" />
        {weddingDate}
      </div>

      <div className={cn("row", css.place)}>
        <img src={pin} alt="" />

        <div className="stack gap-4">
          <p className="fw-600">
            {weddingData.venueType}
            <br />
            {weddingData.venue}
          </p>
          <p className={css.address}>{weddingData.address}</p>
        </div>
      </div>

      <dl className={css.schedule}>
        {events.map(id => {
          const { time, title } = weddingData.schedule[id];

          return (
            <div className="row" key={id}>
              <dt className="row font-pixel text-accent">
                <img src={icons[id]} alt="" />
                <time dateTime={time}>{time}</time>
              </dt>
              <dd>{title}</dd>
            </div>
          );
        })}
      </dl>

      <div className={cn("text-center", css.dressCode)}>
        <p className="font-pixel">Дресс-код</p>
        <DressCodePalette />
      </div>
    </div>
  </Modal>
);
