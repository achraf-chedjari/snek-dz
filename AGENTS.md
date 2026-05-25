# SNEK DZ Landing Page — AGENTS.md

## Project status
Built with Next.js 16 + TypeScript + Tailwind v4 + Framer Motion.

## Stack
- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** with `@theme` custom properties
- **Framer Motion** (scroll animations)
- **Tajawal** font via `next/font/google` (Arabic + Latin)
- i18n via React Context + JSON files (`src/i18n/{ar,en}.json`)

## Project structure
```
src/
├── app/
│   ├── layout.tsx          ← wraps LangProvider, Navbar, WhatsAppButton, Footer
│   ├── page.tsx            ← Hero → Menu → Gallery → Delivery → Contact
│   └── globals.css         ← Tailwind + @theme variables
├── components/
│   ├── Navbar.tsx           ← sticky, transparent→solid, mobile hamburger, language toggle
│   ├── Hero.tsx             ← full-viewport, video background, dark overlay, WhatsApp CTA
│   ├── Menu.tsx             ← 6-item card grid (burger, shawarma, fries, chicken, sandwich, drinks)
│   ├── Gallery.tsx          ← 3-photo masonry grid (uses pexels + logo)
│   ├── Delivery.tsx         ← delivery info card + Google Maps iframe (Beni Haoua)
│   ├── Contact.tsx          ← 3-card grid (phone, WhatsApp, location)
│   ├── WhatsAppButton.tsx   ← floating green button bottom-right
│   └── Footer.tsx           ← dark footer with logo, socials, copyright
├── i18n/
│   ├── ar.json
│   └── en.json
└── lib/
    └── LanguageContext.tsx  ← useState for "ar" | "en", provides t() + toggleLang + dir
```

## Business info
- **Name:** SNEK DZ
- **Tagline:** خفيف وظريف (Light & Fun)
- **Location:** بني حواء، الجزائر (Beni Haoua, Algeria)
- **Phone/WhatsApp:** +213 795 12 00 13
- **Menu:** برغر، شاورما، بطاطس، دجاج مقلي، ساندويش، مشروبات
- **Order link:** WhatsApp direct chat

## Key conventions
- All user-facing strings in `src/i18n/{ar,en}.json` — never hardcode text
- `LangProvider` wraps layout; `useLang()` gives `{ t, lang, dir, toggleLang }`
- Components use `dir` prop from `useLang()` for RTL alignment
- Language defaults to Arabic on load

## Source assets
- `public/images/logo.svg` — brand logo (navbar, hero, footer, gallery)
- `public/images/hero-video.mp4` — hero background video
- `public/images/pexels-fatema.jpg` — hero poster + gallery
- `public/images/pexels-diamond.jpg` — gallery
- `PHOTO/` and `VIDEO.txt` are source originals (not used at runtime)

## Dev commands
```powershell
npm run dev          # dev server (http://localhost:3000)
npm run build        # production build
npm run lint         # eslint
```

## Design notes
- Mobile-first responsive (Tailwind breakpoints)
- Smooth scroll (`scroll-behavior: smooth` on html)
- Lazy-load images (native `loading="lazy"` on gallery images)
- Color palette: orange-500 primary, stone-50 bg, zinc-900 dark
- WhatsApp CTA button fixed bottom-right on all pages
- External links open in new tab with `noopener noreferrer`
