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
    <div className={cn("text-left text-muted", css.field)}>
      <label className="text-label" htmlFor={inputId}>
        {label}
      </label>

      <input
        {...props}
        id={inputId}
        className={cn("text-body", css.input, className)}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={description || undefined}
      />

      {hint && <span id={`${inputId}-hint`}>{hint}</span>}

      {error && (
        <span className="text-danger" id={`${inputId}-error`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
