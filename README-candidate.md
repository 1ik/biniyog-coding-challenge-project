## Dhaka Stock Exchange Explorer – Candidate Coding Challenge

Welcome! This challenge is built around a real mini-product:

- A **NestJS backend** that scrapes share information from the **Dhaka Stock Exchange (DSE)** website and exposes it via APIs.
- A **Next.js frontend** that uses **TanStack Query** and **Radix UI-based components** to render a table of DSE shares.

Your mission is to **understand, improve, and extend** this system – including designing new APIs, enhancing the UI/UX, and creating a **paid/premium feature** powered by **SSLCommerz**.

---

## What You’ll Be Building

You are given:

- An existing **DSE scraper + backend API**.
- A **frontend app** that shows the scraped data in a table.
- A set of **architecture guidelines** in `/docs` that you must follow.

Your job is to:

- Explore the **DSE website**, this **codebase**, and the **Radix UI component catalog**.
- **Redesign and enhance** the API and data model where you think it makes sense.
- **Build new frontend features and flows** on top of the existing UI.
- **Design and implement a paid/premium feature** using **SSLCommerz** (sandbox credentials will be provided separately).
- Use any extra tools or **LLMs** you like – just note where they helped.

You have a lot of freedom: you can add new endpoints, restructure modules, introduce new libraries, and evolve the UX – as long as you stay consistent with the architecture principles in `/docs`.

---

## System Overview

At a high level, the system looks like this:

- The **backend** scrapes data from the **DSE** website and exposes it via REST APIs.
- The **frontend** calls those APIs with **TanStack Query** and renders UI using **Radix UI-based components**.
- A new **premium feature** should sit on top of this, protected by a **payment flow** using **SSLCommerz**.

```mermaid
flowchart LR
  dseSite["Dhaka Stock Exchange Website"]
  backend["Backend API (Scraper + Services)"]
  db["Data Store (DB / cache)"]
  frontend["Frontend App (Next.js + Radix UI)"]
  premiumFeature["Premium Feature (Paid)"]
  sslcommerz["SSLCommerz Payment Gateway"]
  user["User"]

  user --> frontend
  frontend --> backend
  backend --> dseSite
  backend --> db
  db --> backend
  backend --> frontend

  frontend --> premiumFeature
  premiumFeature --> sslcommerz
  sslcommerz --> premiumFeature
  premiumFeature --> frontend
```

Your enhancements should fit naturally into this flow.

---

## Tech Stack & Project Layout

- **Frontend**
  - `apps/frontend` – **Next.js** application
  - Uses **TanStack Query** for all API calls
  - Uses **Radix UI-based** components (see `/docs/frontend/components.md`)

- **Backend**
  - `apps/backend` – **NestJS** application
  - **Module-based** organization with controllers, services, DTOs
  - Uses **DTO validation** and a **service layer** for business logic

- **Architecture Docs**
  - `docs/README.md` – main architecture guide (**start here**)
  - `docs/frontend` – frontend patterns (API client, components, state, patterns, examples)
  - `docs/backend` – backend patterns (modules, services, controllers, DTOs & validation)

> **Important:** The architecture rules in `/docs` are **mandatory**. When you extend or refactor, please follow the patterns and examples there.

---

## Setup & Running the Project

### 1. Prerequisites

- Node.js >= 18.0.0  
- `pnpm` >= 8.0.0  
- Docker & Docker Compose (for the backend MySQL database)

### 2. Clone & Install

From the project root:

```bash
pnpm install
```

### 3. Environment Variables

#### Frontend (`apps/frontend`)

Create `apps/frontend/.env.local`:

```bash
cp apps/frontend/.env.example apps/frontend/.env.local
```

At minimum, you should define:

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

You can add additional env vars as needed for your features.

#### Backend (`apps/backend`)

From `apps/backend`:

```bash
cp .env.example .env
```

The `.env` file should contain at least:

```bash
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=biniyog
DB_PASSWORD=biniyog_password
DB_DATABASE=biniyog
```

We will provide **SSLCommerz sandbox credentials** separately. Please place them in appropriate env vars (for example):

```bash
SSLCZ_STORE_ID=your_sandbox_store_id
SSLCZ_STORE_PASSWD=your_sandbox_store_password
SSLCZ_SANDBOX_MODE=true
```

You are free to choose the exact variable names, but document them clearly.

### 4. Start Services

From the project root:

```bash
# Start MySQL (backend dependency)
docker-compose up -d mysql

# Run both frontend and backend in development mode
pnpm dev

# Or run them separately:
pnpm dev:frontend   # Frontend on http://localhost:3000
pnpm dev:backend    # Backend on http://localhost:3001
```

### 5. Build (Optional)

