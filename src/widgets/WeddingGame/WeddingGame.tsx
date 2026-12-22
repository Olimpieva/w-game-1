import { weddingData } from "config/wedding";

import { Controls } from "./components/Controls";
import { useGameLoop } from "./hooks/useGameLoop";
import { useMovement } from "./hooks/useMovement";

import css from "./WeddingGame.module.scss";

const { guests } = weddingData.schedule;

const descriptions = {
  kindergarten: ".",
  school: `Дресс-код. ${weddingData.dressCode}`,
  karate: `Дата свадьбы. ${weddingData.date}`,
  university: `${guests.title} в ${guests.time}`,
};

export const WeddingGame = ({ paused }: { paused: boolean }) => {
  const { inputRef, bind } = useMovement(paused);
  const { canvasRef, progress } = useGameLoop(inputRef, paused);

  return (
    <section className={css.game} aria-label={progress.stage.title}>
      <canvas
        className={css.scene}
        ref={canvasRef}
        role="img"
        aria-label={descriptions[progress.stage.id]}
      />
      <Controls bind={bind} progress={progress} />
    </section>
  );
};
