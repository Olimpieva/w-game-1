import { WEDDING } from "entities/stage";

export const getCamera = (position: number, width: number) => {
  const lead = Math.min(148, width * 0.23);

  // В конце пути камера останавливается по центру арки.
  return Math.max(0, Math.min(position + lead, WEDDING.archX) - width / 2);
};
