export type GuestAnswers = {
  name: string;
  visit: string;
  drink: string[];
  food: string;
  ride: string;
  plusOne: string;
  comment: string;
};

export type GuestStep = {
  id: keyof GuestAnswers;
  label: string;
};

export type GuestFieldProps = {
  value: string;
  onChange: (value: string) => void;
};
