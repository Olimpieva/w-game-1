import background from "assets/game/school.png";
import book from "assets/ui/book.png";

export const school = {
  id: "school",
  title: "Школа",
  background,
  icon: book,
  pickupOffset: 1290,
  reward: "book",
  earned: "аттестат получен",
  outfit: "schoolboy",
} as const;
