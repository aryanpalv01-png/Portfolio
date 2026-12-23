import { useState } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Projects" },
  { href: "#tech-stack", label: "Tech Stack" },
  { href: "#contact", label: "Contact" }
];

export function Navbar({ onOpenPalette }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return html`
    <header className="nav-wrapper">
      <nav className="navbar glass-pill" aria-label="Primary Navigation">
        <a href="#top" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#brandGrad)" />
              <path d="M8.5 15.5L12 7.5L15.5 15.5M9.8 13H14.2" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="brandGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#5B7CFA" />
                  <stop offset="1" stopColor="#3555C7" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="brand-name">Aryan</span>
          <span className="brand-role">AI Engineer</span>
        </a>

        <ul className="nav-links">
          ${NAV_LINKS.map(
            (link) => html`
              <li key=${link.href}>
                <a href=${link.href}>${link.label}</a>
              </li>
            `
          )}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-trigger mono"
            onClick=${onOpenPalette}
            title="Open Command Palette (⌘K / Ctrl+K)"
          >
            ⌘K
          </button>
          <a href="#contact" className="btn btn-primary btn-sm">Get in Touch</a>
          <button
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded=${drawerOpen}
            onClick=${() => setDrawerOpen((prev) => !prev)}
          >
            <span></span><span></span>
          </button>
        </div>
      </nav>

      <div className=${`mobile-drawer glass-card ${drawerOpen ? "open" : ""}`} aria-hidden=${!drawerOpen}>
        ${NAV_LINKS.map(
          (link) => html`
            <a key=${link.href} href=${link.href} onClick=${() => setDrawerOpen(false)}>
              ${link.label}
            </a>
          `
        )}
        <a href="#contact" className="btn btn-primary" onClick=${() => setDrawerOpen(false)}>
          Get in Touch
        </a>
      </div>
    </header>
  `;
}
