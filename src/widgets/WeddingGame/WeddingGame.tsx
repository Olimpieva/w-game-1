import { PixelButton } from "shared/ui";

import { Controls, MovementHint } from "./components";
import type { useGameLoop } from "./hooks/useGameLoop";

import css from "./WeddingGame.module.scss";

type Props = ReturnType<typeof useGameLoop>;

export const WeddingGame = ({ canvasRef, progress, bind, paused, failed, retry }: Props) => (
  <section className={css.game} aria-label={progress.stage.title}>
    <canvas className={css.scene} ref={canvasRef} aria-hidden="true" />
    {!paused && progress.hint && <MovementHint {...progress.hint} />}

    {!paused && failed && (
      <PixelButton className={css.retry} onClick={retry}>
        Загрузить игру
      </PixelButton>
    )}
    <Controls bind={bind} progress={progress} paused={paused} />
  </section>
);
