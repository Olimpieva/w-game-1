import spark from "assets/ui/spark.png";
import wings from "assets/ui/wings.png";

import css from "./WeddingEmblem.module.scss";

export const WeddingEmblem = () => (
  <div className={css.emblem} aria-hidden="true">
    <img className={css.wings} src={wings} alt="" />

    {[0, 1, 2].map(n => (
      <img className={css.star} key={n} src={spark} alt="" />
    ))}
  </div>
);
