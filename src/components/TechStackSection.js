/**
 * TechStackSection Component
 * ---------------------------------------------------------------------------
 * Multi-row alternating-direction seamless infinite marquee.
 * Renders two identical, container-exceeding halves so -50% translation
 * loops pixel-for-pixel with zero gaps or jumps.
 */
import { html } from "../lib/reactHtml.js";
import { TECH_STACK_ROWS } from "../data/portfolioData.js";
import { useInView } from "../hooks/usePortfolioHooks.js";
import { TechIcon } from "./TechIcon.js";

export function TechStackSection() {
  const [ref, visible] = useInView(0.12);

  const renderGroup = (row, groupKey) => {
    const repeated = [...row.items, ...row.items];
    return html`
      <div className="tech-marquee-group" aria-hidden=${groupKey === "b"}>
        ${repeated.map(
          (item, idx) => html`
            <div key=${`${row.id}-${groupKey}-${item.id}-${idx}`} className="tech-marquee-pill">
              <${TechIcon} id=${item.id} />
              <span>${item.name}</span>
            </div>
          `
        )}
      </div>
    `;
  };

  return html`
    <section id="tech-stack" ref=${ref} className=${`section container reveal ${visible ? "visible" : ""}`}>
      <div className="section-header">
        <div>
          <span className="eyebrow">Tech Stack</span>
          <h2 className="section-title">Tools & <span className="text-muted-ink">technologies</span></h2>
        </div>
      </div>

      <div className="tech-rows-wrapper">
        ${TECH_STACK_ROWS.map(
          (row) => html`
            <div key=${row.id} className="tech-marquee glass-card" aria-label="Technology Stack Row">
              <div
                className=${`tech-marquee-track ${row.direction === "right" ? "dir-right" : "dir-left"}`}
                style=${{ "--marquee-speed": row.speed }}
              >
                ${renderGroup(row, "a")}
                ${renderGroup(row, "b")}
              </div>
            </div>
          `
        )}
      </div>
    </section>
  `;
}
