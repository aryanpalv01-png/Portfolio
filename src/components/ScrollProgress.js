import { html } from "../lib/reactHtml.js";
import { useScrollProgress } from "../hooks/usePortfolioHooks.js";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return html`
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-bar" style=${{ width: `${progress}%` }}></div>
    </div>
  `;
}
