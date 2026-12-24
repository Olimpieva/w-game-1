import { RadioGroup } from "@base-ui/react/radio-group";

import { Choice } from "shared/ui";

import { attendance } from "./GuestAttendance.config";
import type { GuestFieldProps } from "../../GuestForm.types";

export const GuestAttendance = ({ value, onChange }: GuestFieldProps) => (
  <fieldset className="m-0 p-0">
    <legend id="attendance-title" className="text-label p-0 mb-4">
      Вы придёте на свадьбу?
    </legend>

    <RadioGroup
      aria-labelledby="attendance-title"
      name="visit"
      value={value}
      onValueChange={onChange}
    >
      {attendance.map(({ label, icon }) => (
        <Choice key={label} type="radio" variant="pixel" value={label} icon={icon}>
          {label}
        </Choice>
      ))}
    </RadioGroup>
  </fieldset>
);
