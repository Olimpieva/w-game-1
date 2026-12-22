import cn from "classnames";
import type { ComponentProps, ReactNode } from "react";

import css from "./Choice.module.scss";

type Props = ComponentProps<"input"> & {
  type: "radio" | "checkbox";
  children: ReactNode;
};

export const Choice = ({ children, className, ...props }: Props) => (
  <label className={cn("row text-label text-left", css.choice)}>
    <input {...props} className={cn(css.input, className)} />
    {children}
  </label>
);
