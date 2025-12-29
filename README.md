# World-Class Political Website - Phase 1

A high-premium, world-class political website for Akhilesh Yadav built with Next.js 14 and React 18.

## Features

- **Premium Light Theme**: Soft premium white background (#FBFBFB) with deep charcoal text (#1A1A1A)
- **Bilingual Support**: Full Hindi/English language toggle with instant switching
- **Smooth Scrolling**: Lenis-powered smooth scroll with luxury-brand feel (lerp: 0.07, duration: 1.2)
- **Glassmorphism Navigation**: Floating navbar with backdrop blur and elegant spacing
- **GSAP Animations**: Letter-by-letter reveal animation on hero title

## Tech Stack

- Next.js 14.2.1
- React 18.3.1
- TypeScript
- Tailwind CSS
- GSAP (animations)
- Lenis (smooth scrolling)
- Google Fonts (Teko, Hind, Inter)

## Getting Started

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

2. **IMPORTANT - Fix macOS Permissions:**
```bash
./fix-permissions.sh
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Troubleshooting

If you encounter permission errors with Next.js SWC compiler, see [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for solutions.

**Note:** If running in a sandboxed environment (like Cursor's sandbox), you may need to run `npm run dev` in a regular terminal outside the sandbox.

## Project Structure

```
world-class/
├── app/
│   ├── layout.tsx      # Root layout with providers
│   ├── page.tsx         # Home page with hero section
│   └── globals.css      # Global styles and fonts
├── components/
│   ├── Navbar.tsx       # Glassmorphism navigation
│   └── SmoothScroll.tsx # Lenis smooth scroll wrapper
├── context/
│   └── LanguageContext.tsx # Bilingual language management
└── lib/
    └── translations.ts  # Hindi/English translations
```

## Design System

- **Background**: #FBFBFB (Soft Premium White)
- **Text**: #1A1A1A (Deep Charcoal)
- **Accent Red**: #ED1C24 (Samajwadi Red)
- **Accent Green**: #2E7D32 (SP Green)
- **Fonts**: Teko (titles), Hind (Hindi), Inter (English)

## Language Toggle

The language toggle in the navbar switches between Hindi (हिंदी) and English instantly. The active language is highlighted in Samajwadi Red (#ED1C24).

