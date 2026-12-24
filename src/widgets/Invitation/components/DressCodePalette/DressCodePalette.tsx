import cn from "classnames";

import { weddingData } from "config/wedding";

import css from "./DressCodePalette.module.scss";

export const DressCodePalette = () => (
  <ul className={cn("m-0 p-0", css.palette)} aria-label="Цвета дресс-кода">
    {weddingData.dressCode.map(({ name, color }) => (
      <li key={name} title={name} aria-label={name} style={{ backgroundColor: color }} />
    ))}
  </ul>
);
