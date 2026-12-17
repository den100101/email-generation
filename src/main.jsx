import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Copy,
  Check,
  Mail,
  Trash2,
  History,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import "./style.css";

const STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY;
const PORTFOLIO = import.meta.env.VITE_PORTFOLIO;
const LINKEDIN = import.meta.env.VITE_LINKEDIN;

const BUSINESS_TYPES = {
  Restaurant: {
    generic: "menu, opening hours and contact details",
  },
  Cafe: {
    generic: "menu, opening hours and contact details",
  },
  Hotel: {
    generic: "rooms, amenities, rates and contact details",
  },
  Salon: {
    generic: "services, prices and booking information",
  },
  "Dental clinic": {
    generic: "services, clinic hours and appointment information",
  },
  HVAC: {
    generic: "heating, ventilation and air-conditioning services, service areas and contact details",
  },
  "Other business": {
    generic: "products or services, opening hours and contact details",
  },
};

function makeEmail({ business, contact, type }) {
  const name = business.trim();
  const details = BUSINESS_TYPES[type] || BUSINESS_TYPES["Other business"];
  const greeting = contact.trim()
    ? `Hi ${contact.trim()},`
    : `Hi ${name} team,`;
  return {
    subject: `Quick question about ${name}`,
    greeting,
    body: `I came across ${name} on Google Maps and noticed you don't have a website yet, so people searching for you online can't easily find your ${details.generic}.`,
  };
}

