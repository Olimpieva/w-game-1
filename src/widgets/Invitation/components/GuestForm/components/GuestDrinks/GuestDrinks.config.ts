import champagne from "assets/ui/champagne.png";
import cognac from "assets/ui/cognac.svg";
import juice from "assets/ui/juice.png";
import love from "assets/ui/love.png";
import vodka from "assets/ui/vodka.svg";
import whiskey from "assets/ui/whiskey.png";
import whiteWine from "assets/ui/white-wine.svg";
import wine from "assets/ui/wine.png";

import { noPreference } from "../../GuestForm.config";

export const drinks = [
  { label: "Безалкогольные", icon: juice },
  { label: "Белое вино", icon: whiteWine },
  { label: "Красное вино", icon: wine },
  { label: "Игристое", icon: champagne },
  { label: "Виски", icon: whiskey },
  { label: "Коньяк", icon: cognac },
  { label: "Водка", icon: vodka },
  { label: noPreference, icon: love },
];
