# Outreach Studio — Business Email Generator

A local React + Vite app for generating personalized outreach emails and copying them into Gmail with rich-text hyperlinks.

## Requirements
- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite (usually http://localhost:5173).

## Features
- Business name, optional contact person, and business type inputs
- Generates a subject and email using the supplied outreach template
- Business-type wording for restaurants, cafes, hotels, salons, dental clinics, and other businesses
- **Copy for Gmail** writes both HTML and plain-text clipboard formats. Gmail should retain clickable portfolio and LinkedIn links when pasted into the message body.
- Saves up to 50 recent businesses in browser LocalStorage
- No AI/API key, database, backend, or paid service required

## Notes
- History is stored only in the browser profile on this computer. Clearing browser site data may remove it.
- Clipboard rich-text access works on localhost in modern browsers. If clipboard HTML is unavailable, the app falls back to plain text.
- The email copy preserves the user's original wording except for the business-specific sentence and greeting. Verify the website claim and business details before sending.