function App() {
  const [business, setBusiness] = useState("");
  const [contact, setContact] = useState("");
  const [type, setType] = useState("Restaurant");
  const [generated, setGenerated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const email = useMemo(
    () => makeEmail({ business, contact, type }),
    [business, contact, type],
  );
  const canGenerate = business.trim().length > 0;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Storage blocked or full: the app keeps working without saved history.
    }
  }, [history]);

  function generate() {
    if (!canGenerate) return;
    setGenerated(true);
    setCopied(false);
    const entry = {
      id: `${Date.now()}-${Math.random()}`,
      business: business.trim(),
      contact: contact.trim(),
      type,
      subject: email.subject,
      createdAt: new Date().toISOString(),
    };
    setHistory((prev) =>
      [
        entry,
        ...prev.filter(
          (item) =>
            item.business.toLowerCase() !== entry.business.toLowerCase(),
        ),
      ].slice(0, 50),
    );
  }

  function buildHtml() {
    const safe = (value) =>
      value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
    return `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.55;color:#202124">
      <p>${safe(email.greeting)}</p>
      <p>${safe(email.body)}</p>
      <p>I'm Denmark, a web developer. I build fast, mobile-friendly websites for small businesses, and I can add things like online inquiries or a simple booking form if you need them. Here's my portfolio with live examples: <a href="${PORTFOLIO}">Click Here for portfolio</a></p>
      <p>If you're interested, I'd be happy to send you a free mockup of what your website could look like, with no obligation.</p>
      <p>Best regards,<br>Denmark Badeo<br>Web Developer<br><a href="${PORTFOLIO}">Click Here for portfolio</a><br>LinkedIn: <a href="${LINKEDIN}">My Profile</a></p>
      <p>If you'd rather not hear from me, just reply "no" and I won't email again.</p>
    </div>`;
  }

  async function copyForGmail() {
    if (!generated) return;
    const html = buildHtml();
    const plain = `${email.greeting}\n\n${email.body}\n\nI'm Denmark, a web developer. I build fast, mobile-friendly websites for small businesses, and I can add things like online inquiries or a simple booking form if you need them. Here's my portfolio with live examples: ${PORTFOLIO}\n\nIf you're interested, I'd be happy to send you a free mockup of what your website could look like, with no obligation.\n\nBest regards,\nDenmark Badeo\nWeb Developer\n${PORTFOLIO}\nLinkedIn: ${LINKEDIN}\n\nIf you'd rather not hear from me, just reply "no" and I won't email again.`;
    try {
      if (navigator.clipboard?.write && window.ClipboardItem) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([html], { type: "text/html" }),
            "text/plain": new Blob([plain], { type: "text/plain" }),
          }),
        ]);
      } else {
        await navigator.clipboard.writeText(plain);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        await navigator.clipboard.writeText(plain);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } catch {
        alert(
          "Clipboard access was blocked. Try running the app on localhost and allow clipboard permissions.",
        );
      }
    }
  }

  function loadHistory(item) {
    setBusiness(item.business);
    setContact(item.contact || "");
    setType(item.type || "Other business");
    setGenerated(true);
    setCopied(false);
  }

  function removeHistory(id) {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }
  function clearHistory() {
    if (window.confirm("Clear all saved email history?")) setHistory([]);
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Mail size={19} />
          </div>
          <div>
            <strong>Outreach Studio</strong>
            <span>Personal email generator</span>
          </div>
        </div>
        <div className="local-pill">
          <span /> Runs locally · No API required
        </div>
      </header>

      <main className="main-layout">
        <section className="intro">
          <div className="eyebrow">YOUR PERSONAL OUTREACH WORKSPACE</div>
          <h1>
            Turn business leads into
            <br />
            <span>personalized emails.</span>
          </h1>
          <p>
            Enter a business, generate your message, then copy it into Gmail
            with clickable links already formatted.
          </p>
        </section>

        <div className="workspace">
          <section className="panel editor-panel">
            <div className="panel-heading">
              <div>
                <div className="step-label">STEP 01</div>
                <h2>Business details</h2>
              </div>
              <span className="required-note">* Required</span>
            </div>
            <label htmlFor="business">
              Business name <b>*</b>
            </label>
            <input
              id="business"
              value={business}
              onChange={(e) => {
                setBusiness(e.target.value);
                setGenerated(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") generate();
              }}
              placeholder="e.g. Bamba Bistro"
              autoFocus
            />
            <label htmlFor="contact">
              Contact person <span className="optional">Optional</span>
            </label>
            <input
              id="contact"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                setGenerated(false);
              }}
              placeholder="e.g. Maria / leave blank to use the team"
            />
            <label htmlFor="type">Business type</label>
            <select
              id="type"
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setGenerated(false);
              }}
            >
              {Object.keys(BUSINESS_TYPES).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <button
              className="primary-btn generate-btn"
              disabled={!canGenerate}
              onClick={generate}
            >
              <Mail size={17} /> Generate email
            </button>
            <p className="helper">
              Your email is generated in your browser. No AI service or API key
              is needed.
            </p>
          </section>

          <section className="panel preview-panel">
            <div className="panel-heading">
              <div>
                <div className="step-label">STEP 02</div>
                <h2>Email preview</h2>
              </div>
              <span className="preview-tag">
                {generated ? "READY" : "PREVIEW"}
              </span>
            </div>
            <div className="subject-line">
              <span>SUBJECT</span>
              <strong>
                {generated ? email.subject : "Your subject will appear here"}
              </strong>
            </div>
            <div
              className={`email-preview ${!generated ? "muted-preview" : ""}`}
            >
              {generated ? (
                <>
                  <p>{email.greeting}</p>
                  <p>{email.body}</p>
                  <p>
                    I'm Denmark, a web developer. I build fast, mobile-friendly
                    websites for small businesses, and I can add things like
                    online inquiries or a simple booking form if you need them.
                    Here's my portfolio with live examples:{" "}
                    <a href={PORTFOLIO} target="_blank" rel="noreferrer">
                      Click Here for portfolio
                    </a>
                  </p>
                  <p>
                    If you're interested, I'd be happy to send you a free mockup
                    of what your website could look like, with no obligation.
                  </p>
                  <p>
                    Best regards,
                    <br />
                    Denmark Badeo
                    <br />
                    Web Developer
                    <br />
                    <a href={PORTFOLIO} target="_blank" rel="noreferrer">
                      Click Here for portfolio
                    </a>
                    <br />
                    LinkedIn:{" "}
                    <a href={LINKEDIN} target="_blank" rel="noreferrer">
                      My Profile
                    </a>
                  </p>
                  <p>
                    If you'd rather not hear from me, just reply "no" and I
                    won't email again.
                  </p>
                </>
              ) : (
                <div className="empty-preview">
                  <div className="empty-icon">
                    <Mail size={22} />
                  </div>
                  <strong>Your email preview will appear here</strong>
                  <span>Enter a business name and click Generate email.</span>
                </div>
              )}
            </div>
            <div className="preview-actions">
              <button
                className="primary-btn copy-btn"
                disabled={!generated}
                onClick={copyForGmail}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}{" "}
                {copied ? "Copied — paste into Gmail" : "Copy for Gmail"}
              </button>
              <button
                className="secondary-btn"
                disabled={!generated}
                onClick={() => {
                  setGenerated(false);
                  setCopied(false);
                }}
                title="Reset preview"
              >
                <RotateCcw size={16} />
              </button>
            </div>
            <div className="copy-note">
              <span className="green-dot" /> Rich-text copy preserves clickable
              portfolio and LinkedIn links when pasted into Gmail.
            </div>
          </section>
        </div>

        <section className="panel history-panel">
          <div className="panel-heading history-heading">
            <div className="history-title">
              <div className="history-icon">
                <History size={18} />
              </div>
              <div>
                <div className="step-label">SAVED IN THIS BROWSER</div>
                <h2>Recent businesses</h2>
              </div>
            </div>
            <div className="history-tools">
              <span>{history.length} / 50</span>
              <button
                className="text-btn"
                onClick={clearHistory}
                disabled={!history.length}
              >
                <Trash2 size={14} /> Clear history
              </button>
            </div>
          </div>
          {history.length ? (
            <div className="history-list">
              {history.map((item) => (
                <div className="history-item" key={item.id}>
                  <button
                    className="history-load"
                    onClick={() => loadHistory(item)}
                  >
                    <span className="history-avatar">
                      {item.business.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="history-business">
                      <strong>{item.business}</strong>
                      <small>
                        {item.type} ·{" "}
                        {new Date(item.createdAt).toLocaleDateString()}
                      </small>
                    </span>
                    <span className="history-subject">{item.subject}</span>
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => removeHistory(item.id)}
                    aria-label={`Remove ${item.business}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="history-empty">
              Your generated businesses will be saved here automatically.
            </div>
          )}
        </section>
        <footer>
          <span>OUTREACH STUDIO</span>
          <span>Made for Denmark Badeo · Personal use</span>
          <a href={PORTFOLIO} target="_blank" rel="noreferrer">
            View portfolio <ExternalLink size={12} />
          </a>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
