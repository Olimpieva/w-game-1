import type { GuestStep } from "./GuestForm.types";

export const decline = "К сожалению, нет";
export const noPreference = "Без предпочтений";

export const steps: GuestStep[] = [
  { id: "name", label: "Имя" },
  { id: "visit", label: "Участие" },
  { id: "drink", label: "Напитки" },
  { id: "food", label: "Еда" },
  { id: "ride", label: "Трансфер" },
  { id: "plusOne", label: "Пара" },
  { id: "comment", label: "Комментарий" },
];
