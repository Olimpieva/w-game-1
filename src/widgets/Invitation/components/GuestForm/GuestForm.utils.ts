import { decline, noPreference, questions } from "./GuestForm.config";

type Question = (typeof questions)[number];

export const getSteps = (visit: string) => (visit === decline ? questions.slice(0, 2) : questions);

export const toggleDrink = (selected: string[], option: string) => {
  if (selected.includes(option)) return selected.filter(item => item !== option);
  if (option === noPreference) return [noPreference];

  return [...selected.filter(item => item !== noPreference), option];
};

export const formatAnswer = (value: string | string[]) =>
  Array.isArray(value) ? value.join(", ") : value.trim();

export const formatSummary = (
  steps: readonly Question[],
  answers: Record<Question["id"], string | string[]>,
) => steps.map(({ id, label }) => `${label} — ${formatAnswer(answers[id])}`).join("\n");
