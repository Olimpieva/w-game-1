import cn from "classnames";

import chevron from "assets/ui/chevron.png";
import { weddingData } from "config/wedding";
import type { Checkpoint } from "entities/stage";
import { PixelButton } from "shared/ui";

import { GuestForm, InvitationMessage, WeddingDetails, WeddingEmblem } from "./components";

import css from "./Invitation.module.scss";

export type InvitationDialog = "details" | "guest" | null;

type Props = {
  checkpoint: Checkpoint;
  dialog: InvitationDialog;
  onDialogChange: (dialog: InvitationDialog) => void;
};

export const Invitation = ({ checkpoint, dialog, onDialogChange }: Props) => {
  const confirm = () => onDialogChange("guest");
  const close = () => onDialogChange(null);

  return (
    <>
      <header className={cn("stack gap-0 text-center", css.header)} inert={dialog !== null}>
        <WeddingEmblem />

        <h1 className={cn("text-title", css.names)}>
          {weddingData.groom} и {weddingData.bride}
        </h1>

        <InvitationMessage checkpoint={checkpoint} onConfirm={confirm} />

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
