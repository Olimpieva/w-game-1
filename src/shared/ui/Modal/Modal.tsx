import cn from "classnames";
import { useEffect, useId, useRef, type PropsWithChildren, type ReactNode } from "react";

import css from "./Modal.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
};

export const Modal = ({ open, onClose, title, icon, children }: PropsWithChildren<Props>) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !open) return undefined;

    dialog.showModal();

    return () => dialog.close();
  }, [open]);

  return (
    <dialog
      className={cn("text-body", css.modal)}
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={css.content}>
        <button
          className={cn("text-muted", css.close)}
          type="button"
          aria-label="Закрыть окно"
          onClick={onClose}
        />

        <header className={css.header}>
          {icon}
          <h2 className="text-title" id={titleId}>
            {title}
          </h2>
        </header>

        {children}
      </div>
    </dialog>
  );
};
