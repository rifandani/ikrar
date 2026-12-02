import { logger } from "@workspace/core/utils/logger";
import { createRoot } from "react-dom/client";

import { Entry } from "@/app/entry";

import "@/styles/globals.css";

const root = document.querySelector("#root");

if (!(root instanceof HTMLElement)) {
  throw new TypeError(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got mispelled?"
  );
}

createRoot(root, {
  onCaughtError: (error, { componentStack }) => {
    logger.error("reactEntry.onCaughtError", error, componentStack);
  },
  onRecoverableError: (error, { componentStack }) => {
    logger.error("reactEntry.onRecoverableError", error, componentStack);
  },
  onUncaughtError: (error, { componentStack }) => {
    logger.error("reactEntry.onUncaughtError", error, componentStack);
  },
}).render(<Entry />);
