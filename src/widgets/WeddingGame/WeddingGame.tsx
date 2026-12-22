import { weddingData } from "config/wedding";

import { Controls } from "./components/Controls";
import { useGameLoop } from "./hooks/useGameLoop";
import { useMovement } from "./hooks/useMovement";

import css from "./WeddingGame.module.scss";

export const WeddingGame = ({ paused }: { paused: boolean }) => {
  const { inputRef, bind } = useMovement(paused);
  const { canvasRef, progress } = useGameLoop(inputRef, paused);
  const { guests } = weddingData.schedule;

  console.log(guests);

  const sign =
    progress.stage.id === "school"
      ? `Дресс-код. ${weddingData.dressCode}`
      : `${guests.title} в ${guests.time}`;

  console.log({ sign });

  return (
    <section className={css.game} aria-label={progress.stage.title}>
      <canvas className={css.scene} ref={canvasRef} role="img" aria-label={sign} />
      <Controls bind={bind} progress={progress} />
    </section>
  );
};
