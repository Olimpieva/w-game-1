import { RadioGroup } from "@base-ui/react/radio-group";

import { Choice } from "shared/ui";

import { transfer } from "./GuestTransfer.config";
import type { GuestFieldProps } from "../../GuestForm.types";

export const GuestTransfer = ({ value, onChange }: GuestFieldProps) => (
  <fieldset className="m-0 p-0">
    <legend id="transfer-title" className="text-label p-0 mb-4">
      Нужен ли трансфер?
    </legend>

    <RadioGroup aria-labelledby="transfer-title" name="ride" value={value} onValueChange={onChange}>
      {transfer.map(({ label, icon }) => (
        <Choice key={label} type="radio" variant="pixel" value={label} icon={icon}>
          {label}
        </Choice>
      ))}
    </RadioGroup>
  </fieldset>
);
