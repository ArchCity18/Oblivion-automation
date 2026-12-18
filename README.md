# Oblivion Automation

Marketing site for Oblivion Automation, an Accra-based AI automation studio
helping small service teams reply to customer enquiries faster — with helpful
first replies, clear handoffs, and human approval where it matters.

> Reply to the next customer, while you're with this one.

## What the site includes

- A clearly labelled sample-enquiry demo for clinics, logistics/dispatch, and
  real estate. The demo uses example rules on the page; it is not connected to
  live AI, WhatsApp, a CRM, or a calendar, and nothing typed there is sent or
  saved.
- Five service offers: customer enquiry automation, lead capture &
  qualification, appointment scheduling, administrative workflow automation,
  and AI-assisted business operations.
- Pricing plans quoted after scoping, FAQ, founder section, and a
  WhatsApp/email intake form that prepares a draft message. The form does not
  send or store details by itself.

## Tech

- React 19 + TypeScript + Vite
- Three.js decorative hero (skipped on small screens, reduced-motion, and
  Data Saver)

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content

Business content lives in `src/siteContent.ts`: contact email, WhatsApp
number, pricing plans, founder details, proof, and FAQ. Keep claims honest —
no invented pricing, testimonials, or client results. The proof section stays
hidden until there is a real walkthrough, pilot note, or customer quote.

## Deploy

Deployed on Vercel from the `main` branch. Build command: `npm run build`.
Output directory: `dist`.
