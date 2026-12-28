# S.M. Jewellers — Madurai

Modern Next.js 16 (App Router, TypeScript, Tailwind CSS v4) storefront for **S.M. Jewellers**, Munichalai Road, Lakshmipuram, Madurai.

## Features
- Live metal rates & showroom info marquee ticker
- Responsive hero showcase carousel using S.M. Jewellers photography
- **Our Collections** pill cards & **The Latest in Luxury** overlapping gallery strip
- Dedicated **`/gallery`** route (filterable by category/metal, search, sort, grid toggle, full-screen lightbox viewer)
- Interactive **Gold Chit Estimator**
- Product quick-view modal with indicative price breakdown
- Direct **WhatsApp** enquiries throughout
- Verified Justdial customer reviews (`4.9/5`) and embedded Madurai showroom map
- **User-Friendly Admin Panel (`/admin`)**:
  - Manage **Daily Metal Rates** (with 1-click 22K/18K/14K auto-calc from 24K)
  - Add/Edit/Delete **Jewellery & Gallery** items with photo uploads (`public/uploads/`) and live price preview
  - Configure **Gold Chit Plans**, **Hero Banners**, **Customer Reviews**, and **Showroom / WhatsApp Details**
  - All changes save to `data/store.json` and immediately update `/` and `/gallery`

## Admin Credentials
Set these environment variables in `.env.local` for production:
```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=your-long-random-secret
```
*(Local development defaults: `admin` / `smjewellers2026`.)*

## Development
```bash
npm install
npm run dev      # Start dev server at http://localhost:3000
npm run check    # Run ESLint + TypeScript check + production build
```
