# Noor Salman Trading

Corporate website for **Noor Salman Trading** built with React, TypeScript, Vite, Tailwind CSS, Framer Motion (`motion/react`), GSAP (`ScrollTrigger`), React Hook Form, Zod, and an Express backend API.

## Configuration

Update verified corporate details, contact fields, and product listings in:
- `src/data/company.ts` — corporate copy, mission/vision/values, verified contact details, and Google Maps embed URL
- `src/data/products.ts` — product categories and product offerings
- `src/data/navigation.ts` — top bar and footer navigation links

## Development

```bash
npm install
npm run dev
```

## Production Build (`dist/`)

```bash
npm run build
```

Running `npm run build` outputs a complete, ready-to-upload `dist/` folder containing:
- `index.html` and compiled `assets/` bundles
- `.htaccess` (Apache / LiteSpeed rewrite rules so `/about`, `/products`, and `/contact` work cleanly on cPanel and Hostinger)
- `assets/logo/` and optimized AVIF/WebP/JPG `images/`
- `robots.txt` and `sitemap.xml`

## SEO & Search Engine Setup

- **Domain / Canonical URLs**: Set `VITE_SITE_URL` in `.env` (for example `https://noorsalmantrading.com`) before running `npm run build` so canonical tags, Open Graph URLs, `robots.txt`, and `sitemap.xml` reflect your live HTTPS domain.
- **Google Search Console & Bing Webmaster Tools**: Set `VITE_GOOGLE_SITE_VERIFICATION` and `VITE_BING_SITE_VERIFICATION` in `.env`, then submit `/sitemap.xml` after deploying.
- **Google Analytics 4**: Set `VITE_GA_MEASUREMENT_ID` (`G-...`) in `.env` to activate route-aware GA4 tracking.

### Deploying `dist/` to cPanel or Hostinger

1. **Static Hosting (`public_html`)**:
   - Run `npm run build` locally.
   - Upload the **contents** inside the `dist/` folder (including the hidden `.htaccess` file) directly into `public_html/` via File Manager or FTP.
   - Note: Static `public_html` hosting has no Node.js `/api/contact` server; the Contact Form will prompt visitors with a one-click pre-filled email button to `info@noorsalmantrading.com`, or you can set `VITE_CONTACT_ENDPOINT` in `.env` before building if using an external form endpoint.

2. **Node.js Hosting (cPanel Node.js App / Hostinger Node.js / VPS)**:
   - Run `npm run build` and start with `tsx server.ts` (or `npm start`) with `NODE_ENV=production` and your `SMTP_*` environment variables configured.
