import cn from "classnames";
import { Fragment } from "react";

import wings from "assets/ui/wings.png";
import { weddingData } from "config/wedding";
import { Modal, PixelButton } from "shared/ui";

import css from "./WeddingDetails.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const WeddingDetails = ({ open, onClose }: Props) => (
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
        {weddingData.venue}
        <br />
        <span className="fs-16">{weddingData.address}</span>
      </p>

      <dl className={cn("text-left", css.schedule)}>
        {Object.values(weddingData.schedule).map(item => (
          <Fragment key={item.title}>
            <dt className="font-pixel fs-12 text-accent">{item.time}</dt>
            <dd>{item.title}</dd>
          </Fragment>
        ))}
      </dl>

      <p className="text-hint">
        Управляй персонажем с помощью кнопок «Вперёд» и «Назад», чтобы добраться до конечной точки.
      </p>

      <PixelButton tone="green" onClick={onClose}>
        К игре
      </PixelButton>
    </div>
  </Modal>
);
