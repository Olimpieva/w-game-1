import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { DesignSystem } from "pages/DesignSystem";

import "app/styles/global.scss";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DesignSystem />
  </StrictMode>,
);
