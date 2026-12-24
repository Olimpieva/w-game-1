import { Dialog } from "@base-ui/react/dialog";
import { Drawer } from "@base-ui/react/drawer";
import { useMediaQuery } from "@base-ui/react/unstable-use-media-query";
import cn from "classnames";
import { useRef, type PropsWithChildren, type ReactNode } from "react";

import css from "./Modal.module.scss";
import tokens from "shared/styles/tokens.module.scss";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ReactNode;
  className?: string;
  actions?: ReactNode;
};

export const Modal = ({
  open,
  onClose,
  title,
  icon,
  className,
  actions,
  children,
}: PropsWithChildren<Props>) => {
  const popupRef = useRef<HTMLDivElement>(null);
  const isDrawer = useMediaQuery(tokens.mobile, { noSsr: true });
  const Overlay = isDrawer ? Drawer : Dialog;

  const viewport = (
    <Overlay.Viewport className={cn(css.viewport, isDrawer && css.mobile)}>
      <Overlay.Popup
        ref={popupRef}
        initialFocus={popupRef}
        className={cn("text-body", css.modal, className)}
      >
        {icon && <div className={css.emblem}>{icon}</div>}

        <div className={css.frame}>
          <div className={css.paper}>
            <header className={css.header}>
              <Overlay.Title className="font-pixel text-center">{title}</Overlay.Title>

              <Overlay.Close className={css.close} aria-label="Закрыть окно">
                <span className={css.cross} />
              </Overlay.Close>
            </header>

            {children}

            {actions && (
              <footer className={cn("row", css.actions)} data-base-ui-swipe-ignore="">
                {actions}
              </footer>
            )}
          </div>
        </div>
      </Overlay.Popup>
    </Overlay.Viewport>
  );

  return (
    <Overlay.Root
      open={open}
      onOpenChange={next => {
        if (!next) onClose();
      }}
    >
      <Overlay.Portal>
        <Overlay.Backdrop className={css.backdrop} />

        {isDrawer ? (
          <Drawer.VirtualKeyboardProvider>{viewport}</Drawer.VirtualKeyboardProvider>
        ) : (
          viewport
        )}
      </Overlay.Portal>
    </Overlay.Root>
  );
};
