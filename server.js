/**
 * Portfolio Full-Stack Server (Express + Nodemailer)
 * ---------------------------------------------------------------------------
 * Serves the React frontend and handles POST /api/ping email delivery.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 8080;

app.use(express.json({ limit: "64kb" }));
app.use((req, res, next) => {
  if (req.path === "/" || /\.(html|js|css)$/.test(req.path)) {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  }
  next();
});
app.use(express.static(__dirname));

function createTransporter() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "").trim();
  if (!user || !pass || pass === "your_16_char_gmail_app_password") {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 465,
    secure: process.env.SMTP_SECURE !== "false",
    auth: { user, pass }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

app.post("/api/ping", async (req, res) => {
  const name = (req.body?.name || "").trim() || "Portfolio Visitor";
  const email = (req.body?.email || "").trim();
  const message = (req.body?.message || "").trim();

  if (!message) {
    return res.status(400).json({ ok: false, error: "Message payload cannot be empty." });
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: "Please provide a valid email address." });
  }

  const transporter = createTransporter();
  if (!transporter) {
    return res.status(503).json({
      ok: false,
      error: "SMTP not configured yet. Add SMTP_USER & SMTP_PASS (Gmail App Password) in .env."
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "aryanpalv01@gmail.com";

  try {
    await transporter.sendMail({
      from: `"Portfolio Ping (${name})" <${process.env.SMTP_USER}>`,
      to: toEmail,
      replyTo: email || undefined,
      subject: `[Portfolio] New message from ${name}`,
      text: `From: ${name}${email ? ` <${email}>` : ""}\n\n${message}`,
      html: `
        <div style="font-family: Inter, system-ui, sans-serif; padding: 16px; color: #0f172a;">
          <h2 style="margin: 0 0 12px;">New Portfolio Message</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          ${email ? `<p style="margin: 4px 0;"><strong>Reply-To:</strong> ${escapeHtml(email)}</p>` : ""}
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #e2e8f0;" />
          <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
        </div>
      `
    });

    return res.json({ ok: true, message: `Packet delivered to ${toEmail}` });
  } catch (err) {
    console.error("Nodemailer send error:", err);
    return res.status(500).json({
      ok: false,
      error: `SMTP error: ${err?.message || "Check your App Password and SMTP settings."}`
    });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
