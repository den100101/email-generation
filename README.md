# Outreach Studio

A small personal tool that generates personalized cold emails for businesses that don't have a website yet. Enter a business name, pick the business type, and copy a ready-to-send email into Gmail with clickable links.

Everything runs in the browser. There is no backend, no AI service and no API key.

## Features

- Generates a personalized subject line, greeting and body for each business
- Business types: Restaurant, Cafe, Hotel, Salon, Dental clinic, Other business
- Optional contact person for a personal greeting
- "Copy for Gmail" keeps the portfolio and LinkedIn links clickable when pasted
- Saves your last 50 businesses in the browser (localStorage) so you can reload them
- Opt-out line included in every email

## Tech Stack

- React
- Vite
- lucide-react (icons)
- Plain CSS

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the project root:

```env
VITE_STORAGE_KEY=outreach-studio-history
VITE_PORTFOLIO=https://denmarkbadeo.vercel.app/
VITE_LINKEDIN=https://www.linkedin.com/in/denmark-badeo-76a092407/
```

All three have fallbacks in the code, so the app still works if they are missing. Variables must start with `VITE_` to be read by Vite. Restart the dev server after changing `.env`.

### 3. Run the app

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
npm run preview
```

## Usage

1. Type the business name (required).
2. Optionally add a contact person. If left blank, the email greets the "[Business] team".
3. Choose the business type.
4. Click
