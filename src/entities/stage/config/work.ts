import background from "assets/game/work.png";
import briefcase from "assets/ui/case.png";

export const work = {
  id: "work",
  title: "Работа",
  background,
  icon: briefcase,
  pickupOffset: 1360,
  reward: "briefcase",
  earned: "портфель получен",
  outfit: "graduate",
} as const;
