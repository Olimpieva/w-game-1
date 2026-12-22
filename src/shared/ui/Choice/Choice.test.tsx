import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";

import { Choice } from "./Choice";

it("поддерживает выбор с клавиатуры и пропускает заблокированный вариант", async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLInputElement>();

  render(
    <>
      <Choice type="checkbox" disabled>
        Первый вариант
      </Choice>
      <Choice type="checkbox" ref={ref}>
        Второй вариант
      </Choice>
    </>,
  );

  await user.tab();

  expect(ref.current).toHaveFocus();
  await user.keyboard(" ");

  expect(ref.current).toBeChecked();
  expect(screen.getByLabelText("Первый вариант")).not.toBeChecked();
});

it("выбирает один вариант по подписи и передаёт его значение в форму", async () => {
  const user = userEvent.setup();

  render(
    <form aria-label="Ответ">
      <Choice type="radio" name="answer" value="yes" defaultChecked>
        Да
      </Choice>
      <Choice type="radio" name="answer" value="no">
        Нет
      </Choice>
    </form>,
  );

  await user.click(screen.getByText("Нет"));

  expect(screen.getByLabelText("Да")).not.toBeChecked();
  expect(screen.getByRole("form")).toHaveFormValues({ answer: "no" });
});
