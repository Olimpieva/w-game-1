import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { advance, createPlayer, type Player } from "entities/player";
import { getStage } from "entities/stage";

import { useMovement } from "./useMovement";
import { loadImages, type Images } from "../scene/images";
import { renderScene } from "../scene/render";

const createFrame = () => ({ player: createPlayer(), time: 0 });

const getProgress = (
  { x, lastReward, collected }: Player,
  scene?: ReturnType<typeof renderScene>,
) =>
  ({
    stage: getStage(x),
    checkpoint: scene?.archVisible ? "wedding" : (lastReward ?? "start"),
    collected,
    hint: scene?.hint,
  }) as const;

export const useGameLoop = (paused: boolean) => {
  const { inputRef, bind } = useMovement(paused);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(createFrame());

  const [images, setImages] = useState<Images | null>(null);
  const [progress, setProgress] = useState(() => getProgress(createPlayer()));
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let disposed = false;

    loadImages()
      .then(sprites => {
        if (!disposed) setImages(sprites);
      })
      .catch(() => {
        if (!disposed) setFailed(true);
      });

    return () => {
      disposed = true;
    };
  }, [attempt]);

  useLayoutEffect(() => {
    const view = canvasRef.current;

    if (!view || !images) return undefined;

    const ctx = view.getContext("2d", { alpha: false });

    if (!ctx) {
      queueMicrotask(() => setFailed(true));

      return undefined;
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let raf = 0;
    let previous = 0;
    let lastProgress: ReturnType<typeof getProgress> | undefined;

    const draw = () => {
      if (!width || !height) return;

      const { player, time } = frameRef.current;

      const scene = renderScene(ctx, images, player, width, height, time, {
        reduced: motion.matches,
        backgroundOnly: paused,
      });

      if (!scene) return;

      const next = getProgress(player, scene);

      if (
        next.stage !== lastProgress?.stage ||
        next.checkpoint !== lastProgress.checkpoint ||
        next.collected !== lastProgress.collected ||
        next.hint?.x !== lastProgress.hint?.x ||
        next.hint?.y !== lastProgress.hint?.y
      ) {
        lastProgress = next;
        setProgress(next);
      }
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);

      width = view.clientWidth;
      height = view.clientHeight;

      const pixelWidth = Math.round(width * ratio);
      const pixelHeight = Math.round(height * ratio);

      if (view.width !== pixelWidth || view.height !== pixelHeight) {
        view.width = pixelWidth;
        view.height = pixelHeight;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      }

      draw();
    };

    const frame = (timestamp: number) => {
      raf = requestAnimationFrame(frame);

      const controls = inputRef.current;
      const state = frameRef.current;
      const idle = !controls.held && !controls.step && !state.player.moving;

      if (idle && motion.matches) {
        previous = timestamp;
        return;
      }

      if (idle && timestamp - previous < 40) return;

      const dt = previous ? Math.min((timestamp - previous) / 1000, 0.05) : 0;
      previous = timestamp;
      state.time += dt;

      state.player = advance(state.player, controls, dt, state.time);
      controls.step = Math.sign(controls.step) * Math.max(0, Math.abs(controls.step) - dt);

      draw();
    };

    const observer = new ResizeObserver(resize);

    motion.addEventListener("change", draw);
    observer.observe(view);
    resize();

    if (!paused) raf = requestAnimationFrame(frame);

    return () => {
      motion.removeEventListener("change", draw);
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [inputRef, images, paused]);

  const retry = () => {
    setFailed(false);
    setAttempt(value => value + 1);
  };

  return { canvasRef, progress, bind, paused, failed, retry };
};
