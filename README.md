<div align="center">

<a href="https://avoracreativedigitalstudio.vercel.app/">
  <img src="./public/images/avora-logo.webp" alt="AVORA Creative Digital Studio Logo" width="150" />
</a>

# AVORA Creative Digital Studio

**Ideas Into Impact.**

*A cinematic, conversion-focused web experience for AVORA Creative Digital Studio — showcasing bespoke websites, promotional & AI videos, brand visuals, and digital content.*

<p>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-0B0B0D?style=for-the-badge&logo=nextdotjs&logoColor=C8A96B&labelColor=111114" alt="Next.js 15" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.8-0B0B0D?style=for-the-badge&logo=typescript&logoColor=C8A96B&labelColor=111114" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-4.1-0B0B0D?style=for-the-badge&logo=tailwindcss&logoColor=C8A96B&labelColor=111114" alt="Tailwind CSS" /></a>
  <a href="https://avoracreativedigitalstudio.vercel.app/"><img src="https://img.shields.io/badge/Vercel-Live_Deployment-C8A96B?style=for-the-badge&logo=vercel&logoColor=0B0B0D&labelColor=111114" alt="Deployed on Vercel" /></a>
</p>

<p>
  <a href="https://avoracreativedigitalstudio.vercel.app/"><strong>Live Website</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Phaneendra2005/avoracreativedigitalstudio"><strong>GitHub Repository</strong></a>
  &nbsp;·&nbsp;
  <a href="https://www.instagram.com/avoracreativedigital/"><strong>Instagram</strong></a>
  &nbsp;·&nbsp;
  <a href="https://wa.me/918247504435"><strong>WhatsApp</strong></a>
</p>

</div>

---

## About AVORA

**AVORA Creative Digital Studio** helps businesses strengthen their digital presence through thoughtful design, modern responsive websites, and creative digital content. Built with a refined dark editorial aesthetic (`#0B0B0D` matte black, `#111114` rich charcoal, `#C8A96B` champagne gold, and `#F4F0E8` warm ivory), the site guides prospective clients from an interactive brand reveal straight into WhatsApp and Instagram enquiries.

---

## Services

- **Premium Website Development** — Modern, responsive business websites crafted to earn trust and convert visitors into customer enquiries.
- **Promotional & AI Video Creation** — Commercial-style promotional reels and AI-powered visual storytelling designed to capture attention.
- **Posters, Banners & Social Media Creatives** — Editorial posters, advertising banners, and cohesive social media kits tailored to brand communication.
- **YouTube Thumbnail Design** — High-clarity, expressive thumbnail compositions engineered to stand out across feeds.

---

## Website Features

- **Cinematic Frame-by-Frame Scroll Hero** — Pinned GSAP `ScrollTrigger` HTML5 Canvas sequence scrubbing smoothly through 240 desktop frames (`1280×720`) and 240 portrait mobile frames (`720×1280`), paired with a top-down brand title entrance and `0%–30%` scroll-coupled fade-out.
- **Split-Screen Studio Introduction** — Compact single-viewport desktop 40/60 composition introducing AVORA alongside four visual service preview cards.
- **Interactive Service Showcase** — Dedicated service presentations featuring realistic device and creative mockups, subtle desktop 3D tilt, touch-safe champagne-gold card hover illumination, and one-click service pre-selection into the enquiry form.
- **Scroll-Controlled Workflow (`FROM IDEA TO IMPACT`)** — Five sequential pinned GSAP `ScrollTrigger` steps (`DISCOVER`, `PLAN`, `CREATE`, `REFINE`, `DELIVER`) across a desktop horizontal timeline and a mobile vertical timeline.
- **Interactive FAQ Accordion** — Accessible seven-question accordion addressing services, project kickoff, timelines, custom designs, video creation, quotations, and contact options.
- **WhatsApp & Instagram Enquiry Flow** — Validated project brief builder that formats structured client requirements directly into a ready-to-send WhatsApp link, supported by a persistent floating WhatsApp button and official Instagram profile links.
- **Production Technical SEO** — Configured homepage metadata, Open Graph & Twitter/X cards, favicon/Apple icon assets, `sitemap.ts`, `robots.ts`, crawlable HTML hierarchy, and `@graph` JSON-LD (`Organization`, `WebSite`, `Service`, `FAQPage`).
- **Accessibility & Reduced Motion** — Semantic landmarks, keyboard navigation, visible focus states, desktop-only custom cursor (`pointer: fine`), and `prefers-reduced-motion` support across animations and hover transitions.

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `15` (App Router) & React `19` |
| **Language** | TypeScript `5.8` |
| **Styling** | Tailwind CSS `4.1` (`@tailwindcss/postcss`) |
| **Scroll Choreography** | GSAP `3.12` & `ScrollTrigger` |
| **UI Motion** | Framer Motion `12` |
| **Icons** | Lucide React |
| **Hosting** | Vercel |

---

## Project Structure

