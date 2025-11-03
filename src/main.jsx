import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PorfolioApp from "./assets/PorfolioApp.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <PorfolioApp />
    </BrowserRouter>
  </StrictMode>
);
