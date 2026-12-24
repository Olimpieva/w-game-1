import * as icons from "assets/ui";

import type { Question } from "./wedding.types";
import { formatWeddingDate } from "./wedding.utils";

export const weddingData = {
  groom: "Дима",
  bride: "Аня",
  brideGenitive: "Ани",

  invitation: "Приглашаем вас\nна нашу свадьбу!",
  greeting: "Будем рады\nвас видеть!",

  date: "14.08.2027",
  venueType: "Мексиканский ресторан",
  venue: "«Pancho Villa»",
  address: "ул. Большая Якиманка, д. 52",

  // Первое событие также показывается в игре
  schedule: [
    { time: "16:00", title: "Сбор гостей", icon: icons.envelope },
    { time: "16:30", title: "Церемония", icon: icons.rings },
    { time: "17:00", title: "Банкет", icon: icons.cloche },
    { time: "20:00", title: "Танцы", icon: icons.notes },
    { time: "22:00", title: "Торт", icon: icons.cake },
  ],

  dressCode: [
    { name: "Красный", color: "#e73848" },
    { name: "Фиолетовый", color: "#9249a1" },
    { name: "Оранжевый", color: "#ff9134" },
    { name: "Зелёный", color: "#797c2b" },
    { name: "Бордовый", color: "#811c38" },
    { name: "Тёмно-фиолетовый", color: "#492268" },
    { name: "Коричневый", color: "#78472e" },
    { name: "Чёрный", color: "#222222" },
  ],
};

export const weddingDate = formatWeddingDate(weddingData.date);

export const decline = { label: "К сожалению, нет", icon: icons.cross };
export const noPreference = { label: "Без предпочтений", icon: icons.love };

// Порядок вопросов совпадает с порядком в массиве.
export const guestForm: Question[] = [
  {
    id: "name",
    type: "text",
    label: "Имя",
    question: "Введите ваше Ф.И.О.",
    autoComplete: "name",
  },
  {
    id: "visit",
    type: "single",
    label: "Участие",
    question: "Вы придёте на свадьбу?",
    options: [{ label: "Конечно, да!", icon: icons.check }, decline],
  },
  {
    id: "drink",
    type: "multiple",
    attendeesOnly: true,
    label: "Напитки",
    question: "Какие напитки предпочитаете?",
    hint: "Выберите один или несколько вариантов",
    options: [
      { label: "Безалкогольные", icon: icons.juice },
      { label: "Белое вино", icon: icons.whiteWine },
      { label: "Красное вино", icon: icons.wine },
      { label: "Игристое", icon: icons.champagne },
      { label: "Виски", icon: icons.whiskey },
      { label: "Коньяк", icon: icons.cognac },
      { label: "Водка", icon: icons.vodka },
      noPreference,
    ],
  },
  {
    id: "food",
    type: "single",
    attendeesOnly: true,
    label: "Еда",
    question: "Какие блюда предпочитаете?",
    options: [
      { label: "Мясо", icon: icons.meat },
      { label: "Рыба", icon: icons.fish },
      { label: "Вегетарианские блюда", icon: icons.salad },
      noPreference,
    ],
  },
  {
    id: "ride",
    type: "single",
    attendeesOnly: true,
    label: "Трансфер",
    question: "Нужен ли трансфер?",
    options: [
      { label: "Да", icon: icons.car },
      { label: "Нет", icon: icons.walking },
    ],
  },
  {
    id: "plusOne",
    type: "single",
    attendeesOnly: true,
    label: "Пара",
    question: "С кем вы придёте на свадьбу?",
    options: [
      { label: "Без пары", icon: icons.guest },
      { label: "С парой", icon: icons.guests },
    ],
  },
  {
    id: "comment",
    type: "text",
    label: "Комментарий",
    multiline: true,
    optional: true,
    hint: "Необязательно",
    placeholder: "Пожелания или вопросы",
  },
];
