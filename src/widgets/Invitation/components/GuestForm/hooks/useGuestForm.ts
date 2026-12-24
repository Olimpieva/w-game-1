import { useLayoutEffect, useRef, useState, type SubmitEvent } from "react";

import {
  formatAnswer,
  formatSummary,
  getInitialValues,
  getSteps,
  toggleOption,
} from "../GuestForm.utils";

export const useGuestForm = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(getInitialValues);

  const steps = getSteps(answers.visit);
  const current = steps.at(step);
  const value = current ? answers[current.id] : "";
  const canContinue = current?.optional || Boolean(formatAnswer(value));
  const summary = current ? "" : formatSummary(steps, answers);

  const update = (option: string) => {
    if (!current) return;

    setAnswers(previous => {
      const selected = previous[current.id];

      return {
        ...previous,
        [current.id]: Array.isArray(selected) ? toggleOption(selected, option) : option,
      };
    });
  };

  const back = () => setStep(step - 1);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (canContinue) setStep(step + 1);
  };

  useLayoutEffect(() => {
    contentRef.current?.focus({ preventScroll: true });
  }, [step]);

  return { contentRef, steps, step, current, value, summary, canContinue, update, back, submit };
};
