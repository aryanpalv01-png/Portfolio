import { useState } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";
import { PROJECTS } from "../data/portfolioData.js";
import { useInView } from "../hooks/usePortfolioHooks.js";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "rag-voice", label: "RAG & Voice" },
  { id: "ml-vision", label: "ML & Vision" }
];

export function ProjectsSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [ref, visible] = useInView(0.1);

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return html`
    <section id="work" ref=${ref} className="section container">
      <div className=${`section-header reveal ${visible ? "visible" : ""}`}>
        <div>
          <span className="eyebrow">Selected Work</span>
          <h2 className="section-title">Projects <span className="text-muted-ink">shipped</span></h2>
        </div>

        <div className="filter-pills glass-pill" role="group" aria-label="Filter projects by category">
          ${FILTERS.map(
            (f) => html`
              <button
                key=${f.id}
                className=${`filter-btn ${activeFilter === f.id ? "active" : ""}`}
                onClick=${() => setActiveFilter(f.id)}
              >
                ${f.label}
              </button>
            `
          )}
        </div>
      </div>

      <div className="projects-grid">
        ${visibleProjects.map(
          (p) => html`
            <article
              key=${p.id}
              className=${`project-card glass-card reveal ${visible ? "visible" : ""}`}
              onClick=${() => onSelectProject(p.id)}
            >
              <div className=${`project-visual ${p.visualClass}`}>
                ${p.image
                  ? html`<img
                      className="project-thumb"
                      src=${p.image}
                      alt=${`${p.title} preview`}
                      loading="lazy"
                      onError=${(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />`
                  : null}
                <div className="visual-scrim" aria-hidden="true"></div>
                <div className="visual-inner">
                  <div className="mini-ui-badge">${p.badge}</div>
                  <div className="visual-metric">
                    <span>${p.metricLabel}</span>
                    <strong>${p.metricValue}</strong>
                  </div>
                </div>
              </div>

              <div className="project-content">
                <div className="project-meta">
                  ${p.tags.map((t) => html`<span key=${t} className="tag">${t}</span>`)}
                  <span className="mono year">${p.year}</span>
                </div>
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <div className="project-footer">
                  <div className="tech-list mono">${p.tech}</div>
                  <div className="project-links">
                    ${p.liveUrl
                      ? html`<a
                          className="btn-link"
                          href=${p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick=${(e) => e.stopPropagation()}
                        >
                          Live ↗
                        </a>`
                      : null}
                    ${p.githubUrl
                      ? html`<a
                          className="btn-link"
                          href=${p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick=${(e) => e.stopPropagation()}
                        >
                          GitHub ↗
                        </a>`
                      : null}
                    <button className="btn-link" type="button">Details →</button>
                  </div>
                </div>
              </div>
            </article>
          `
        )}
      </div>
    </section>
  `;
}
