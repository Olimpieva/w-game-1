import background from "assets/game/wedding.png";
import love from "assets/ui/love.png";

export const wedding = {
  id: "wedding",
  title: "Свадьба",
  background,
  icon: love,
  archOffset: 980,
  groomOffset: 68,
  earned: "встреча с невестой",
} as const;
