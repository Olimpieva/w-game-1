export type Question = {
  id: string;
  label: string;
  question?: string;
  hint?: string;
  optional?: boolean;
  attendeesOnly?: boolean;
} & (
  | { type: "text"; multiline?: boolean; placeholder?: string; autoComplete?: string }
  | { type: "single" | "multiple"; options: { label: string; icon?: string }[] }
);
