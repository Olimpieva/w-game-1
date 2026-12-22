import { PixelButton } from "shared/ui";

import { Controls } from "./components/Controls";
import type { useGameLoop } from "./hooks/useGameLoop";

import css from "./WeddingGame.module.scss";

type Props = ReturnType<typeof useGameLoop>;

export const WeddingGame = ({ canvasRef, progress, bind, failed, retry }: Props) => (
  <section className={css.game} aria-label={progress.stage.title}>
    <canvas className={css.scene} ref={canvasRef} aria-hidden="true" />
    {failed && (
      <PixelButton className={css.retry} onClick={retry}>
        Загрузить игру
      </PixelButton>
    )}
    <Controls bind={bind} progress={progress} />
  </section>
);
