import { decline, guestForm, noPreference } from "config/wedding";
import type { Question } from "config/wedding.types";

import type { GuestAnswers } from "./GuestForm.types";

const initialValueByType = {
  text: () => "",
  single: () => "",
  multiple: (): string[] => [],
};

export const getInitialValues = (): GuestAnswers =>
  Object.fromEntries(guestForm.map(({ id, type }) => [id, initialValueByType[type]()]));

export const getSteps = (visit: string | string[]) =>
  visit === decline.label ? guestForm.filter(item => !item.attendeesOnly) : guestForm;

export const toggleOption = (selected: string[], option: string) => {
  if (selected.includes(option)) return selected.filter(item => item !== option);
  if (option === noPreference.label) return [option];

  return [...selected.filter(item => item !== noPreference.label), option];
};

export const formatAnswer = (value: string | string[]) =>
  Array.isArray(value) ? value.join(", ") : value.trim();

export const formatSummary = (steps: Question[], answers: GuestAnswers) =>
  steps
    .map(({ id, label }) => {
      const answer = formatAnswer(answers[id]);

      return answer && `${label} — ${answer}`;
    })
    .filter(Boolean)
    .join("\n");
