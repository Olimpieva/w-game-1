import { useState } from "react";

import { Invitation, WeddingGame } from "widgets";

import css from "./MainPage.module.scss";

export const MainPage = () => {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <main className={css.page}>
      <div className={css.frame}>
        <Invitation open={detailsOpen} onOpenChange={setDetailsOpen} />
        <WeddingGame paused={detailsOpen} />
      </div>
    </main>
  );
};
