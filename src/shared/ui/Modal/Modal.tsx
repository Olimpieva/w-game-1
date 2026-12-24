import cn from "classnames";
import { useEffect, useId, useRef, type PropsWithChildren, type ReactNode } from "react";

import { PixelButton } from "../PixelButton";

import css from "./Modal.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
  actions?: ReactNode;
};

export const Modal = ({
  open,
  onClose,
  title,
  icon,
  actions,
  children,
}: PropsWithChildren<Props>) => {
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
      className={cn("text-body", css.modal, Boolean(actions) && css.screen)}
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
        <header className={css.header}>
          <PixelButton className={css.close} aria-label="Закрыть окно" onClick={onClose}>
            <span className={css.cross} />
          </PixelButton>

          {icon}
          <h2 className="font-pixel text-center" id={titleId}>
            {title}
          </h2>
        </header>

        <div className={css.panel}>
          <div className={css.paper}>{children}</div>
        </div>
      </div>

      {actions && (
        <footer className={css.footer}>
          <div className={cn("row", css.actions)}>{actions}</div>
        </footer>
      )}
    </dialog>
  );
};
