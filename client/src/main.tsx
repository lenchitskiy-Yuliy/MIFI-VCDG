import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LibraryPage } from "./books/library-page";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LibraryPage />
  </StrictMode>,
);
