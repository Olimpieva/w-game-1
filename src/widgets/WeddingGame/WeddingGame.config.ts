import bear from "assets/ui/bear.png";
import book from "assets/ui/book.png";
import briefcase from "assets/ui/case.png";
import diploma from "assets/ui/diploma.png";
import heart from "assets/ui/heart.png";
import medal from "assets/ui/medal.png";

export const CAMPUS = {
  width: 2172,
  height: 724,
  left: 370,
  right: 1870,
  start: 804,
  sign: 1073,
  diploma: 1460,
  speed: 245,
  tapSeconds: 0.18,
};

export const stages = [
  { title: "Детский сад", icon: bear },
  { title: "Спортивная секция", icon: medal },
  { title: "Школа", icon: book },
  { title: "Университет", icon: diploma },
  { title: "Работа", icon: briefcase },
  { title: "Свадьба", icon: heart },
];