```text
avoracreativedigitalstudio/
├── public/
│   ├── frames/                  # 240 desktop hero animation frames (1280x720 WebP)
│   ├── frames-mobile/           # 240 mobile portrait hero frames (720x1280 WebP)
│   └── images/
│       └── avora-logo.webp      # Official AVORA Creative Digital Studio emblem
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme tokens, typography, and touch-safe card hover CSS
│   │   ├── layout.tsx           # Global fonts, metadata, preloads, and root shell
│   │   ├── page.tsx             # Homepage entry and JSON-LD structured data graph
│   │   ├── robots.ts            # Search crawler directives and sitemap reference
│   │   ├── sitemap.ts           # XML sitemap generator
│   │   ├── icon.png             # App favicon
│   │   └── apple-icon.png       # Apple touch icon
│   ├── components/
│   │   ├── HeroSequence.tsx     # Scroll-controlled frame-by-frame canvas hero
│   │   ├── HeroBrandIntro.tsx   # Opening brand title animation and 0-30% scroll fade
│   │   ├── HeroStatement.tsx    # Split-screen studio introduction and 2x2 showcase
│   │   ├── CreativeUniverseVisuals.tsx  # Visual mockups for the split-screen cards
│   │   ├── ServicesSection.tsx  # Detailed 4-service showcase with 3D tilt and CTAs
│   │   ├── ServiceMockups.tsx   # Device, cinema, poster, and thumbnail compositions
│   │   ├── WhyAvoraSection.tsx  # Six studio capability highlights
│   │   ├── ProcessSection.tsx   # Pinned 5-stage GSAP ScrollTrigger workflow
│   │   ├── AboutSection.tsx     # Studio overview and brand emblem plaque
│   │   ├── FaqSection.tsx       # Interactive FAQ accordion
│   │   ├── ContactSection.tsx   # WhatsApp/Instagram cards and enquiry brief builder
│   │   ├── Navbar.tsx           # ScrollTrigger-aware transparent-to-glass navigation
│   │   ├── Footer.tsx           # Quick links, service shortcuts, and social links
│   │   ├── FloatingWhatsApp.tsx # Persistent bottom-right WhatsApp button
│   │   ├── CustomCursor.tsx     # Desktop fine-pointer champagne-gold cursor
│   │   └── StudioApp.tsx        # Client layout coordinating shared studio state
│   ├── config/
│   │   └── studio.ts            # Centralized brand, WhatsApp, Instagram, and URL config
│   └── data/
│       └── studioData.ts        # Services, process steps, and FAQ content
├── .env.example                 # Environment variable template
├── next.config.ts               # Next.js configuration
└── package.json                 # Dependencies and npm scripts
```

---

## Getting Started

Clone the repository and start the local development server on Windows or macOS/Linux:

```bash
git clone https://github.com/Phaneendra2005/avoracreativedigitalstudio.git
cd avoracreativedigitalstudio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

Additional utility scripts defined in `package.json`:

```bash
npm run typecheck   # Run TypeScript compiler checks
npm run lint        # Run ESLint across the repository
```

---

## Production Build

Create an optimized production build and start the production server locally:

```bash
npm run build
npm start
```

---

## Environment Variables

Channel defaults are maintained in `src/config/studio.ts` and documented in `.env.example`. Copy `.env.example` to `.env.local` to configure environment overrides:

```env
NEXT_PUBLIC_SITE_URL=https://avoracreativedigitalstudio.vercel.app
NEXT_PUBLIC_AVORA_WHATSAPP_NUMBER=918247504435
NEXT_PUBLIC_AVORA_INSTAGRAM_URL=https://www.instagram.com/avoracreativedigital/
```

| Variable | Description |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical HTTPS base URL used for `<link rel="canonical">`, Open Graph `url`, `sitemap.xml`, `robots.txt`, and JSON-LD URLs. |
| `NEXT_PUBLIC_AVORA_WHATSAPP_NUMBER` | International WhatsApp phone digits without `+` or spaces. |
| `NEXT_PUBLIC_AVORA_INSTAGRAM_URL` | Full URL to AVORA's official Instagram profile. |

---

## Deployment

The production website is deployed on **Vercel**:

- **Live Website:** [https://avoracreativedigitalstudio.vercel.app/](https://avoracreativedigitalstudio.vercel.app/)

For production deployments, ensure `NEXT_PUBLIC_SITE_URL` is configured in your Vercel project environment variables before building so canonical metadata, `sitemap.xml`, and `robots.txt` resolve directly to the production URL.

---

## Contact

- **Instagram:** [@avoracreativedigital](https://www.instagram.com/avoracreativedigital/)
- **WhatsApp:** [+91 8247504435](https://wa.me/918247504435)

---

<div align="center">

**AVORA — Ideas Into Impact.**  
[https://avoracreativedigitalstudio.vercel.app/](https://avoracreativedigitalstudio.vercel.app/)

</div>
