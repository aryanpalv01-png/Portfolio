import { useState, useEffect } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";

export function PageLoader() {
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const closeTimer = setTimeout(() => setClosing(true), 1200);
    const unmountTimer = setTimeout(() => setMounted(false), 1600);
    return () => {
      clearTimeout(closeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return html`
    <div className=${`page-loader ${closing ? "is-closing" : ""}`} role="status" aria-live="polite">
      <div className="loader-exact">
        <svg
          className="loader-svg-spinner"
          width="24"
          height="24"
          viewBox="0 0 16.25 16.25"
          fill="none"
          aria-hidden="true"
        >
          <line x1="8.13" y1="0.63" x2="8.13" y2="3.13" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="13.43" y1="2.82" x2="11.66" y2="4.59" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="15.63" y1="8.13" x2="13.13" y2="8.13" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="13.43" y1="13.43" x2="11.66" y2="11.66" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="8.13" y1="15.63" x2="8.13" y2="13.13" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="2.82" y1="13.43" x2="4.59" y2="11.66" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="0.63" y1="8.13" x2="3.13" y2="8.13" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="2.82" y1="2.82" x2="4.59" y2="4.59" stroke="#52544E" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <span className="loader-label">Loading...</span>
      </div>
    </div>
  `;
}
