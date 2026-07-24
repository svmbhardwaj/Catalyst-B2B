# Catalyst B2B

<p align="center">
  <strong>Production-ready enterprise B2B landing platform built with Next.js.</strong><br/>
  Designed for scalable lead generation, modern marketing workflows, and maintainable full-stack architecture.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript" />
  <img src="https://img.shields.io/badge/TailwindCSS-4-38BDF8?logo=tailwindcss" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb" />
  <img src="https://img.shields.io/badge/Validation-Zod-3E67B1" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

---

# Table of Contents

- [Overview](#overview)
- [Objectives](#objectives)
- [Core Features](#core-features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Repository Structure](#repository-structure)
- [Data Flow](#data-flow)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [API Overview](#api-overview)
- [Validation Strategy](#validation-strategy)
- [Deployment](#deployment)
- [Testing](#testing)
- [Security](#security)
- [AI Usage Transparency](#ai-usage-transparency)
- [Scalability Roadmap](#scalability-roadmap)
- [Engineering Principles](#engineering-principles)
- [Contributing](#contributing)
- [Maintenance](#maintenance)
- [License](#license)

---

# Overview

**Catalyst B2B** is a production-ready enterprise landing platform built with **Next.js App Router**.

Unlike traditional marketing landing pages, the project is architected as a scalable application capable of supporting long-term business growth, lead generation, authentication workflows, content pages, and enterprise integrations.

The architecture emphasizes:

- Scalable component composition
- Strict separation of concerns
- Reusable UI primitives
- Schema-first validation
- Predictable request handling
- Production-grade maintainability

Rather than optimizing only for rapid development, Catalyst B2B is designed to remain maintainable as both the engineering team and feature set grow.

---

# Objectives

The architecture is guided by several engineering goals:

- Deliver excellent first-load performance through Server Components and optimized rendering.
- Maintain strict type safety across client and server.
- Keep business logic isolated from presentation.
- Validate every request before persistence.
- Support long-term feature growth without architectural rewrites.
- Keep deployment deterministic across local, preview, and production environments.
- Encourage modular development through reusable components and shared utilities.

---

# Core Features

### Enterprise Landing Experience

- Responsive landing pages
- Modular marketing sections
- Reusable UI components
- SEO-friendly architecture
- Mobile-first design

### Lead Generation

- Demo request forms
- Contact forms
- Newsletter subscription
- Lead capture pipeline

### Authentication

- Registration
- Login
- Logout
- Forgot Password
- Reset Password
- User session endpoints

### Content

- Blog routing
- Documentation pages
- Resource center
- Pricing
- Terms & Conditions
- Privacy Policy
- Security pages

### Backend

- REST API routes
- MongoDB persistence
- Shared validation
- Health monitoring endpoint

---

# Technology Stack

| Technology | Purpose |
|------------|---------|
| **Next.js (App Router)** | Server Components, routing, rendering |
| **TypeScript** | End-to-end type safety |
| **Tailwind CSS** | Utility-first styling |
| **MongoDB** | Data persistence |
| **Mongoose** | ODM & schema management |
| **Zod** | Runtime validation |
| **React Hook Form** | Form state management |
| **ESLint** | Code quality |

---

# Architecture

The application follows a layered architecture where each layer owns a single responsibility.

```text
Browser
      │
      ▼
Client Components
      │
      ▼
Custom Hooks
      │
      ▼
API Routes
      │
      ▼
Zod Validation
      │
      ▼
Business Logic
      │
      ▼
Mongoose Models
      │
      ▼
MongoDB
```

### UI Layer

Responsible for:

- Rendering
- User interaction
- Accessibility
- Responsive layouts

Contains no business or persistence logic.

### Hooks Layer

Responsible for:

- Form orchestration
- Reusable state management
- API communication
- Client-side behavior

### API Layer

Responsible for:

- Request handling
- Authentication
- Validation
- Business orchestration
- Response formatting

### Validation Layer

Incoming payloads are validated before any business logic executes.

Validation occurs across:

- Client
- Server
- Database

### Persistence Layer

MongoDB and Mongoose handle:

- Lead storage
- User records
- Schema enforcement
- Future scalability

---

# Repository Structure

```text
src/
│
├── app/
│   ├── api/
│   │   ├── auth/
│   │   ├── blog/
│   │   ├── contact/
│   │   ├── demo/
│   │   ├── health/
│   │   ├── lead/
│   │   └── newsletter/
│   │
│   ├── auth/
│   ├── blog/
│   ├── contact/
│   ├── demo/
│   ├── docs/
│   ├── integrations/
│   ├── pricing/
│   ├── privacy/
│   ├── resources/
│   ├── security/
│   ├── success/
│   ├── terms/
│   └── watch/
│
├── components/
│   ├── layout/
│   ├── sections/
│   └── ui/
│
├── constants/
├── hooks/
├── lib/
├── models/
├── types/
└── validators/
```

The repository intentionally separates presentation, state management, validation, persistence, and infrastructure to maximize maintainability and scalability.

---

# Data Flow

A standard lead submission follows this pipeline:

```text
User
   │
   ▼
React Hook Form
   │
   ▼
Client Validation
   │
   ▼
Next.js API Route
   │
   ▼
Zod Validation
   │
   ▼
Business Logic
   │
   ▼
MongoDB
   │
   ▼
JSON Response
   │
   ▼
Updated UI
```

Validation exists at multiple boundaries to maximize reliability and data integrity.

---

# Getting Started

## Prerequisites

- Node.js 20+
- npm 10+
- MongoDB Atlas (or local MongoDB)

## Clone the Repository

```bash
git clone https://github.com/<your-org>/catalyst-b2b.git

cd catalyst-b2b
```

## Install Dependencies

```bash
npm install
```

## Configure Environment

Create a `.env.local` file:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/database

JWT_SECRET=replace-with-a-secure-secret

NEXT_PUBLIC_SITE_URL=http://localhost:3000

NEXT_PUBLIC_APP_NAME=Catalyst B2B

NODE_ENV=development
```

## Run the Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

# Environment Variables

| Variable | Required | Description |
|-----------|----------|-------------|
| `MONGODB_URI` | ✅ | MongoDB connection string |
| `JWT_SECRET` | ✅ | Authentication signing secret |
| `NEXT_PUBLIC_SITE_URL` | ✅ | Canonical application URL |
| `NEXT_PUBLIC_APP_NAME` | Optional | Public application name |
| `NODE_ENV` | Managed | Runtime environment |

**Production Recommendations**

- Use MongoDB Atlas.
- Generate a strong JWT secret.
- Store secrets only in deployment environments.
- Never commit sensitive credentials.

---

# Available Scripts

| Command | Description |
|----------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |

---

# API Overview

## Utility Routes

| Method | Route | Description |
|---------|-------|-------------|
| GET | `/api/health` | Health check endpoint |

## Lead Capture

| Method | Route |
|---------|-------|
| POST | `/api/contact` |
| POST | `/api/demo` |
| POST | `/api/lead` |
| POST | `/api/newsletter` |

## Authentication

| Method | Route |
|---------|-------|
| POST | `/api/auth/register` |
| POST | `/api/auth/login` |
| POST | `/api/auth/logout` |
| GET | `/api/auth/me` |
| POST | `/api/auth/forgot-password` |
| POST | `/api/auth/reset-password` |

---

# Validation Strategy

Validation is intentionally layered.

### Client

- Immediate feedback
- Better user experience
- Reduced unnecessary network requests

### Server

- Authoritative validation
- Request sanitization
- Security boundary

### Database

- Schema integrity
- Persistent constraints

Every payload must successfully pass all validation layers before being persisted.

---

# Deployment

Catalyst B2B is deployment-ready for platforms supporting Next.js, including **Vercel**.

Deployment checklist:

- Configure environment variables.
- Verify MongoDB connectivity.
- Run a production build locally.
- Deploy.
- Execute health checks.
- Verify authentication flows.
- Verify lead submission workflows.

---

# Testing

Recommended testing strategy:

### Unit Tests

- Validation schemas
- Utility functions
- Custom hooks

### Integration Tests

- API routes
- Database integration
- Authentication

### End-to-End Tests

Using Playwright:

- Landing pages
- Lead capture
- Contact forms
- Authentication
- Blog routing

---

# Security

Production recommendations:

- Never expose secrets.
- Validate all user input.
- Use secure cookies.
- Store credentials in environment variables.
- Protect sensitive API routes.
- Add rate limiting.
- Monitor abuse attempts.
- Rotate secrets periodically.

---

# AI Usage Transparency

AI was used as an engineering productivity tool—not as a replacement for engineering judgment.

| Area | AI Assistance | Manual Engineering |
|------|---------------|-------------------|
| Boilerplate generation | Initial scaffolding | Architecture & implementation |
| Validation schemas | Initial drafts | Final schema design |
| API structure | Route scaffolding | Business logic & security |
| UI scaffolding | Layout assistance | Responsive implementation |
| State wiring | Initial hook generation | Behavior refinement |
| Database utilities | Initial patterns | Production hardening |

Final architecture, engineering decisions, validation, testing, and production readiness remained under manual ownership.

---

# Scalability Roadmap

Future enterprise enhancements include:

- API rate limiting middleware
- Redis caching
- Feature flags
- Queue-based background jobs
- CRM integrations
- Email automation
- Webhook infrastructure
- Role-based dashboards
- GitHub Actions CI/CD
- Playwright automation
- Observability and metrics
- Distributed logging
- OpenTelemetry support

---

# Engineering Principles

Catalyst B2B is built around a few enduring engineering principles:

- Composition over duplication
- Separation of concerns
- Validate early, persist late
- Small reusable components
- Explicit server boundaries
- Type-safe interfaces
- Predictable request flow
- Production-first mindset
- Maintainability over complexity

---

# Contributing

When contributing:

- Keep pull requests focused.
- Preserve architectural boundaries.
- Write maintainable code.
- Update documentation alongside implementation.
- Add tests for behavioral changes.
- Avoid introducing business logic into UI components.

---

# Maintenance

This repository is intended to evolve as a production application.

Whenever request contracts, infrastructure, persistence, or deployment behavior changes:

- Update documentation
- Update validation schemas
- Update environment definitions
- Update tests
- Review deployment configuration

Keeping documentation synchronized with implementation ensures the project remains understandable, deployable, and maintainable over time.

---

# License

This project is licensed under the **MIT License**.

---

<p align="center">
Built with ❤️ using Next.js, TypeScript, Tailwind CSS, MongoDB, and modern full-stack engineering practices.
</p>