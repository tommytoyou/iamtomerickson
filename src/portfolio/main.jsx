// Standalone projects page for sharing on Upwork.
// It loads only the project list: no navigation, footer, contact details
// or links to the rest of the site.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Portfolio from "./Portfolio";
import "../index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Portfolio />
  </StrictMode>
);
