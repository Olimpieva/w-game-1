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
  start: 0,
  sign: 900,
  pickup: 1290,
  reward: "book",
  earned: "аттестат получен",
  outfit: "schoolboy",
} as const;

const blockWidth = 1840;

export const KARATE = {
  id: "karate",
  title: "Секция карате",
  icon: medal,
  start: blockWidth,
  sign: blockWidth + 900,
  pickup: blockWidth + 1290,
  reward: "medal",
  earned: "медаль получена",
  outfit: "karateka",
} as const;

const campusStart = KARATE.start + blockWidth;

export const UNIVERSITY = {
  id: "university",
  title: "Университет",
  icon: diploma,
  start: campusStart,
  sign: campusStart + 1073,
  pickup: campusStart + 1460,
  reward: "diploma",
  earned: "диплом получен",
  outfit: "student",
} as const;

export const locations = [SCHOOL, KARATE, UNIVERSITY] as const;
export const locationsFromEnd = [...locations].reverse();

export type GameLocation = (typeof locations)[number];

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
  ...locations,
  { id: "work", title: "Работа", icon: briefcase },
  { id: "wedding", title: "Свадьба", icon: heart },
] as const;
