import cn from "classnames";
import { useId, type ComponentProps } from "react";

import css from "./TextField.module.scss";

type Props = Omit<ComponentProps<"input">, "children"> & {
  label: string;
  hint?: string;
  error?: string;
};

export const TextField = ({ label, hint, error, id, className, ...props }: Props) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const description = [
    props["aria-describedby"],
    hint && `${inputId}-hint`,
    error && `${inputId}-error`,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={css.field}>
      <label className={css.label} htmlFor={inputId}>
        {label}
      </label>

      <input
        {...props}
        id={inputId}
        className={cn(css.input, className)}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={description || undefined}
      />

      {hint && <span id={`${inputId}-hint`}>{hint}</span>}

      {error && (
        <span className={css.error} id={`${inputId}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
