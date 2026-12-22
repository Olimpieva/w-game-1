import bear from "assets/ui/bear.png";
import book from "assets/ui/book.png";
import briefcase from "assets/ui/case.png";
import diploma from "assets/ui/diploma.png";
import heart from "assets/ui/heart.png";
import medal from "assets/ui/medal.png";

const blockWidth = 1840;

export const KINDERGARTEN = {
  id: "kindergarten",
  title: "Детский сад",
  icon: bear,
  start: 0,
  pickup: 1542,
  reward: "bear",
  earned: "мишка получен",
  outfit: "preschooler",
} as const;

const schoolStart = KINDERGARTEN.start + blockWidth;

export const SCHOOL = {
  id: "school",
  title: "Школа",
  icon: book,
  start: schoolStart,
  pickup: schoolStart + 1290,
  reward: "book",
  earned: "аттестат получен",
  outfit: "schoolboy",
} as const;

const dojoStart = SCHOOL.start + blockWidth;

export const KARATE = {
  id: "karate",
  title: "Секция карате",
  icon: medal,
  start: dojoStart,
  pickup: dojoStart + 1290,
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
  pickup: campusStart + 1460,
  reward: "diploma",
  earned: "диплом получен",
  outfit: "student",
} as const;

const workStart = UNIVERSITY.start + blockWidth;

export const WORK = {
  id: "work",
  title: "Работа",
  icon: briefcase,
  start: workStart,
  pickup: workStart + 1360,
  reward: "briefcase",
  earned: "портфель получен",
  outfit: "graduate",
} as const;

const weddingStart = WORK.start + 2172;
const arch = weddingStart + 980;

export const WEDDING = {
  id: "wedding",
  title: "Свадьба",
  icon: heart,
  start: weddingStart,
  arch,
  pickup: arch - 68,
  earned: "встреча с невестой",
} as const;

export const locations = [KINDERGARTEN, SCHOOL, KARATE, UNIVERSITY, WORK] as const;
export const stages = [...locations, WEDDING] as const;
export const stagesFromEnd = [...stages].reverse();

export type GameLocation = (typeof locations)[number];
export type Checkpoint = "start" | GameLocation["reward"] | "wedding";

export const ROUTE = {
  width: weddingStart + 2172,
  height: 724,
  viewportWidth: 2172,
  left: 310,
  right: WEDDING.pickup,
  start: 642,
  pickupDistance: 43,
  speed: 245,
  tapSeconds: 0.18,
};
