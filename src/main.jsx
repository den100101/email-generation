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
  "Restaurant": { generic: "menus, opening hours, table reservations and contact details" },
  "Cafe / Coffee shop": { generic: "menus, specialty drinks, opening hours and location details" },
  "Bakery / Cake shop": { generic: "product selections, custom cake options, prices and ordering information" },
  "Bar / Pub / Nightclub": { generic: "menus, events, opening hours and reservation information" },
  "Hotel": { generic: "rooms, amenities, rates, availability and booking information" },
  "Motel / Inn": { generic: "rooms, rates, amenities and reservation information" },
  "Resort": { generic: "accommodations, facilities, packages, rates and booking information" },
  "Bed and Breakfast / Guesthouse": { generic: "rooms, amenities, rates and reservation information" },
  "Vacation Rental": { generic: "available properties, amenities, rates and booking details" },
  "Travel Agency": { generic: "travel packages, destinations, services and inquiry details" },
  "Tour Operator / Travel Guide": { generic: "tour packages, itineraries, schedules and booking information" },
  "Car Rental": { generic: "available vehicles, rental rates, requirements and booking information" },
  "Real Estate Agency": { generic: "property listings, services, agent profiles and inquiry information" },
  "Property Management": { generic: "managed properties, services, rental information and contact details" },
  "Construction Contractor": { generic: "construction services, completed projects, capabilities and quotation details" },
  "HVAC Contractor": { generic: "heating, ventilation and air-conditioning services, service areas and quotation details" },
  "Plumbing Service": { generic: "plumbing services, emergency availability, service areas and quotation details" },
  "Electrical Contractor": { generic: "electrical services, project experience, service areas and contact information" },
  "Roofing Contractor": { generic: "roofing services, project examples, service areas and quotation information" },
  "Painting Contractor": { generic: "painting services, completed projects, service areas and quotation details" },
  "Landscaping / Gardening": { generic: "landscaping services, project photos, maintenance packages and quotation details" },
  "Cleaning Service": { generic: "cleaning packages, service areas, rates and booking information" },
  "Pest Control": { generic: "pest-control services, treatment options, service areas and appointment details" },
  "Moving / Relocation Service": { generic: "moving services, coverage areas, packages and quotation information" },
  "Auto Repair / Mechanic": { generic: "repair services, vehicle maintenance options, shop hours and appointment details" },
  "Car Dealership": { generic: "vehicle inventory, available models, financing options and inquiry details" },
  "Car Wash / Auto Detailing": { generic: "car wash packages, detailing services, prices and booking information" },
  "Towing / Roadside Assistance": { generic: "roadside services, coverage areas, availability and contact information" },
  "Motorcycle Dealer / Repair": { generic: "motorcycle inventory, repair services, parts and service information" },
  "Beauty Salon": { generic: "beauty services, prices, stylist profiles and appointment information" },
  "Barbershop": { generic: "haircut services, prices, barber profiles and booking information" },
  "Spa / Massage": { generic: "treatments, wellness packages, prices and appointment information" },
  "Nail Salon": { generic: "nail services, designs, prices and appointment information" },
  "Gym / Fitness Center": { generic: "membership plans, classes, facilities and enrollment information" },
  "Personal Trainer": { generic: "training programs, coaching services, packages and consultation details" },
  "Dental Clinic": { generic: "dental services, clinic hours, dentist profiles and appointment information" },
  "Medical Clinic": { generic: "medical services, healthcare providers, clinic hours and appointment information" },
  "Veterinary Clinic / Pet Hospital": { generic: "veterinary services, pet-care information, clinic hours and appointment details" },
  "Pharmacy": { generic: "available services, store hours, location and contact information" },
  "Optical Clinic / Optometrist": { generic: "eye-care services, eyewear options, clinic hours and appointment information" },
  "Physical Therapy / Rehabilitation": { generic: "therapy programs, treatment services, specialists and appointment information" },
  "Law Firm / Attorney": { generic: "legal practice areas, attorney profiles, consultation options and contact information" },
  "Accounting / Bookkeeping": { generic: "accounting services, tax assistance, business support and consultation details" },
  "Insurance Agency": { generic: "insurance plans, coverage options, services and inquiry information" },
  "Financial / Consulting Services": { generic: "professional services, areas of expertise, consultation options and contact details" },
  "School / Training Center": { generic: "programs, courses, enrollment requirements and school information" },
  "Tutoring / Review Center": { generic: "subjects, tutoring programs, schedules and enrollment information" },
  "Daycare / Childcare": { generic: "childcare programs, facilities, schedules and enrollment information" },
  "Event Venue": { generic: "venue spaces, packages, capacity, rates and reservation information" },
  "Event Planner / Coordinator": { generic: "event packages, services, past events and inquiry information" },
  "Photography / Videography": { generic: "portfolio galleries, photography packages, rates and booking information" },
  "Marketing / Advertising Agency": { generic: "marketing services, case studies, packages and consultation information" },
  "Web Design / IT Services": { generic: "technology services, project examples, capabilities and inquiry information" },
  "Computer / Phone Repair": { generic: "repair services, supported devices, prices and service information" },
  "Retail / Clothing Store": { generic: "product collections, store hours, promotions and contact details" },
  "Grocery / Convenience Store": { generic: "product selections, store hours, available services and location details" },
  "Furniture / Home Decor Store": { generic: "product collections, catalogs, prices and store information" },
  "Electronics / Appliance Store": { generic: "available products, brands, prices, warranties and store information" },
  "Florist / Flower Shop": { generic: "flower arrangements, occasion packages, prices and ordering information" },
  "Jewelry Store": { generic: "jewelry collections, custom services, product details and store information" },
  "Pet Shop / Pet Supplies": { generic: "pet products, available supplies, store hours and contact details" },
  "Laundry / Dry Cleaning": { generic: "laundry services, pricing, turnaround times and pickup information" },
  "Printing / Signage": { generic: "printing services, product samples, packages and quotation information" },
  "Manufacturing": { generic: "product catalogs, manufacturing capabilities, certifications and business inquiries" },
  "Wholesale / Distribution": { generic: "product catalogs, wholesale offerings, supply capabilities and ordering information" },
  "Logistics / Delivery": { generic: "delivery services, coverage areas, shipping options and quotation details" },
  "Accounting / Professional Office": { generic: "professional services, areas of expertise, office hours and contact information" },
  "Other Business": { generic: "your products or services, business information, opening hours and contact details" },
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
