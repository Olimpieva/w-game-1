import cn from "classnames";
import { useState } from "react";

import { PixelButton } from "shared/ui";

import css from "./GuestAnswer.module.scss";

type Props = {
  formId: string;
  text: string;
  onBack: () => void;
};

export const GuestAnswer = ({ formId, text, onBack }: Props) => {
  const [message, setMessage] = useState("Скопируй ответ и отправь его нам в мессенджере.");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Ответ скопирован! Осталось отправить его нам в мессенджере.");
    } catch {
      setMessage("Выдели текст выше, скопируй его вручную и отправь нам в мессенджере.");
    }
  };

  return (
    <form
      id={formId}
      className="stack gap-12"
      onSubmit={event => {
        event.preventDefault();
        void copy();
      }}
    >
      <textarea
        className={cn("font-plex p-8", css.answer)}
        aria-label="Текст ответа"
        readOnly
        value={text}
        rows={text.split("\n").length + 1}
        onFocus={event => event.currentTarget.select()}
      />

      <p className="text-hint" role="status">
        {message}
      </p>

      <PixelButton tone="purple" onClick={onBack}>
        Изменить ответ
      </PixelButton>
    </form>
  );
};