```bash
# Build all packages
pnpm build

# Or build individual apps
pnpm build:frontend
pnpm build:backend
```

---

## Your Tasks

Think of this as a small greenfield + refactor project. You are not just “adding endpoints”; you’re designing how you think this should work.

### A. Understand & Improve the Existing System

Spend some time exploring:

- The **DSE website** to see what data is available and how it is organized.
- The **backend**:
  - Modules, controllers, and services (especially the DSE-related ones).
  - DTOs and validation.
  - How scraping and API responses are structured today.
- The **frontend**:
  - How `TanStack Query` is used to call the backend.
  - Existing components (especially the DSE shares table).
  - UI patterns for loading, error, and empty states.

Based on your understanding, make **improvements** where you see value. For example (these are examples, not requirements):

- **API design improvements**
  - Better filtering, pagination, sorting, or search.
  - Additional endpoints (e.g. per-company details, sectors, aggregates).
- **Performance & robustness**
  - Caching strategies.
  - More efficient scraping.
  - Better error handling and timeouts.
- **Data modeling**
  - Clearer DTOs and response shapes.
  - Normalized structures that are easy for the frontend to use.

Explain your main changes briefly in the README or a small `NOTES.md`.

### B. Design & Build New Features (Including a Paid Feature)

Now build on top of the system. Choose **1–3 meaningful enhancements** that showcase how you think about product and engineering. Some ideas (feel free to ignore and invent your own):

- **New visualizations or dashboards**
  - Top gainers/losers.
  - Sector-based summaries.
  - Market overview cards.
- **Advanced interactions**
  - Filtering and sorting controls with URL-based state (so views are shareable).
  - Comparisons between companies.
  - Watchlists or saved views.
- **Detail experiences**
  - A dedicated page for a company, with richer information and charts.

#### Paid / Premium Feature (SSLCommerz)

Design and implement a **premium feature** that is accessible **only after a successful SSLCommerz payment**.

Some directions you could take (pick one or invent your own):

- Premium analytics dashboards (e.g. historical trends, ratio analysis).
- Export features (CSV/Excel/PDF) for selected companies or watchlists.
- Advanced screeners or alerts.

We are interested in **both** the **technical implementation** and the **product thinking**:

- You can aim for a **fully working integration** with SSLCommerz sandbox.
- If time is limited, you may implement a **clear, well-documented stubbed flow** (e.g. mocked payment success, with the real integration designed and documented).

Please be explicit in your README about:

- What is fully implemented.
- What is mocked or partially implemented.
- How you would extend it with more time.

---

## Expectations & Evaluation Criteria

We’re not grading you on how many features you ship, but on **how you think and build**.

We will look at:

- **API & System Design**
  - Is the API coherent, consistent, and easy to extend?
  - Are modules, services, and controllers well-structured?
- **Code Quality & Architecture**
  - Does the code follow the patterns in `/docs`?
  - Is business logic in services, with DTOs and validation for inputs?
  - Are frontend components composed using the existing Radix UI-based library?
- **Frontend UX & UI**
  - Clear, user-friendly flows.
  - Good handling of loading, error, and empty states.
  - Thoughtful use of Radix UI components and patterns.
- **Premium Feature & Payment Flow**
  - Is the paid feature well-defined and valuable?
  - Is the SSLCommerz integration or design robust and secure in principle?
- **Documentation & Communication**
  - Short descriptions of what you changed and why.
  - Clear instructions for how to run and try your features.
- **Creativity & Reasoning**
  - Interesting ideas and trade-offs.
  - Thoughtful use of new tools or libraries where they make sense.

---

## Using External Tools & LLMs

You are **welcome and encouraged** to use any LLMs or external tools that help you:

- Generating boilerplate.
- Exploring the docs and codebase.
- Brainstorming feature ideas.

If an LLM contributed significantly to a design or piece of code, it’s helpful (but optional) to mention that briefly in your notes.

---

## How to Deliver Your Work

You can deliver your solution in any of these ways (we will specify which we prefer when we send you the challenge):

- Push your changes to a **public Git repository** and share the link.
- Invite us to a **private repository**.
- Or send us a **zip archive** of the project.

Please include:

- This `README-candidate.md` updated with:
  - A short section summarizing **what you built**.
  - Any **known limitations**.
  - Anything you would do **next** with more time.
- Any additional notes (`NOTES.md` or similar) if you want to go deeper on your decisions.

---

## Communication & Questions

We **expect and encourage** questions. If anything is unclear – requirements, constraints, or technical details – please reach out.

You can contact us via:

- Email
- Slack
- WhatsApp
- Discord

We’ll share the specific contact details and preferred channel when we send you this challenge.  

As in real projects, good communication is part of the process – feel free to clarify, propose ideas, and check assumptions.


