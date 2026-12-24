import background from "assets/game/campus.png";
import diploma from "assets/ui/diploma.png";

export const university = {
  id: "university",
  title: "Университет",
  background,
  icon: diploma,
  pickupOffset: 1460,
  reward: "diploma",
  earned: "диплом получен",
  outfit: "student",
} as const;
