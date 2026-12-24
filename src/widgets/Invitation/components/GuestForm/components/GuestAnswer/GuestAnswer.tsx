import { useState } from "react";

import { PixelButton } from "shared/ui";

import css from "./GuestAnswer.module.scss";

type Props = {
  formId: string;
  text: string;
  onBack: () => void;
};

export const GuestAnswer = ({ formId, text, onBack }: Props) => {
  const [message, setMessage] = useState("Скопируйте ответ и отправьте его нам в мессенджере.");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Ответ скопирован! Отправьте его нам в мессенджере.");
    } catch {
      setMessage("Скопируйте текст вручную и отправьте его нам.");
    }
  };

  return (
    <form
      id={formId}
      className={css.form}
      onSubmit={event => {
        event.preventDefault();
        void copy();
      }}
    >
      <div className={css.answer} data-text={text}>
        <textarea
          aria-label="Текст ответа"
          data-base-ui-swipe-ignore=""
          readOnly
          value={text}
          onFocus={event => event.currentTarget.select()}
        />
      </div>

      <p className="text-hint" role="status">
        {message}
      </p>

      <PixelButton tone="purple" onClick={onBack}>
        Изменить ответ
      </PixelButton>
    </form>
  );
};
