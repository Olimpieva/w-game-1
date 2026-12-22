import bear from "assets/ui/bear.png";
import book from "assets/ui/book.png";
import briefcase from "assets/ui/case.png";
import diploma from "assets/ui/diploma.png";
import heart from "assets/ui/heart.png";
import medal from "assets/ui/medal.png";

export const SCHOOL = {
  id: "school",
  title: "Школа",
  icon: book,
  sign: 900,
  certificate: 1290,
} as const;

const campusStart = 1840;

export const UNIVERSITY = {
  id: "university",
  title: "Университет",
  icon: diploma,
  start: campusStart,
  sign: campusStart + 1073,
  diploma: campusStart + 1460,
} as const;

export const ROUTE = {
  width: campusStart + 2172,
  height: 724,
  viewportWidth: 2172,
  left: 310,
  right: campusStart + 1870,
  start: 630,
  pickupDistance: 43,
  speed: 245,
  tapSeconds: 0.18,
};

export const stages = [
  { id: "kindergarten", title: "Детский сад", icon: bear },
  { id: "sport", title: "Спортивная секция", icon: medal },
  SCHOOL,
  UNIVERSITY,
  { id: "work", title: "Работа", icon: briefcase },
  { id: "wedding", title: "Свадьба", icon: heart },
];
