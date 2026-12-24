import { Button } from "@base-ui/react/button";
import cn from "classnames";
import type { ComponentProps } from "react";

import css from "./PixelButton.module.scss";

type Props = ComponentProps<"button"> & {
  tone?: "cream" | "green" | "purple";
  pressed?: boolean;
};

export const PixelButton = ({ children, tone = "cream", pressed, className, ...props }: Props) => (
  <Button
    type="button"
    className={cn("font-pixel", css.button, css[tone], pressed && css.down, className)}
    {...props}
  >
    <span className={css.face}>{children}</span>
  </Button>
);
