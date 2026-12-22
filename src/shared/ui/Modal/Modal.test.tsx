import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { Modal } from "./Modal";

it("использует заголовок как доступное имя и реагирует на изменение open", () => {
  const onClose = vi.fn();
  const windowFor = (open: boolean) => (
    <Modal open={open} title="Программа" onClose={onClose}>
      Сбор гостей
    </Modal>
  );

  const { rerender } = render(windowFor(false));

  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

  rerender(windowFor(true));

  const dialog = screen.getByRole("dialog", { name: "Программа" });

  expect(dialog).toHaveTextContent("Сбор гостей");

  rerender(windowFor(false));

  expect(dialog).not.toHaveAttribute("open");
  expect(onClose).not.toHaveBeenCalled();
});

it("закрывается по крестику, фону и отмене, игнорирует нажатия внутри", () => {
  const onClose = vi.fn();

  render(
    <Modal open title="Анкета" onClose={onClose}>
      Текст
    </Modal>,
  );

  const dialog = screen.getByRole("dialog");

  fireEvent.click(screen.getByText("Текст"));
  expect(onClose).not.toHaveBeenCalled();

  fireEvent.click(screen.getByRole("button", { name: "Закрыть окно" }));
  expect(onClose).toHaveBeenCalledTimes(1);

  fireEvent.click(dialog);
  expect(onClose).toHaveBeenCalledTimes(2);

  fireEvent(dialog, new Event("cancel", { cancelable: true }));
  expect(onClose).toHaveBeenCalledTimes(3);
});
