import { useLayoutEffect, useRef, useState, type SubmitEvent } from "react";

import {
  formatAnswer,
  formatSummary,
  getSteps,
  initialValues,
  toggleDrink,
} from "../GuestForm.utils";

export const useGuestForm = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(initialValues);

  const steps = getSteps(answers.visit);
  const current = steps.at(step)?.id;
  const canContinue = current === "comment" || Boolean(current && formatAnswer(answers[current]));
  const summary = current ? "" : formatSummary(steps, answers);

  const update = (value: string) => {
    if (!current) return;

    setAnswers(previous => ({
      ...previous,
      [current]: current === "drink" ? toggleDrink(previous.drink, value) : value,
    }));
  };

  const back = () => setStep(step - 1);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (canContinue) setStep(step + 1);
  };

  useLayoutEffect(() => {
    contentRef.current?.focus({ preventScroll: true });
  }, [step]);

  return { contentRef, steps, step, current, answers, summary, canContinue, update, back, submit };
};
