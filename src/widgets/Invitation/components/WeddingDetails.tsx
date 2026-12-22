import cn from "classnames";
import { Fragment } from "react";

import wings from "assets/ui/wings.png";
import { weddingData } from "config/wedding";
import { Modal, PixelButton } from "shared/ui";

import { DressCodePalette } from "./DressCodePalette";

import css from "./WeddingDetails.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export const WeddingDetails = ({ open, onClose, onConfirm }: Props) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Наша свадьба"
    icon={<img className={css.heart} src={wings} alt="" />}
  >
    <div className="stack font-plex text-center">
      <p className="text-balance">
        {weddingData.date}
        <br />
        {weddingData.venueType}
        <br />
        {weddingData.venue}
        <br />
        <span className={css.address}>{weddingData.address}</span>
      </p>

      <dl className={cn("text-left", css.schedule)}>
        {Object.values(weddingData.schedule).map(item => (
          <Fragment key={item.title}>
            <dt className="font-pixel fs-12 text-accent">{item.time}</dt>
            <dd>{item.title}</dd>
          </Fragment>
        ))}
      </dl>

      <div className="stack gap-12">
        <p className="font-pixel fs-12">Дресс-код</p>

        <DressCodePalette />
      </div>

      <PixelButton tone="green" onClick={onConfirm} aria-haspopup="dialog">
        <span className="fs-12 lh-16 px-8">Подтвердить присутствие</span>
      </PixelButton>
      <PixelButton tone="purple" onClick={onClose}>
        К игре
      </PixelButton>
    </div>
  </Modal>
);
