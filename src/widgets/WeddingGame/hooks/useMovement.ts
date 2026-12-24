import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";

import { MOVEMENT, type Direction, type Input } from "entities/player";

type InputSource = number | string;

type Movement = Input & {
  source: InputSource | null;
  previousKey: string | null;
};

const getDirection = (key: string) => {
  if (key === "ArrowRight") return 1;
  if (key === "ArrowLeft") return -1;

  return 0;
};

export const useMovement = (paused: boolean) => {
  const inputRef = useRef<Movement>({ held: 0, step: 0, source: null, previousKey: null });
  const [pressed, setPressed] = useState<Direction | 0>(0);

  const reset = () => {
    inputRef.current = { held: 0, step: 0, source: null, previousKey: null };
    setPressed(0);
  };

  const begin = (direction: Direction, source: InputSource) => {
    const active = inputRef.current.source;

    if (paused || active === source) return;
    if (active !== null && (typeof active === "number" || typeof source === "number")) return;

    inputRef.current = {
      held: direction,
      step: active === null ? direction * MOVEMENT.tapSeconds : 0,
      source,
      previousKey: active,
    };

    setPressed(direction);
  };

  const release = (source: InputSource) => {
    const input = inputRef.current;

    if (input.previousKey === source) input.previousKey = null;
    if (input.source !== source) return;

    input.source = input.previousKey;
    input.held = input.previousKey ? getDirection(input.previousKey) : 0;
    input.previousKey = null;

    setPressed(input.held);
  };

  const cancelPointer = (event: PointerEvent) => {
    if (event.pointerId === inputRef.current.source) reset();
  };

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const direction = getDirection(event.key);

    if (!direction || event.metaKey || event.altKey || event.ctrlKey) return;

    event.preventDefault();

    if (!event.repeat) begin(direction, event.key);
  });

  const handleKeyUp = useEffectEvent((event: KeyboardEvent) => release(event.key));

  const handleReset = useEffectEvent(reset);

  useEffect(() => {
    if (paused) return undefined;

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleReset);
    document.addEventListener("visibilitychange", handleReset);

    return () => {
      handleReset();

      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleReset);
      document.removeEventListener("visibilitychange", handleReset);
    };
  }, [paused]);

  const bind = (direction: Direction) => ({
    pressed: pressed === direction,
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0 || !event.isPrimary) return;

      event.currentTarget.setPointerCapture(event.pointerId);
      begin(direction, event.pointerId);
    },
    onPointerUp: (event: PointerEvent) => release(event.pointerId),
    onPointerCancel: cancelPointer,
    onLostPointerCapture: cancelPointer,
    onContextMenu: (event: MouseEvent) => event.preventDefault(),
    onClick: (event: MouseEvent) => {
      if (event.detail === 0 && !paused) inputRef.current.step = direction * MOVEMENT.tapSeconds;
    },
  });

  return { bind, inputRef, reset };
};
