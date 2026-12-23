/**
 * Global ⌘K / Ctrl+K Command Palette
 * ---------------------------------------------------------------------------
 * Raycast-style quick navigation & action launcher for tech-savvy visitors.
 */
import { useState, useEffect, useRef } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";
import { HERO_DATA } from "../data/portfolioData.js";

export function CommandPalette({ open, onClose, onSelectProject }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const actions = [
    { id: "about", label: "Go to About Me", hint: "#about", run: () => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" }) },
    { id: "work", label: "Go to Projects", hint: "#work", run: () => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" }) },
    { id: "tech", label: "Go to Tech Stack", hint: "#tech-stack", run: () => document.querySelector("#tech-stack")?.scrollIntoView({ behavior: "smooth" }) },
    { id: "contact", label: "Open Contact Terminal", hint: "#contact", run: () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }) },
    { id: "xie", label: "Inspect XIE - Connect", hint: "Case Study", run: () => onSelectProject("xie-connect") },
    { id: "bro", label: "Inspect Broshinki", hint: "Case Study", run: () => onSelectProject("broshinki") },
    { id: "veri", label: "Inspect VeriScan", hint: "Case Study", run: () => onSelectProject("veriscan") },
    { id: "email", label: `Copy ${HERO_DATA.socials.email}`, hint: "Clipboard", run: () => navigator.clipboard?.writeText(HERO_DATA.socials.email) }
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return html`
    <div
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick=${(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-palette glass-card">
        <div className="cmd-input-wrap">
          <span className="mono cmd-prefix">&gt;_</span>
          <input
            ref=${inputRef}
            type="text"
            className="cmd-input"
            value=${query}
            onInput=${(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or action..."
          />
          <kbd className="cmd-esc" onClick=${onClose}>ESC</kbd>
        </div>

        <div className="cmd-list">
          ${filtered.length
            ? filtered.map(
                (item) => html`
                  <button
                    key=${item.id}
                    type="button"
                    className="cmd-item"
                    onClick=${() => {
                      item.run();
                      onClose();
                    }}
                  >
                    <span>${item.label}</span>
                    <span className="mono cmd-hint">${item.hint}</span>
                  </button>
                `
              )
            : html`<div className="cmd-empty mono">No matching commands</div>`}
        </div>
      </div>
    </div>
  `;
}
