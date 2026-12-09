# Finance Platform

An AI-powered personal finance management web app built with Next.js. It helps users track accounts and transactions, manage budgets, scan receipts with AI, and receive automated insights and alerts.

**Live Demo:** https://finance-app-v3rc.vercel.app/

## Features

- **Authentication & user management** – Secure sign-in/sign-up and protected routes using Clerk.
- **Dashboard overview** – View account summaries, recent activity, and spending insights in one place.
- **Multi-account management** – Create and manage multiple accounts (e.g., Current, Savings), set a default account, and track balances.
- **Transaction management** – Add, edit, view, and delete transactions with support for income/expense types, categories, dates, and descriptions.
- **Bulk actions** – Delete multiple transactions at once with automatic account balance adjustments.
- **Recurring transactions** – Configure recurring transactions (daily, weekly, monthly, yearly); scheduled jobs process due transactions automatically.
- **Budget tracking** – Set a monthly budget and monitor spending progress against it.
- **Budget alert emails** – Automated checks notify users when budget usage crosses a configured threshold.
- **AI receipt scanning** – Upload a receipt image and extract transaction details (amount, date, merchant, category, description) using Google Gemini.
- **Monthly financial reports** – Scheduled background jobs generate monthly stats and AI-powered insights, then email a report to the user.
- **Charts & analytics** – Visual transaction overview using interactive charts.
- **Rate limiting & security** – Arcjet integration for bot detection, shielding, and request rate limiting on sensitive actions.
- **Responsive UI** – Modern, responsive interface built with Tailwind CSS and shadcn/ui components.

## Tech Stack

**Frontend**
- Next.js (App Router)
- React
- Tailwind CSS
- shadcn/ui + Radix UI
- Lucide React icons
- Recharts
- React Hook Form + Zod
- Sonner (toasts)

**Backend / App Layer**
- Next.js Server Actions & Route Handlers
- Clerk (authentication)
- Prisma ORM
- PostgreSQL
- Inngest (background jobs / cron workflows)
- Resend + React Email (transactional emails)
- Google Generative AI (Gemini) for receipt parsing and financial insights
- Arcjet (security, bot protection, rate limiting)

**Tooling**
- ESLint
- PostCSS
- Turbopack (dev)

## Project Structure

```text
app/                 # Next.js App Router pages, layouts, and API routes
  (auth)/            # Authentication pages (Clerk)
  (main)/            # Main application pages (dashboard, account, transaction)
  api/               # API routes (Inngest, seeding)
actions/             # Server actions for accounts, budgets, transactions, email, etc.
components/          # Reusable UI and feature components
  ui/                # shadcn/ui components
data/                # Static data (categories, landing content)
emails/              # React Email templates
hooks/               # Custom React hooks
lib/                 # Utilities, Prisma client, Arcjet, Inngest setup
prisma/              # Prisma schema and migrations
public/              # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm (or pnpm/yarn/bun)
- A PostgreSQL database
- Accounts/keys for the integrated services you plan to use (Clerk, Gemini, Resend, Arcjet, Inngest)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root and add the required variables. Example:

```env
# Database
DATABASE_URL=
DIRECT_URL=

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# AI (Gemini)
GEMINI_API_KEY=

# Email (Resend)
RESEND_API_KEY=

# Arcjet
ARCJET_KEY=

# App / email routing (used by background jobs)
CONTACT_TO_EMAIL=

# Inngest (configure as needed for your environment)
INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=
```

> Note: Only configure the variables required for the features you are running. Some names/values may vary depending on your deployment setup.

### 3. Set up the database

Generate the Prisma client and apply migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

For local development, you can also use:

```bash
npx prisma migrate dev
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` – Start the Next.js development server (Turbopack).
- `npm run build` – Create a production build.
- `npm run start` – Start the production server.
- `npm run lint` – Run lint checks.
- `npm run email` – Start the React Email development server.

## Background Jobs (Inngest)

This project uses Inngest for scheduled and event-driven workflows, including:

- Processing recurring transactions
- Generating monthly financial reports
- Sending budget alert notifications

When running locally, make sure your Inngest setup is configured and the app's Inngest endpoint (`/api/inngest`) is accessible to the Inngest dev server/platform.

## Deployment

The app can be deployed on platforms that support Next.js (e.g., Vercel). Before deploying:

1. Configure all required environment variables.
2. Provision a PostgreSQL database and run Prisma migrations.
3. Configure Clerk, Resend, Arcjet, Gemini, and Inngest credentials for the target environment.

## Notes

- This repository contains application-specific logic and integrations; review and update environment/configuration values before using it in production.
- The landing page and some UI copy may include placeholder/demo content.
