export const weddingData = {
  names: "Дима и Аня",
  date: "14.08.2027",
  venue: "«Pancho Villa»",
  venueType: "Мексиканский ресторан",
  address: "ул. Большая Якиманка, д. 52",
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
  schedule: {
    guests: { time: "16:00", title: "Сбор гостей" },
    ceremony: { time: "16:30", title: "Церемония" },
    party: { time: "17:00", title: "Банкет" },
    dance: { time: "20:00", title: "Танцы" },
    cake: { time: "22:00", title: "Торт" },
  },
};

const [day, month, year] = weddingData.date.split(".").map(Number);

export const weddingDate =
  new Date(year, month - 1, day).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
  }) +
  " " +
  year;
