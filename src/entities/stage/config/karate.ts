import background from "assets/game/dojo.png";
import medal from "assets/ui/medal.png";

export const karate = {
  id: "karate",
  title: "Секция карате",
  background,
  icon: medal,
  pickupOffset: 1290,
  reward: "medal",
  earned: "медаль получена",
  outfit: "karateka",
} as const;
