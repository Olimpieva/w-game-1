import { RadioGroup } from "@base-ui/react/radio-group";
import { useId, type ChangeEvent } from "react";

import type { Question } from "config/wedding.types";
import { Choice, ScrollArea, TextField } from "shared/ui";

type Props = {
  step: Question;
  value: string | string[];
  onChange: (value: string) => void;
};

export const GuestQuestion = ({ step, value, onChange }: Props) => {
  const titleId = useId();
  const title = step.question ?? step.label;

  if (step.type === "text") {
    return (
      <TextField
        label={title}
        hint={step.hint}
        placeholder={step.placeholder}
        autoComplete={step.autoComplete ?? "off"}
        multiline={step.multiline}
        data-base-ui-swipe-ignore=""
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
          onChange(event.target.value)
        }
      />
    );
  }

  return (
    <fieldset className="m-0 p-0">
      <legend id={titleId} className="text-label p-0 mb-4">
        {title}
        {step.hint && <span className="text-hint font-pt">{step.hint}</span>}
      </legend>

      {step.type === "single" ? (
        <RadioGroup
          aria-labelledby={titleId}
          name={step.id}
          value={typeof value === "string" ? value : ""}
          onValueChange={onChange}
        >
          {step.options.map(({ label, icon }) => (
            <Choice key={label} type="radio" variant="pixel" value={label} icon={icon}>
              {label}
            </Choice>
          ))}
        </RadioGroup>
      ) : (
        <ScrollArea>
          {step.options.map(({ label, icon }) => (
            <Choice
              key={label}
              type="checkbox"
              variant="pixel"
              name={step.id}
              value={label}
              icon={icon}
              checked={value.includes(label)}
              onCheckedChange={() => onChange(label)}
            >
              {label}
            </Choice>
          ))}
        </ScrollArea>
      )}
    </fieldset>
  );
};
