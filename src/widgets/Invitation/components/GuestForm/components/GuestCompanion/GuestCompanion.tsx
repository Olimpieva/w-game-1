import { RadioGroup } from "@base-ui/react/radio-group";

import { Choice } from "shared/ui";

import { companions } from "./GuestCompanion.config";
import type { GuestFieldProps } from "../../GuestForm.types";

export const GuestCompanion = ({ value, onChange }: GuestFieldProps) => (
  <fieldset className="m-0 p-0">
    <legend id="companion-title" className="text-label p-0 mb-4">
      С кем вы придёте на свадьбу?
    </legend>

    <RadioGroup
      aria-labelledby="companion-title"
      name="plusOne"
      value={value}
      onValueChange={onChange}
    >
      {companions.map(({ label, icon }) => (
        <Choice key={label} type="radio" variant="pixel" value={label} icon={icon}>
          {label}
        </Choice>
      ))}
    </RadioGroup>
  </fieldset>
);
