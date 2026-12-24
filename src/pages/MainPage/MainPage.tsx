import { useState } from "react";

import { Invitation, useGameLoop, WeddingGame, type InvitationDialog } from "widgets";

import css from "./MainPage.module.scss";

export const MainPage = () => {
  const [dialog, setDialog] = useState<InvitationDialog>(null);
  const game = useGameLoop(dialog !== null);

  return (
    <main className={css.page}>
      <div className={css.frame}>
        <Invitation
          checkpoint={game.progress.checkpoint}
          dialog={dialog}
          onDialogChange={setDialog}
        />
        <WeddingGame {...game} />
      </div>
    </main>
  );
};
