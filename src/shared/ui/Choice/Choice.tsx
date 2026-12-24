import { Checkbox } from "@base-ui/react/checkbox";
import { Radio } from "@base-ui/react/radio";
import cn from "classnames";
import type { ReactNode } from "react";

import css from "./Choice.module.scss";

type Props = {
  className?: string;
  icon?: string;
  variant?: "standard" | "pixel";
  children: ReactNode;
} & (
  | ({ type: "checkbox" } & Omit<Checkbox.Root.Props, "className" | "style" | "render">)
  | ({ type: "radio" } & Omit<Radio.Root.Props<string>, "className" | "style" | "render">)
);

export const Choice = ({ type, value, children, className, icon, variant, ...props }: Props) => {
  const inputClass = cn(css.input, variant === "pixel" ? css.pixel : css[type], className);

  return (
    <label className={cn("row text-label text-left", css.choice)}>
      {type === "radio" ? (
        <Radio.Root {...props} value={value} className={inputClass} />
      ) : (
        <Checkbox.Root {...props} value={value} className={inputClass} />
      )}
      {children}
      {icon && <img className="margin-left-auto" src={icon} alt="" />}
    </label>
  );
};
