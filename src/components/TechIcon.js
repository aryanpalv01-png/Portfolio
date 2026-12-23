/**
 * Inline SVG Tech Icons
 * ---------------------------------------------------------------------------
 * Guaranteed crisp vector icons for every technology (zero external CDN failures).
 */
import { html } from "../lib/reactHtml.js";

const ICON_MAP = {
  python: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M12 2c-2.9 0-5 1.3-5 3.6V8h5v1H6.5C4.2 9 2.5 10.6 2.5 13.4c0 2.7 1.6 4.4 3.9 4.4H8v-2.4c0-2 1.6-3.6 3.7-3.6h4.8c1.7 0 3-1.3 3-3V5.6C19.5 3.3 17.2 2 12 2Z" fill="#3776AB"/>
      <path d="M12 22c2.9 0 5-1.3 5-3.6V16h-5v-1h5.5c2.3 0 4-1.6 4-4.4 0-2.7-1.6-4.4-3.9-4.4H16v2.4c0 2-1.6 3.6-3.7 3.6H7.5c-1.7 0-3 1.3-3 3v3.2C4.5 20.7 6.8 22 12 22Z" fill="#FFD43B"/>
      <circle cx="9.5" cy="5.5" r="1" fill="#fff"/>
      <circle cx="14.5" cy="18.5" r="1" fill="#1e293b"/>
    </svg>`,
  pytorch: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M17.2 6.8A7.5 7.5 0 1 1 6.8 17.2a7.5 7.5 0 0 1 2.2-5.3L12 8.9V5.4l-4.6 4.6a9.5 9.5 0 1 0 13.4 0l-3.6-3.2Z" fill="#EE4C2C"/>
      <circle cx="15.2" cy="5.2" r="1.5" fill="#EE4C2C"/>
    </svg>`,
  rag: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4569e2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="8" ry="3"/>
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/>
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>
    </svg>`,
  llm: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>
    </svg>`,
  vision: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>`,
  voice: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="11" rx="3"/>
      <path d="M5 10a7 7 0 0 0 14 0"/>
      <line x1="12" y1="17" x2="12" y2="22"/>
    </svg>`,
  react: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2.2" fill="#0ea5e9"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#0ea5e9" strokeWidth="1.6"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#0ea5e9" strokeWidth="1.6"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#0ea5e9" strokeWidth="1.6"/>
    </svg>`,
  nextjs: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="#0f172a"/>
      <path d="M8.5 16V8l8.8 11.2M15.5 8v5.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>`,
  typescript: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6"/>
      <path d="M6.5 11.5h5M9 11.5V18M17.8 12.2c-.6-.4-1.3-.6-2-.6-1.2 0-2 .6-2 1.6 0 1 .7 1.4 2 1.8 1.2.4 1.8.8 1.8 1.7 0 1-.9 1.6-2.1 1.6-.9 0-1.7-.3-2.3-.8" stroke="#fff" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>`,
  javascript: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E"/>
      <path d="M10.5 11v5.2c0 1.2-.6 1.8-1.7 1.8-.8 0-1.4-.4-1.8-1M17.8 12.2c-.5-.4-1.1-.6-1.8-.6-1.1 0-1.8.5-1.8 1.4 0 .9.7 1.3 1.8 1.7 1.1.4 1.7.8 1.7 1.7 0 1-.8 1.6-2 1.6-.9 0-1.6-.3-2.2-.8" stroke="#0f172a" strokeWidth="1.7" strokeLinecap="round"/>
    </svg>`,
  html: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#E34F26"/>
      <path d="M16 7.5H8l.4 4h7.2l-.4 4.2-3.2 1-3.2-1-.2-2" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>`,
  css: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#1572B6"/>
      <path d="M7.5 7.5h9l-.5 4H8.5l.2 3.8 3.3 1 3.2-1 .2-2" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>`,
  git: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <rect x="12" y="1.5" width="14.8" height="14.8" rx="2.5" transform="rotate(45 12 1.5)" fill="#F05032"/>
      <circle cx="12" cy="9" r="1.4" fill="#fff"/>
      <circle cx="12" cy="15.5" r="1.4" fill="#fff"/>
      <circle cx="15.5" cy="12" r="1.4" fill="#fff"/>
      <path d="M12 10.4v3.7M12.9 9.9l1.7 1.3" stroke="#fff" strokeWidth="1.4"/>
    </svg>`,
  github: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#0f172a">
      <path d="M12 1C5.9 1 1 5.9 1 12c0 4.9 3.2 9 7.5 10.5.6.1.8-.2.8-.5v-2c-3.1.7-3.7-1.3-3.7-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.4-.3-5-1.2-5-5.4 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.2-2.6 5.1-5 5.4.4.3.7 1 .7 2v3c0 .3.2.6.8.5A11 11 0 0 0 23 12c0-6.1-4.9-11-11-11Z"/>
    </svg>`,
  vscode: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M17.5 2.5 9.8 9.7 5.2 6.2 3 7.3v9.4l2.2 1.1 4.6-3.5 7.7 7.2 3.5-1.6V4.1l-3.5-1.6Z" fill="#007ACC"/>
      <path d="m17.5 7.2-5.4 4.8 5.4 4.8V7.2Z" fill="#fff"/>
    </svg>`,
  vercel: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#0f172a">
      <path d="M12 3 22 20H2L12 3Z"/>
    </svg>`,
  api: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4569e2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/>
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>
    </svg>`,
  linux: html`
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5"/>
      <line x1="12" y1="19" x2="20" y2="19"/>
    </svg>`
};

export function TechIcon({ id }) {
  return html`<span className="tech-icon-wrap" aria-hidden="true">${ICON_MAP[id] ?? ICON_MAP.api}</span>`;
}
