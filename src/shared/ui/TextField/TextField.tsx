import { Field } from "@base-ui/react/field";
import cn from "classnames";
import type { ComponentProps } from "react";

import css from "./TextField.module.scss";

type InputProps = Omit<ComponentProps<"input">, "children"> & {
  multiline?: false;
  rows?: never;
  cols?: never;
  wrap?: never;
};

type TextareaProps = Omit<ComponentProps<"textarea">, "children"> & {
  multiline: true;
};

type Props = {
  label: string;
  hint?: string;
  error?: string;
} & (InputProps | TextareaProps);

export const TextField = ({
  label,
  hint,
  error,
  disabled,
  className,
  id,
  name,
  value,
  defaultValue,
  "aria-describedby": describedBy,
  ...props
}: Props) => {
  let control;

  if (props.multiline) {
    const { multiline, rows = 4, ...textarea } = props;

    control = <textarea aria-multiline={multiline} rows={rows} {...textarea} />;
  } else {
    const { multiline, ...input } = props;

    control = <input aria-multiline={multiline} {...input} />;
  }

  return (
    <Field.Root
      className={cn("text-left text-muted", css.field)}
      disabled={disabled}
      invalid={Boolean(error)}
    >
      <Field.Label className="text-label">{label}</Field.Label>

      <Field.Control
        id={id}
        name={name}
        value={value}
        defaultValue={defaultValue}
        aria-describedby={describedBy}
        render={control}
        className={cn("text-body", css.input, className)}
      />

      {hint && <Field.Description>{hint}</Field.Description>}

      {error && (
        <Field.Error match className="text-danger" role="alert">
          {error}
        </Field.Error>
      )}
    </Field.Root>
  );
};
