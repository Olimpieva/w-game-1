import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";

import { TextField } from "./TextField";

it("связывает подпись и подсказку с полем и передаёт ref", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLInputElement>();

  render(
    <>
      <TextField ref={ref} label="Имя" hint="Как к вам обращаться" required />
      <TextField label="Город" disabled />
    </>,
  );

  const input = screen.getByRole("textbox", { name: "Имя" });

  await user.click(screen.getByText("Имя"));

  expect(ref.current).toBe(input);
  expect(input).toHaveFocus();
  expect(input).toBeRequired();
  expect(input).toHaveAccessibleDescription("Как к вам обращаться");
  expect(screen.getByRole("textbox", { name: "Город" })).toBeDisabled();
});

it("добавляет ошибку к существующему описанию и убирает её после исправления", () => {
  const field = (error?: string) => (
    <>
      <p id="format">Адрес почты</p>
      <TextField id="email" label="Почта" aria-describedby="format" error={error} />
    </>
  );

  const { rerender } = render(field("Проверьте адрес"));
  const input = screen.getByLabelText("Почта");

  expect(input).toHaveAttribute("id", "email");
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription("Адрес почты Проверьте адрес");

  rerender(field());

  expect(input).not.toHaveAttribute("aria-invalid");
  expect(input).toHaveAccessibleDescription("Адрес почты");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
