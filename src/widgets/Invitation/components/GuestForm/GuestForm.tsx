import cn from "classnames";
import { useId } from "react";

import { Modal } from "shared/ui";

import { WeddingEmblem } from "../WeddingEmblem";
import { GuestActions, GuestAnswer, GuestProgress, GuestQuestion } from "./components";
import { useGuestForm } from "./hooks/useGuestForm";

import css from "./GuestForm.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const GuestForm = ({ open, onClose }: Props) => {
  const formId = useId();

  const { contentRef, steps, step, current, value, summary, canContinue, update, back, submit } =
    useGuestForm();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Анкета гостя"
      icon={<WeddingEmblem />}
      actions={
        <GuestActions
          formId={formId}
          isSummary={!current}
          canContinue={canContinue}
          onBack={step > 0 ? back : undefined}
        />
      }
    >
      <div ref={contentRef} className={cn("font-pt", css.content)} tabIndex={-1}>
        <GuestProgress step={step} steps={steps} />

        {current ? (
          <form id={formId} className={css.form} aria-live="polite" onSubmit={submit}>
            <GuestQuestion key={current.id} step={current} value={value} onChange={update} />
          </form>
        ) : (
          <GuestAnswer formId={formId} text={summary} onBack={back} />
        )}
      </div>
    </Modal>
  );
};
