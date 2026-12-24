import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import type { PropsWithChildren } from "react";

import css from "./ScrollArea.module.scss";

export const ScrollArea = ({ children }: PropsWithChildren) => (
  <BaseScrollArea.Root className={css.root} data-base-ui-swipe-ignore="">
    <BaseScrollArea.Viewport className={css.viewport}>
      <BaseScrollArea.Content>{children}</BaseScrollArea.Content>
    </BaseScrollArea.Viewport>

    <BaseScrollArea.Scrollbar className={css.track}>
      <BaseScrollArea.Thumb className={css.thumb} />
    </BaseScrollArea.Scrollbar>
  </BaseScrollArea.Root>
);
