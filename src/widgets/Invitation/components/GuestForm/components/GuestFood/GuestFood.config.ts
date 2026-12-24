import fish from "assets/ui/fish.svg";
import love from "assets/ui/love.png";
import meat from "assets/ui/meat.svg";
import salad from "assets/ui/salad.svg";

import { noPreference } from "../../GuestForm.config";

export const food = [
  { label: "Мясо", icon: meat },
  { label: "Рыба", icon: fish },
  { label: "Вегетарианские блюда", icon: salad },
  { label: noPreference, icon: love },
];
