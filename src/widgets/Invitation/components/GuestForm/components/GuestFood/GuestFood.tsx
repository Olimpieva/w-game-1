import { RadioGroup } from "@base-ui/react";

import { Choice } from "shared/ui";

import { food } from "./GuestFood.config";
import type { GuestFieldProps } from "../../GuestForm.types";

export const GuestFood = ({ value, onChange }: GuestFieldProps) => (
  <fieldset className="m-0 p-0">
    <legend id="food-title" className="text-label p-0 mb-4">
      Какие блюда предпочитаете?
    </legend>

    <RadioGroup aria-labelledby="food-title" name="food" value={value} onValueChange={onChange}>
      {food.map(({ label, icon }) => (
        <Choice key={label} type="radio" variant="pixel" value={label} icon={icon}>
          {label}
        </Choice>
      ))}
    </RadioGroup>
  </fieldset>
);
