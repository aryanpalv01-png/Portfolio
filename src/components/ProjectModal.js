import { useEffect } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";
import { CASE_STUDIES } from "../data/portfolioData.js";

export function ProjectModal({ projectId, onClose }) {
  const study = projectId ? CASE_STUDIES[projectId] : null;

  useEffect(() => {
    if (!study) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return html`
    <div
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card glass-card">
        <button className="modal-close" aria-label="Close case study" onClick=${onClose}>✕</button>
        <div className="modal-meta">
          <span className="tag">${study.category}</span>
          <span className="mono">${study.year}</span>
        </div>
        <h2 id="modalTitle">${study.title}</h2>
        ${study.image
          ? html`<img
              className="modal-image"
              src=${study.image}
              alt=${`${study.title} preview`}
              onError=${(e) => {
                e.currentTarget.style.display = "none";
              }}
            />`
          : null}
        <p className="modal-summary">${study.summary}</p>

        <div className="modal-section">
          <h4>Architecture & Engineering Highlights</h4>
          <ul>
            ${study.bullets.map((b, idx) => html`<li key=${idx}>${b}</li>`)}
          </ul>
        </div>

        <div className="modal-metrics">
          ${study.metrics.map(
            (m) => html`
              <div key=${m.label} className="mini-stat">
                <span className="mini-label">${m.label}</span>
                <strong className="mini-val">${m.value}</strong>
              </div>
            `
          )}
        </div>

        <div className="modal-links">
          ${study.liveUrl
            ? html`<a className="btn btn-primary btn-sm" href=${study.liveUrl} target="_blank" rel="noreferrer">
                Live Demo ↗
              </a>`
            : null}
          ${study.githubUrl
            ? html`<a className="btn btn-glass btn-sm" href=${study.githubUrl} target="_blank" rel="noreferrer">
                GitHub Repo ↗
              </a>`
            : null}
        </div>
      </div>
    </div>
  `;
}
