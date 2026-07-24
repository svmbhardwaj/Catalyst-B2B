# Accredian Enterprise — Landing Page Clone

<p align="center">
  <strong>A responsive, component-driven recreation of the Accredian Enterprise landing page, built with Next.js.</strong><br/>
  Submitted for the Full Stack Developer Intern assignment.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-38BDF8?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

**Live Demo:** [https://catalyst-b2-b.vercel.app/](#) &nbsp;•&nbsp; **Repo:** [https://github.com/svmbhardwaj/Catalyst-B2B.git](#)

---

## Table of Contents

- [Overview](#overview)
- [Reference & Scope](#reference--scope)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Lead Capture (Bonus)](#lead-capture-bonus)
- [Approach](#approach)
- [Responsive Design Notes](#responsive-design-notes)
- [AI Usage Transparency](#ai-usage-transparency)
- [What I'd Improve With More Time](#what-id-improve-with-more-time)
- [Deployment](#deployment)
- [License](#license)

---

## Overview

This project is a **partial clone** of [Accredian Enterprise](https://enterprise.accredian.com/), built as part of a Full Stack Developer Intern assignment. The goal was not pixel-perfect replication, but to demonstrate:

- Clean component architecture in Next.js (App Router)
- Responsive, mobile-first UI implementation
- Reusable, composable sections rather than one large page file
- A working (mock or real) API integration for lead capture
- Judgment in deciding what to build, what to simplify, and what to skip in a 48-hour window

## Reference & Scope

**Reference site:** https://enterprise.accredian.com/

**In scope (built):**
- Navigation bar with responsive mobile menu
- Hero section
- Key landing sections (e.g. offerings/programs, value propositions, testimonials/logos, CTA band — *update this list to match what you actually built*)
- Footer with site links
- Smooth in-page navigation (anchor links / scroll behavior)
- Lead capture form wired to a Next.js API route

**Explicitly out of scope:**
- Full authentication system
- Database-backed content management
- Every sub-page of the original site (blog, docs, resources, etc.)
- Pixel-perfect visual parity — structure and clarity were prioritized over exact spacing/asset matching, per the assignment notes

> ⚠️ Edit the two lists above to precisely reflect the sections you implemented before submitting — accuracy here matters more than length.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js (App Router)** | Routing, layouts, rendering |
| **TypeScript** | Type safety across components |
| **Tailwind CSS** | Styling and responsive layout |
| **React Hook Form + Zod** *(if used)* | Lead form state + validation |
| **Next.js API Routes** | Mock/real backend for form submission |
| **Vercel** | Deployment |

*(Trim or adjust this table to match your actual `package.json` — don't list libraries you didn't end up using.)*

## Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── lead/            # API route handling form submissions
│   ├── layout.tsx
│   └── page.tsx              # Composes all landing sections
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── Offerings.tsx
│   │   ├── Testimonials.tsx
│   │   └── CTABand.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Card.tsx
│       └── LeadForm.tsx
│
├── lib/                       # Helpers (form submission, constants)
└── types/                     # Shared TypeScript types
```

Each landing page section is its own component under `components/sections`, composed together in `app/page.tsx`. This keeps the page itself readable and makes individual sections easy to review, test, or reorder.

## Getting Started

### Prerequisites
- Node.js 20+
- npm 10+

### Setup

```bash
git clone https://github.com/<your-username>/accredian-enterprise-clone.git
cd accredian-enterprise-clone
npm install
```

Create a `.env.local` file (see [Environment Variables](#environment-variables)), then:

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Environment Variables

| Variable | Required | Description |
|-----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical URL, used for metadata |
| `LEAD_API_ENDPOINT` | Only if using an external form backend | Where lead submissions are forwarded |

If the lead form only logs to a local API route (no external service), this section can be simplified to note that no environment variables are required to run the project.

## Available Scripts

| Command | Description |
|----------|-------------|
| `npm run dev` | Start local development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Lead Capture (Bonus)

A lead capture form (name, email, company, message — *adjust to your fields*) is included as the bonus requirement. On submit:

1. Client-side validation runs via React Hook Form + Zod (or plain controlled inputs, if that's what you used).
2. The form posts to `/api/lead`, a Next.js API route.
3. The route currently **[logs the submission / stores it in-memory / writes to a mock JSON store — pick the accurate one]**. It's structured so swapping in a real database or CRM webhook later is a small, contained change.

## Approach

Given the 48-hour scope, the priority order was:

1. **Structure first** — get the section layout and navigation right before polishing visuals.
2. **Component reusability** — build `Button`, `Card`, and layout primitives once, reuse across sections, rather than one-off styled blocks per section.
3. **Responsiveness** — mobile-first Tailwind classes, tested at common breakpoints (mobile, tablet, desktop) rather than only the default desktop viewport.
4. **Lead form last** — treated as the bonus it is, added once the core landing page was stable.

Design fidelity to the reference site was treated as a guide, not a spec — per the assignment notes, clarity and structure were prioritized over exact visual matching.

## Responsive Design Notes

- Layout uses Tailwind's responsive utilities (`sm:`, `md:`, `lg:`) throughout rather than fixed pixel breakpoints.
- The navigation collapses into a mobile menu below the `md` breakpoint.
- Images and section paddings scale down on smaller viewports rather than being cropped.

## AI Usage Transparency

AI tools (Claude) were used as part of the development process, in line with the assignment's expectations. Being specific here is more valuable to reviewers than a vague "AI helped throughout."

| Area | Where AI Helped | What I Changed or Verified Manually |
|------|------------------|--------------------------------------|
| Initial component scaffolding | Generated starting boilerplate for sections (Hero, Navbar, Footer) | Rewrote content, adjusted layout to match reference site's actual structure |
| Tailwind styling | Suggested utility class combinations for spacing/typography | Adjusted breakpoints by hand after testing on real devices/DevTools |
| Form validation logic | Drafted initial Zod schema / validation rules | Reviewed edge cases, adjusted required fields |
| API route boilerplate | Generated the basic Next.js route handler shape | Wrote the actual handling/storage logic and error responses myself |
| README structure | Used AI to help organize and draft this document | Edited scope, tech stack, and approach sections to match what was actually built |

**Honest note:** Fill in this table with what genuinely happened during your build — reviewers are explicitly evaluating "effective use of AI tools," which means showing judgment about *what you kept vs. changed*, not just listing tool names.

## What I'd Improve With More Time

- Add automated tests (component tests for sections, an integration test for the lead form submission path)
- Replace the mock lead-storage with a real database or CRM webhook integration
- Add basic analytics/event tracking on CTA clicks
- Improve accessibility (focus states, ARIA labels on the mobile nav toggle, color contrast audit)
- Add a CI check (lint + build) on pull requests before deployment

## Deployment

Deployed on **Vercel**.

```bash
npm run build   # verify a clean production build locally before pushing
```

Deployment checklist:
- [ ] Environment variables configured in Vercel dashboard (if any)
- [ ] Production build passes locally
- [ ] Lead form tested against the deployed API route, not just localhost
- [ ] Mobile nav and responsive breakpoints checked on an actual phone-width viewport

## License

MIT — built as a learning/assignment project referencing the public Accredian Enterprise site for structural inspiration only; no original assets or copy were copied.
