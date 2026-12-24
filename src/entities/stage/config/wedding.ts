import background from "assets/game/wedding.png";
import heart from "assets/ui/heart.png";

export const wedding = {
  id: "wedding",
  title: "Свадьба",
  background,
  icon: heart,
  archOffset: 980,
  groomOffset: 68,
  earned: "встреча с невестой",
} as const;
