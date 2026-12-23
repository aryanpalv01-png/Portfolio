/**
 * Contact ("Let's Connect") & Footer Component
 * ---------------------------------------------------------------------------
 * Clean centered form with Name, Email, and Message fields that sends
 * directly via Nodemailer (POST /api/ping) without opening a mail client.
 */
import { useState } from "https://esm.sh/react@18.3.1";
import { html } from "../lib/reactHtml.js";
import { HERO_DATA } from "../data/portfolioData.js";
import { useInView } from "../hooks/usePortfolioHooks.js";

export function ContactFooter() {
  const [ref, visible] = useInView(0.08);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: "", text: "" });
  const { socials } = HERO_DATA;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim() || sending) return;

    setSending(true);
    setStatus({ type: "info", text: "Sending message..." });

    try {
      const res = await fetch("/api/ping", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message })
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus({ type: "ok", text: `✓ ${data.message}` });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus({ type: "err", text: `✕ ${err.message}` });
    } finally {
      setSending(false);
    }
  };

  return html`
    <section id="contact" ref=${ref} className="section container">
      <div className=${`connect-wrapper reveal ${visible ? "visible" : ""}`}>
        <div className="connect-header">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let’s <span className="text-muted-ink">Connect</span></h2>
          <p>
            I'm open to new opportunities and interesting conversations. Drop a message and I'll
            get back to you.
          </p>
        </div>

        <form className="connect-card glass-card" onSubmit=${handleSubmit}>
          <div className="connect-row">
            <label className="connect-field">
              <span>Name</span>
              <div className="connect-input-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                <input
                  type="text"
                  required
                  value=${name}
                  onInput=${(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
            </label>

            <label className="connect-field">
              <span>Email</span>
              <div className="connect-input-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                <input
                  type="email"
                  required
                  value=${email}
                  onInput=${(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
            </label>
          </div>

          <label className="connect-field">
            <span>Message</span>
            <div className="connect-input-box is-textarea">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <textarea
                rows="5"
                required
                value=${message}
                onInput=${(e) => setMessage(e.target.value)}
                placeholder="What would you like to say?"
              ></textarea>
            </div>
          </label>

          <div className="connect-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled=${sending}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4Z"/>
                <path d="M22 2 11 13"/>
              </svg>
              <span>${sending ? "Sending..." : "Send Message"}</span>
            </button>
            ${status.text
              ? html`<span className=${`mono packet-status ${status.type === "err" ? "is-error" : ""}`}>
                  ${status.text}
                </span>`
              : null}
          </div>

          <div className="connect-direct">
            <span>Or reach me directly at</span>
            <a href=${`mailto:${socials.email}`} className="connect-email-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              <span>${socials.email}</span>
            </a>
          </div>
        </form>
      </div>
    </section>

    <footer className="footer container">
      <span>© 2026 Aryan Pal. All rights reserved.</span>
      <div className="social-links">
        <a href=${socials.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href=${socials.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href=${socials.leetcode} target="_blank" rel="noreferrer">LeetCode ↗</a>
      </div>
    </footer>
  `;
}
