import { Choice, ScrollArea } from "shared/ui";

import { drinks } from "./GuestDrinks.config";

type Props = {
  value: string[];
  onToggle: (drink: string) => void;
};

export const GuestDrinks = ({ value, onToggle }: Props) => (
  <fieldset className="m-0 p-0">
    <legend className="text-label p-0 mb-4">
      Какие напитки предпочитаете?
      <span className="text-hint font-pt">Выберите один или несколько вариантов</span>
    </legend>

    <ScrollArea>
      {drinks.map(({ label, icon }) => (
        <Choice
          key={label}
          type="checkbox"
          variant="pixel"
          name="drink"
          value={label}
          icon={icon}
          checked={value.includes(label)}
          onCheckedChange={() => onToggle(label)}
        >
          {label}
        </Choice>
      ))}
    </ScrollArea>
  </fieldset>
);
