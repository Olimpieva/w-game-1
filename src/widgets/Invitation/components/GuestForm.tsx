import cn from "classnames";
import { useState } from "react";

import { Choice, Modal, PixelButton, TextField } from "shared/ui";

import css from "./GuestForm.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
};

const decline = "Не смогу прийти";
const noPreference = "Без предпочтений";

const questions = [
  { id: "name", label: "Имя", title: "Как тебя зовут?", options: null },
  { id: "visit", label: "Участие", title: "Придёшь на свадьбу?", options: ["Приду", decline] },
  {
    id: "drink",
    label: "Напитки",
    title: "Какие напитки предпочитаешь?",
    options: ["Безалкогольные", "Вино", "Игристое", "Крепкие напитки", noPreference],
  },
  {
    id: "food",
    label: "Еда",
    title: "Что предпочитаешь из еды?",
    options: ["Мясо", "Рыбу", "Вегетарианские блюда", noPreference],
  },
  { id: "ride", label: "Трансфер", title: "Нужен ли трансфер?", options: ["Да", "Нет"] },
  { id: "plusOne", label: "Пара", title: "С кем придёшь?", options: ["Без пары", "С парой"] },
] as const;

const toggleDrink = (selected: string[], option: string) => {
  if (selected.includes(option)) return selected.filter(item => item !== option);
  if (option === noPreference) return [noPreference];

  return [...selected.filter(item => item !== noPreference), option];
};

const formatAnswer = (value: string | string[]) =>
  Array.isArray(value) ? value.join(", ") : value.trim();

const GuestAnswer = ({ text, onBack }: { text: string; onBack: () => void }) => {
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
    <div className="stack gap-12">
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

      <PixelButton tone="green" onClick={copy}>
        Скопировать ответ
      </PixelButton>
      <PixelButton tone="purple" onClick={onBack}>
        Изменить ответ
      </PixelButton>
    </div>
  );
};

export const GuestForm = ({ open, onClose }: Props) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    name: "",
    visit: "",
    drink: [] as string[],
    food: "",
    ride: "",
    plusOne: "",
  });

  const steps = answers.visit === decline ? questions.slice(0, 2) : questions;
  const question = steps[step];
  const multiple = question?.id === "drink";
  const canContinue = question && Boolean(formatAnswer(answers[question.id]));

  const filled = question ? step : questions.length;
  const progress = Math.round((filled / questions.length) * 100);

  const update = (value: string) => {
    const answer = multiple ? toggleDrink(answers.drink, value) : value;

    setAnswers({ ...answers, [question.id]: answer });
  };

  const back = () => setStep(step - 1);

  return (
    <Modal open={open} onClose={onClose} title="Анкета гостя">
      <div className="stack gap-12 font-plex">
        <div
          className={cn("row gap-8 p-8", css.progress)}
          role="progressbar"
          aria-label="Готовность"
          aria-valuenow={progress}
        >
          <span className={css.hero} />
          <div className={cn("stack gap-8", css.inventory)}>
            <span className="font-pixel fs-12">Готовность {progress}%</span>
            <div className="row gap-4">
              {questions.map(({ id }, index) => (
                <span key={id} className={cn(css.slot, index < filled && css.filled)} />
              ))}
            </div>
          </div>
        </div>

        {question ? (
          <form
            className={cn("stack gap-12", css.form)}
            onSubmit={event => {
              event.preventDefault();
              if (canContinue) setStep(step + 1);
            }}
          >
            <div aria-live="polite">
              {question.options ? (
                <fieldset key={question.id} className={cn("m-0 p-0", css.choices)}>
                  <legend className="text-label p-0 mb-4">
                    {question.title}
                    {multiple && <span className="text-hint fw-400">Можно выбрать несколько</span>}
                  </legend>

                  {question.options.map(option => (
                    <Choice
                      type={multiple ? "checkbox" : "radio"}
                      key={option}
                      name={question.id}
                      value={option}
                      checked={
                        multiple ? answers.drink.includes(option) : answers[question.id] === option
                      }
                      onChange={() => update(option)}
                    >
                      {option}
                    </Choice>
                  ))}
                </fieldset>
              ) : (
                <TextField
                  label={question.title}
                  autoComplete="name"
                  value={answers.name}
                  onChange={event => update(event.target.value)}
                />
              )}
            </div>

            <div className={cn("row", css.navigation)}>
              {step > 0 && (
                <PixelButton tone="purple" onClick={back}>
                  Назад
                </PixelButton>
              )}
              <PixelButton tone="green" type="submit" disabled={!canContinue}>
                Далее
              </PixelButton>
            </div>
          </form>
        ) : (
          <GuestAnswer
            text={steps
              .map(({ id, label }) => `${label} — ${formatAnswer(answers[id])}`)
              .join("\n")}
            onBack={back}
          />
        )}
      </div>
    </Modal>
  );
};
