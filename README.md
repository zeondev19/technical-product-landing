# Technical Product Landing

A polished portfolio demo for a fictional retail kitchen product called **AquaFlow Snap** by **ClearTap Labs**. The site introduces a small faucet aerator replacement unit that helps improve flow control, reduce splash, and make daily kitchen sink use easier.

This is a fictional technical product demo for Upwork portfolio presentation. It does not represent a real client, real brand, or real product.

## Portfolio Purpose

This project shows the ability to build a user-friendly technical product introduction website for retail customers, stores, and distributors. It focuses on clear product explanation, benefit-led copy, product specs, responsive UI, secure lead capture, and Supabase-backed inquiry storage.

## Features

- Premium product landing page with clear technical explanation
- Product overview, benefits, feature breakdown, and product visual
- How-it-works page with installation steps and HTML/CSS flow diagram
- Specs page with technical table and product comparison table
- Retailer page with bulk inquiry form
- Contact page with lead capture form
- Newsletter signup form
- Supabase schema for inquiries and newsletter signups
- Server-side route handlers for public form submissions
- Zod validation, honeypot anti-spam fields, and consent checks
- Password-protected admin dashboard for viewing inquiries
- Responsive layout, mobile navigation, accessible labels, and focus states

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- Zod
- Lucide React icons
- Vercel-ready deployment structure

## Pages Included

- `/` - Home page
- `/product` - Product overview and feature breakdown
- `/how-it-works` - Installation flow and technical explanation
- `/specs` - Specification and comparison tables
- `/retailers` - Retail opportunity and bulk inquiry form
- `/contact` - Product inquiry form
- `/admin` - Password-protected inquiry dashboard

## Supabase Setup

1. Create a new Supabase project.
2. Open the Supabase SQL Editor.
3. Run the SQL in `supabase/schema.sql`.
4. Copy your Supabase project URL, anon key, and service role key.
5. Add the values to your local environment and Vercel project settings.

The schema enables Row Level Security on:

- `product_inquiries`
- `retailer_inquiries`
- `newsletter_signups`

Public browser code does not insert directly into Supabase. Public forms submit to Next.js route handlers, and the route handlers use the server-only service role key.

## Environment Variables

Create `.env.local` for local development using `.env.example` as the template:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
```

Do not commit `.env.local`. Never expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code.

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js, usually:

```bash
http://localhost:3000
```

## Deploy on Vercel

1. Push this project to a Git repository.
2. Create a Supabase project.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Import the repository into Vercel.
5. Add the environment variables in Vercel Project Settings.
6. Deploy.
7. Optionally connect a custom subdomain such as `product-demo.zeondev.site`.

## Screenshot Placeholders

Recommended screenshots for a portfolio case study:

- Home page hero and product visual
- Home page benefits and feature sections
- How-it-works flow diagram
- Specs comparison table
- Retailer inquiry form
- Contact form success or validation state
- Admin dashboard after sample inquiries are inserted
- Mobile navigation and mobile contact form

## Notes

- No payment checkout is included.
- No full ecommerce backend is included.
- No WordPress, Laravel, or PHP is used.
- No personal email, phone number, WhatsApp, Telegram, or off-platform contact details are included.
- Product name, brand, testimonials, specs, and product details are fictional.
