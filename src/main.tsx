import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import site from "./content/site.json";
import "./styles.css";

document.title = site.meta.title;
const description = document.querySelector('meta[name="description"]');
if (description) {
  description.setAttribute("content", site.meta.description);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
