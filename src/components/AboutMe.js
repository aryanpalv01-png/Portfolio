import { useState, useEffect } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";
import { ABOUT_ME } from "../data/portfolioData.js";
import { useInView } from "../hooks/usePortfolioHooks.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function AboutMe() {
  const [ref, visible] = useInView(0.1);
  const [cells, setCells] = useState(() =>
    Array.from({ length: 53 * 7 }, (_, i) => ({ key: `init-${i}`, level: 0, label: "" }))
  );
  const [totalText, setTotalText] = useState("Loading live contributions...");

  useEffect(() => {
    let cancelled = false;

    async function fetchContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(ABOUT_ME.githubUsername)}?y=last`
        );
        if (!res.ok) throw new Error("GitHub API unavailable");
        const data = await res.json();
        const contributions = Array.isArray(data?.contributions) ? data.contributions : [];
        if (!contributions.length || cancelled) return;

        const total =
          data?.total?.lastYear ?? contributions.reduce((sum, d) => sum + (d.count || 0), 0);

        const firstDay = new Date(`${contributions[0].date}T00:00:00`).getDay();
        const padded = [
          ...Array.from({ length: firstDay }, (_, idx) => ({
            key: `pad-${idx}`,
            empty: true
          })),
          ...contributions.map((day) => ({
            key: day.date,
            level: Math.min(4, Math.max(0, Number(day.level) || 0)),
            label: `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`
          }))
        ];

        if (!cancelled) {
          setCells(padded);
          setTotalText(`${total} contributions in the last year`);
        }
      } catch {
        if (!cancelled) {
          setTotalText(`@${ABOUT_ME.githubUsername} · GitHub contributions`);
        }
      }
    }

    fetchContributions();
    return () => {
      cancelled = true;
    };
  }, []);

  const p = ABOUT_ME.profileObj;
  const renderStringArray = (arr) =>
    html`[${arr.map(
      (item, idx) => html`${idx > 0 ? ", " : ""}<span className="code-str">"${item}"</span>`
    )}]`;

  const codeLines = [
    html`<span className="code-kw">const</span> <span className="code-var">aryan</span> = {`,
    html`  <span className="code-key">name</span>: <span className="code-str">"${p.name}"</span>,`,
    html`  <span className="code-key">role</span>: <span className="code-str">"${p.role}"</span>,`,
    html`  <span className="code-key">college</span>: <span className="code-str">"${p.college}"</span>,`,
    html`  <span className="code-key">year</span>: <span className="code-str">"${p.year}"</span>,`,
    html`  <span className="code-key">focus</span>: ${renderStringArray(p.focus)},`,
    html`  <span className="code-key">languages</span>: ${renderStringArray(p.languages)},`,
    html`  <span className="code-key">currentlyBuilding</span>: <span className="code-str">"${p.currentlyBuilding}"</span>,`,
    html`  <span className="code-key">openTo</span>: <span className="code-str">"${p.openTo}"</span>`,
    html`};`
  ];

  return html`
    <section id="about" ref=${ref} className="section container">
      <div className=${`about-grid reveal ${visible ? "visible" : ""}`}>
        <div className="about-copy">
          <span className="eyebrow">${ABOUT_ME.eyebrow}</span>
          <h2 className="section-title">Who <span className="text-muted-ink">I Am</span></h2>
          <div className="about-paragraphs">
            ${ABOUT_ME.paragraphs.map((text, idx) => html`<p key=${idx}>${text}</p>`)}
          </div>
          <div className="about-stats">
            ${ABOUT_ME.stats.map(
              (s) => html`
                <div key=${s.label} className="about-stat">
                  <strong>${s.value}</strong>
                  <span>${s.label}</span>
                </div>
              `
            )}
          </div>
        </div>

        <div className="code-window glass-card">
          <div className="code-header">
            <div className="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <span className="mono code-filename">${ABOUT_ME.codeFile}</span>
            <span className="mono code-lang-badge">TypeScript</span>
          </div>
          <div className="code-editor-wrap">
            <div className="code-gutter mono" aria-hidden="true">
              ${codeLines.map((_, i) => html`<span key=${i}>${i + 1}</span>`)}
            </div>
            <pre className="code-body mono"><code>${codeLines.map(
              (line, i) => html`<div key=${i} className="code-line">${line}</div>`
            )}</code></pre>
          </div>
        </div>
      </div>

      <div className=${`github-activity-card glass-card reveal ${visible ? "visible" : ""}`}>
        <div className="github-card-head">
          <div className="github-title-group">
            <span className="cap-icon github-badge" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </span>
            <div>
              <h3>Building on GitHub</h3>
              <p>Live commit activity from @${ABOUT_ME.githubUsername}</p>
            </div>
          </div>
          <a href=${ABOUT_ME.githubUrl} target="_blank" rel="noreferrer" className="btn btn-glass btn-sm">
            View GitHub ↗
          </a>
        </div>

        <div className="contrib-scroll">
          <div className="contrib-months mono">
            ${MONTHS.map((m) => html`<span key=${m}>${m}</span>`)}
          </div>
          <div className="contrib-grid">
            ${cells.map((cell) =>
              cell.empty
                ? html`<span key=${cell.key} className="contrib-cell is-empty" aria-hidden="true"></span>`
                : html`<span
                    key=${cell.key}
                    className=${`contrib-cell level-${cell.level}`}
                    title=${cell.label}
                    aria-label=${cell.label}
                  ></span>`
            )}
          </div>
        </div>

        <div className="contrib-bottom">
          <span className="contrib-footer mono">${totalText}</span>
          <div className="contrib-legend mono" aria-hidden="true">
            <span>Less</span>
            <span className="contrib-cell level-0"></span>
            <span className="contrib-cell level-1"></span>
            <span className="contrib-cell level-2"></span>
            <span className="contrib-cell level-3"></span>
            <span className="contrib-cell level-4"></span>
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  `;
}
