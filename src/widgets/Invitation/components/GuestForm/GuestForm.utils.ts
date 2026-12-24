import { decline, noPreference, steps } from "./GuestForm.config";
import type { GuestAnswers, GuestStep } from "./GuestForm.types";

export const initialValues: GuestAnswers = {
  name: "",
  visit: "",
  drink: [],
  food: "",
  ride: "",
  plusOne: "",
  comment: "",
};

const declinedSteps = steps.filter(({ id }) => id === "name" || id === "visit" || id === "comment");

export const getSteps = (visit: string) => (visit === decline ? declinedSteps : steps);

export const toggleDrink = (selected: string[], option: string) => {
  if (selected.includes(option)) return selected.filter(item => item !== option);
  if (option === noPreference) return [noPreference];

  return [...selected.filter(item => item !== noPreference), option];
};

export const formatAnswer = (value: string | string[]) =>
  Array.isArray(value) ? value.join(", ") : value.trim();

export const formatSummary = (steps: GuestStep[], answers: GuestAnswers) =>
  steps
    .map(({ id, label }) => {
      const answer = formatAnswer(answers[id]);

      return answer && `${label} — ${answer}`;
    })
    .filter(Boolean)
    .join("\n");
