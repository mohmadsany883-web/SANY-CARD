# SANY CARD — starter project

This is a backend-ready starter, not a deployed or production-ready store.

## Included
- Supabase database schema for categories, products, currencies, exchange rates, payment methods, orders, order items, digital codes, coupons and profiles.
- Row Level Security (RLS) policies: public catalog reads; customer-owned orders; admin-only management.
- Environment variable template.
- Minimal Next.js landing page.

## What is still required before going live
1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Configure Supabase Auth and set the first administrator securely using the documented admin setup steps in the SQL file.
3. Add the Supabase URL and anon key to `.env.local`.
4. Deploy the app to a hosting provider and configure the production environment variables.
5. Configure and test payment procedures. Sham Cash and Syriatel Cash are manual-review methods in this starter; no official API verification is included.
6. Add real products, codes and accurate prices. Never upload real codes until server-side delivery and access controls have been implemented and tested.

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```

The landing page works without credentials. Database-backed pages and checkout are intentionally not represented as operational until backend integration is completed.
