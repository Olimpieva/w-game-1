import cn from "classnames";
import { useId, useState } from "react";

import arrow from "assets/ui/arrow.png";
import { Choice, Modal, PixelButton, TextField } from "shared/ui";

import { WeddingEmblem } from "../WeddingEmblem";
import { GuestAnswer, GuestProgress } from "./components";
import { drinkIcons } from "./GuestForm.config";
import { formatAnswer, formatSummary, getSteps, toggleDrink } from "./GuestForm.utils";

import css from "./GuestForm.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
};

export const GuestForm = ({ open, onClose }: Props) => {
  const formId = useId();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    name: "",
    visit: "",
    drink: [] as string[],
    food: "",
    ride: "",
    plusOne: "",
  });

  const steps = getSteps(answers.visit);
  const question = steps[step];
  const multiple = question?.id === "drink";
  const canContinue = question && Boolean(formatAnswer(answers[question.id]));

  const update = (value: string) => {
    const answer = multiple ? toggleDrink(answers.drink, value) : value;

    setAnswers({ ...answers, [question.id]: answer });
  };

  const back = () => setStep(step - 1);

  const actions = question ? (
    <>
      {step > 0 && (
        <PixelButton tone="purple" onClick={back}>
          <img src={arrow} alt="" />
          Назад
        </PixelButton>
      )}
      <PixelButton tone="green" type="submit" form={formId} disabled={!canContinue}>
        Далее
        <img src={arrow} alt="" />
      </PixelButton>
    </>
  ) : (
    <PixelButton tone="green" type="submit" form={formId}>
      Скопировать ответ
    </PixelButton>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Анкета гостя"
      icon={<WeddingEmblem />}
      actions={actions}
    >
      <div className={cn("font-plex", css.content)}>
        <GuestProgress step={step} steps={steps} />

        {question ? (
          <form
            id={formId}
            className={css.form}
            aria-live="polite"
            onSubmit={event => {
              event.preventDefault();
              if (canContinue) setStep(step + 1);
            }}
          >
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
                    {multiple && (
                      <img className="margin-left-auto" src={drinkIcons[option]} alt="" />
                    )}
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
          </form>
        ) : (
          <GuestAnswer formId={formId} text={formatSummary(steps, answers)} onBack={back} />
        )}
      </div>
    </Modal>
  );
};
