# මධුර කෝකිල | A/L Geography Official Website

**හීන අස්වද්දන්න GEO පන්තිය** — Official educational website for **මධුර කෝකිල (Madura Kokila)**, Sri Lankan Advanced Level Geography teacher (Sinhala Medium), *BSc (Hons) in Geographical Information Science (GIS), University of Peradeniya*.

## Features

- **Custom Geography Brand Identity:** Deep forest green (`#123D32`), emerald (`#16805B`), warm ivory (`#F8F7F2`), charcoal (`#17231F`), and soft gold (`#D6B46A`) with subtle topographic contour textures and Noto Sans Sinhala + Plus Jakarta Sans + Fraunces typography.
- **Responsive Mobile-First Layout:** Optimized for phones, tablets, and desktop screens with smooth scrolling and accessible navigation.
- **Class Schedule & WhatsApp Integration:** Interactive batch filter (`2027 A/L`, `2028 A/L`) and per-class WhatsApp registration buttons with prefilled Sinhala messages (`077 083 8650`).
- **Official Tutes & Student Work Gallery:** Uncropped responsive masonry gallery for student-created mind maps, short notes, and study goals with category filters, click-to-enlarge, keyboard/swipe navigation, zoom inspection, and fullscreen viewing.
- **Genuine Student Reviews & Privacy Protection:** Displays real student feedback screenshots with personal contact names redacted to protect student privacy, alongside the featured Sinhala quote.
- **Social Channels & Floating WhatsApp Button:** Direct links to YouTube and TikTok plus a persistent floating WhatsApp button with subtle pulse animation.
- **SEO & Open Graph Ready:** Configured metadata, structured JSON-LD data, `sitemap.xml`, and `robots.txt`.

## Tech Stack

- **Framework:** Next.js 14 (App Router) with TypeScript
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React + custom brand SVG icons (WhatsApp, YouTube, TikTok, Compass monogram)
- **Images:** Next.js Image Optimization (AVIF/WebP) backed by optimized assets in `public/images/`

## Project Structure

```text
├── public/
│   └── images/
│       ├── teacher/     # Optimized teacher portraits (3)
│       ├── tutes/       # Official tute cover mockups (5)
│       ├── weda/        # Student mind maps, notes & study spaces (11)
│       └── reviews/     # Privacy-protected student review screenshots (5)
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/      # Reusable UI sections & lightbox modal
│   └── data/
│       └── site-data.ts # Centralized teacher, schedule, location & gallery data
├── review/              # Original source review screenshots (preserved)
├── sir/                 # Original source teacher & tute images (preserved)
└── weda/                # Original source student work images (preserved)
```

## Local Setup

Requirements: **Node.js 18.17+** and **npm 9+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build & Checks

```bash
# Type check & lint
npx tsc --noEmit && npm run lint

# Build for production
npm run build

# Run production build locally
npm run start
```

## Deployment on Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep the default **Next.js** framework preset (no database or extra backend required).
4. Optionally set `NEXT_PUBLIC_SITE_URL` to your custom production domain (used for `sitemap.xml`, `robots.txt`, and canonical Open Graph URLs).
5. Click **Deploy**.
# madura
# madura
# madura
# madura
