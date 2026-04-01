# 🎬 Doordarshan — Next.js Revamp

A retro-themed streaming platform for India's national broadcaster, built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

---

## 🗂️ File Structure

```
doordarshan/
├── app/
│   ├── layout.tsx              # Root layout (wraps all pages)
│   ├── globals.css             # Global styles + all retro/VHS/CRT effects
│   ├── page.tsx                # 🏠 Homepage
│   ├── live/
│   │   └── page.tsx            # 📺 Live TV (CRT monitor + TV Guide)
│   ├── movies/
│   │   └── page.tsx            # 🎞️ Movies/Archives (VHS cassette grid)
│   ├── shows/
│   │   ├── page.tsx            # Redirects to /shows/malgudi-days
│   │   └── [slug]/
│   │       └── page.tsx        # 🎭 Show Detail (dynamic route)
│   └── about/
│       └── page.tsx            # 📋 About + Contact (scrapbook + letter)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Multi-variant navbar (dark/cream/sepia/charcoal)
│   │   └── Footer.tsx          # Multi-variant footer (dark/sepia/dd)
│   └── ui/                     # (extend with more shared UI components)
│
├── lib/
│   └── data.ts                 # All mock data (shows, channels, episodes, etc.)
│
├── types/
│   └── index.ts                # TypeScript interfaces
│
├── public/assets/              # Place images/icons here
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 📄 Pages Overview

| Route | Page | Design Style |
|-------|------|-------------|
| `/` | Homepage | Navy + Cream, CRT TV hero, live channels grid |
| `/live` | Live TV | Charcoal, wooden TV frame, CRT player, TV Guide |
| `/movies` | Archives | Sepia, VHS cassette cards, film strip reels |
| `/shows/[slug]` | Show Detail | Cream + Gold, retro hero banner, episode list |
| `/about` | About/Contact | Vintage paper, scrapbook photos, official letter |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎨 Design System

### Colors
- `retro-navy` `#051024` — Dark backgrounds
- `retro-maroon` `#800000` — Primary accents
- `retro-gold` `#d4af37` — Gold highlights
- `retro-cream` `#f2eee5` — Warm backgrounds
- `dd-blue` `#0a1931` — Show detail dark
- `sepia-light` `#fdf6e3` — Archives page

### Fonts
- **Merriweather** — Display/headings (Homepage)
- **VT323** — Terminal/digital (Archives, Live TV)
- **Public Sans** — UI body text
- **Special Elite** — Typewriter effect (Archives)
- **Caveat** — Handwritten (About page)
- **Crimson Pro** — Serif official (About page)
- **Courier Prime** — Monospace correspondence

### CSS Utilities (globals.css)
- `.vhs-overlay` `.vhs-bleed` — VHS color bleed effects
- `.crt-overlay` `.crt-screen` — CRT monitor simulation
- `.scanlines` `.scanline` — TV scanline texture
- `.crt-text` — RGB chromatic aberration text
- `.flicker` — CRT flicker animation
- `.wood-grain` — Wood texture background
- `.retro-button-raised` `.retro-button-secondary` — 3D retro buttons
- `.btn-retro` — Press-down button effect
- `.dd-geometric-bg` — Dotted retro pattern
- `.vhs-hover` — VHS effect on hover
- `.scrapbook-tape` — Transparent tape effect
- `.official-stamp` `.official-seal` — Vintage stamp styling

---

## 🔧 Extending

### Add a new show
In `lib/data.ts`, add to the `shows` array:
```ts
{
  id: "7",
  slug: "new-show",
  title: "New Show",
  genre: "Drama",
  year: 1990,
  description: "...",
  coverImage: "https://...",
}
```

The dynamic route `/shows/[slug]` handles it automatically.

### Add a new channel
In `lib/data.ts`, add to `channels`:
```ts
{ id: 6, number: "06", name: "DD Urdu", currentProgram: "Ghazal Evening", thumbnail: "..." }
```

---

## 📦 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** (Merriweather, VT323, Public Sans, Special Elite, Caveat, Crimson Pro, Courier Prime)
- **Material Symbols Outlined** (Google Icons)
