# Barista Cafe — बरिस्ता कैफे ☕
**Premium Coffee Shop Website · Shahpura, Bhopal**

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS (custom espresso/gold theme)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Playfair Display + Poppins (via Google Fonts)

---

## Project Structure

```
barista-cafe/
├── app/
│   ├── layout.tsx           # Root layout · SEO meta · font imports
│   ├── page.tsx             # Page assembly — all sections in order
│   └── globals.css          # Global styles, grain, gold divider, card-lift
├── components/
│   ├── Navbar.tsx           # Sticky transparent→solid nav + mobile drawer
│   ├── Footer.tsx           # Simple footer
│   ├── FloatingActions.tsx  # Mobile bottom FABs: Call / Navigate / Reserve / Order
│   └── sections/
│       ├── HeroSection.tsx      # Full-screen hero with Framer Motion entrance
│       ├── AboutSection.tsx     # Story + 4 pillars + image collage
│       ├── MenuSection.tsx      # Tabbed menu (6 categories, 36 items, veg dots)
│       ├── GallerySection.tsx   # Filterable photo grid with hover zoom
│       ├── ReviewsSection.tsx   # 6 review cards with slide-in animation
│       ├── LocationSection.tsx  # Google Maps embed + address + CTA
│       └── ContactSection.tsx   # Phone, hours, socials (Instagram, Zomato, GMaps)
├── lib/
│   └── data.ts              # ← All business data, menu, reviews, gallery (edit here)
├── tailwind.config.ts       # Custom color palette: espresso/coffee/latte/gold
└── package.json
```

---

## Getting Started

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## Customisation Guide

### 1. Update business info
Edit **`lib/data.ts`**:
- Change `SITE.phone` to real phone number
- Update `SITE.hours` for accurate opening times
- Update `SITE.address.embedUrl` with actual Google Maps embed URL
- Update `SITE.social.*` with real Instagram / Zomato links

### 2. Add your real cafe images
Replace the Unsplash URLs in `lib/data.ts` under `GALLERY` with:
```ts
{ src: "/images/your-photo.jpg", label: "...", cat: "coffee" }
```
Place images in the `/public/images/` folder.

### 3. Hero background
In `components/sections/HeroSection.tsx`, replace the `url('...')` in the background style with your own image path.

### 4. Menu images
Each `MenuSection` in `lib/data.ts` has an `image` field — replace with real food photos.

---

## SEO
- Title: *Barista Cafe Shahpura Bhopal | Best Coffee Shop in Bhopal*
- Open Graph + Twitter Card meta tags included
- Schema-ready structure

## Color Palette
| Token      | Hex       | Usage            |
|------------|-----------|------------------|
| `espresso` | `#2A1A16` | Primary dark bg  |
| `coffee`   | `#4B2E2B` | Cards, nav       |
| `latte`    | `#F5E6D3` | Light bg, text   |
| `gold`     | `#C9A227` | Accents, CTAs    |
| `warm`     | `#8B5E52` | Body text        |
