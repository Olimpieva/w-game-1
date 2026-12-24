import cn from "classnames";
import { useId } from "react";

import { Modal, TextField } from "shared/ui";

import { WeddingEmblem } from "../WeddingEmblem";
import {
  GuestActions,
  GuestAnswer,
  GuestAttendance,
  GuestCompanion,
  GuestDrinks,
  GuestFood,
  GuestProgress,
  GuestTransfer,
} from "./components";
import { useGuestForm } from "./hooks/useGuestForm";

import css from "./GuestForm.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const GuestForm = ({ open, onClose }: Props) => {
  const formId = useId();

  const { contentRef, steps, step, current, answers, summary, canContinue, update, back, submit } =
    useGuestForm();

  const questions = {
    name: (
      <TextField
        label="Введите ваше Ф.И.О."
        autoComplete="name"
        data-base-ui-swipe-ignore=""
        value={answers.name}
        onChange={event => update(event.target.value)}
      />
    ),
    visit: <GuestAttendance value={answers.visit} onChange={update} />,
    drink: <GuestDrinks value={answers.drink} onToggle={update} />,
    food: <GuestFood value={answers.food} onChange={update} />,
    ride: <GuestTransfer value={answers.ride} onChange={update} />,
    plusOne: <GuestCompanion value={answers.plusOne} onChange={update} />,
    comment: (
      <TextField
        label="Комментарий"
        hint="Необязательно"
        placeholder="Пожелания или вопросы"
        multiline
        autoComplete="off"
        data-base-ui-swipe-ignore=""
        value={answers.comment}
        onChange={event => update(event.target.value)}
      />
    ),
  };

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
            {questions[current]}
          </form>
        ) : (
          <GuestAnswer formId={formId} text={summary} onBack={back} />
        )}
      </div>
    </Modal>
  );
};
