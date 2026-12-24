import background from "assets/game/kindergarten.png";
import bear from "assets/ui/bear.png";

export const kindergarten = {
  id: "kindergarten",
  title: "Детский сад",
  background,
  icon: bear,
  pickupOffset: 1542,
  reward: "bear",
  earned: "мишка получен",
  outfit: "preschooler",
} as const;
