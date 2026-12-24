import book from "assets/ui/book.png";
import car from "assets/ui/car.png";
import champagne from "assets/ui/champagne.png";
import cloche from "assets/ui/cloche.png";
import envelope from "assets/ui/envelope.png";
import hearts from "assets/ui/hearts.png";
import juice from "assets/ui/juice.png";
import love from "assets/ui/love.png";
import toast from "assets/ui/toast.png";
import whiskey from "assets/ui/whiskey.png";
import wine from "assets/ui/wine.png";

export const decline = "Не смогу прийти";
export const noPreference = "Без предпочтений";

export const drinkIcons: Record<string, string> = {
  Безалкогольные: juice,
  Вино: wine,
  Игристое: champagne,
  "Крепкие напитки": whiskey,
  [noPreference]: love,
};

export const questions = [
  { id: "name", label: "Имя", title: "Как тебя зовут?", options: null, icon: book },
  {
    id: "visit",
    label: "Участие",
    title: "Придёшь на свадьбу?",
    options: ["Приду", decline],
    icon: envelope,
  },
  {
    id: "drink",
    label: "Напитки",
    title: "Какие напитки предпочитаешь?",
    options: Object.keys(drinkIcons),
    icon: toast,
  },
  {
    id: "food",
    label: "Еда",
    title: "Что предпочитаешь из еды?",
    options: ["Мясо", "Рыбу", "Вегетарианские блюда", noPreference],
    icon: cloche,
  },
  { id: "ride", label: "Трансфер", title: "Нужен ли трансфер?", options: ["Да", "Нет"], icon: car },
  {
    id: "plusOne",
    label: "Пара",
    title: "С кем придёшь?",
    options: ["Без пары", "С парой"],
    icon: hearts,
  },
] as const;
