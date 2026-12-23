import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import { html } from "./lib/reactHtml.js";
import { App } from "./App.js";

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(html`<${App} />`);
}
