# AVORA — Creative Digital Studio

Official web experience for **AVORA Creative Digital Studio** (*Ideas Into Impact.*).

## Channel & Production Domain Configuration

Official WhatsApp and Instagram channels are configured in `src/config/studio.ts`. Before deploying to production, set `NEXT_PUBLIC_SITE_URL` in `.env.local` (or your hosting provider environment variables) to your live HTTPS domain so canonical URLs, `sitemap.xml`, `robots.txt`, and JSON-LD structured data resolve to your production domain:

```env
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
NEXT_PUBLIC_AVORA_WHATSAPP_NUMBER=918247504435
NEXT_PUBLIC_AVORA_INSTAGRAM_URL=https://www.instagram.com/avoracreativedigital/
```

## Development & Build

```bash
npm run dev
npm run build
npm run start
```
