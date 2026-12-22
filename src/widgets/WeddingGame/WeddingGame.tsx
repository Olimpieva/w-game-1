import { Controls } from "./components/Controls";
import { useGameLoop } from "./hooks/useGameLoop";
import { useMovement } from "./hooks/useMovement";

import css from "./WeddingGame.module.scss";

export const WeddingGame = ({ paused }: { paused: boolean }) => {
  const { inputRef, bind } = useMovement(paused);
  const { canvasRef, graduated } = useGameLoop(inputRef, paused);

  return (
    <section className={css.game} aria-label="Университет">
      <canvas className={css.scene} ref={canvasRef} />
      <Controls bind={bind} graduated={graduated} />
    </section>
  );
};
