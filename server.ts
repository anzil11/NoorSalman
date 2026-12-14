import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';
import { z } from 'zod';

import {
  buildAbsoluteUrl,
  getRouteSeoMeta,
  normalizePathname,
  resolveSiteOrigin,
  SEO_ENV,
} from './src/seo/seoConfig.js';
import { buildRouteJsonLd } from './src/seo/structuredData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const RECIPIENT_EMAIL =
  process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'info@noorsalmantrading.com';

const INDEXABLE_ROUTES = ['/', '/about', '/products', '/contact'] as const;

const contactPayloadSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^[+\d\s().-]+$/),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(10).max(2500),
});

interface StoredInquiry {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  receivedAt: string;
  deliveredByEmail: boolean;
}

const submittedInquiries: StoredInquiry[] = [];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(value: string): string {
  return escapeHtml(value);
}

function getRequestOrigin(req: express.Request): string {
  const forwardedProto = req.headers['x-forwarded-proto']?.toString().split(',')[0]?.trim();
  const proto = forwardedProto || req.protocol || 'http';
  const host = req.get('host') || `localhost:${PORT}`;
  return resolveSiteOrigin(`${proto}://${host}`);
}

function injectSeoIntoHtml(html: string, pathname: string, siteOrigin: string): string {
  const meta = getRouteSeoMeta(pathname);
  const canonicalUrl = buildAbsoluteUrl(siteOrigin, meta.path);
  const ogImageUrl = buildAbsoluteUrl(siteOrigin, meta.ogImage);
  const schemas = buildRouteJsonLd(meta.path, siteOrigin);

  const replaceTagContent = (
    source: string,
    regex: RegExp,
    replacement: string,
  ): string => (regex.test(source) ? source.replace(regex, replacement) : source);

  let updated = html;
  updated = replaceTagContent(
    updated,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(meta.title)}</title>`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+name="robots"[^>]*>/i,
    `<meta name="robots" content="${escapeAttr(meta.robots)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+name="googlebot"[^>]*>/i,
    `<meta name="googlebot" content="${escapeAttr(meta.googlebot)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+property="og:image"[^>]*>/i,
    `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+property="og:image:alt"[^>]*>/i,
    `<meta property="og:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+name="twitter:image"[^>]*>/i,
    `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<meta\s+name="twitter:image:alt"[^>]*>/i,
    `<meta name="twitter:image:alt" content="${escapeAttr(meta.ogImageAlt)}" />`,
  );
  updated = replaceTagContent(
    updated,
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`,
  );

  const extraHeadParts: string[] = [];
  if (SEO_ENV.googleSiteVerification) {
    extraHeadParts.push(
      `    <meta name="google-site-verification" content="${escapeAttr(SEO_ENV.googleSiteVerification)}" />`,
    );
  }
  if (SEO_ENV.bingSiteVerification) {
    extraHeadParts.push(
      `    <meta name="msvalidate.01" content="${escapeAttr(SEO_ENV.bingSiteVerification)}" />`,
    );
  }
  for (const schema of schemas) {
    const safeJson = JSON.stringify(schema).replace(/</g, '\\u003c');
    extraHeadParts.push(
      `    <script type="application/ld+json" data-seo-ld="true">${safeJson}</script>`,
    );
  }

  if (extraHeadParts.length > 0) {
    updated = updated.replace('</head>', `${extraHeadParts.join('\n')}\n  </head>`);
  }

  return updated;
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

async function sendInquiryEmail(inquiry: Omit<StoredInquiry, 'deliveredByEmail'>): Promise<void> {
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST!.trim(),
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER!.trim(),
      pass: process.env.SMTP_PASS!.trim(),
    },
  });

  const fromAddress = process.env.SMTP_FROM?.trim() || process.env.SMTP_USER!.trim();
  const safeName = escapeHtml(inquiry.fullName);
  const safeEmail = escapeHtml(inquiry.email);
  const safePhone = escapeHtml(inquiry.phone);
  const safeSubject = escapeHtml(inquiry.subject);
  const safeMessage = escapeHtml(inquiry.message).replace(/\n/g, '<br />');
  const safeRef = escapeHtml(inquiry.referenceId);

  await transporter.sendMail({
    from: fromAddress,
    to: RECIPIENT_EMAIL,
    replyTo: inquiry.email,
    subject: `[Noor Salman Trading Inquiry ${inquiry.referenceId}] ${inquiry.subject}`,
    text: [
      `New Business Inquiry — ${inquiry.referenceId}`,
      `Received: ${inquiry.receivedAt}`,
      '',
      `Full Name: ${inquiry.fullName}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone}`,
      `Subject: ${inquiry.subject}`,
      '',
      'Message:',
      inquiry.message,
    ].join('\n'),
    html: `
      <div style="font-family: Inter, Arial, sans-serif; color: #111827; max-width: 640px; margin: 0 auto; border: 1px solid #E5E7EB; border-radius: 6px; overflow: hidden;">
        <div style="background-color: #14337A; color: #FFFFFF; padding: 20px 24px; border-bottom: 3px solid #D93325;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.85;">Noor Salman Trading</p>
          <h1 style="margin: 6px 0 0; font-size: 20px; font-weight: 700;">New Website Inquiry (${safeRef})</h1>
        </div>
        <div style="padding: 24px; background-color: #FFFFFF;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #555555; width: 130px; font-weight: 600;">Full Name</td>
              <td style="padding: 8px 0; color: #000000;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555555; font-weight: 600;">Email</td>
              <td style="padding: 8px 0;"><a href="mailto:${safeEmail}" style="color: #14337A;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555555; font-weight: 600;">Phone</td>
              <td style="padding: 8px 0; color: #000000;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #555555; font-weight: 600;">Subject</td>
              <td style="padding: 8px 0; color: #000000;">${safeSubject}</td>
            </tr>
          </table>
          <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #E5E7EB;">
            <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #14337A;">Message</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #222222;">${safeMessage}</p>
          </div>
        </div>
      </div>
    `,
  });
}

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '100kb' }));

  app.get('/robots.txt', (req, res) => {
    const origin = getRequestOrigin(req);
    res
      .type('text/plain; charset=utf-8')
      .send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = getRequestOrigin(req);
    const priorities: Record<string, { changefreq: string; priority: string }> = {
      '/': { changefreq: 'weekly', priority: '1.0' },
      '/about': { changefreq: 'monthly', priority: '0.8' },
      '/products': { changefreq: 'weekly', priority: '0.9' },
      '/contact': { changefreq: 'monthly', priority: '0.8' },
    };

    const urlEntries = INDEXABLE_ROUTES.map((routePath) => {
      const cfg = priorities[routePath];
      const loc = buildAbsoluteUrl(origin, routePath);
      return [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <changefreq>${cfg.changefreq}</changefreq>`,
        `    <priority>${cfg.priority}</priority>`,
        '  </url>',
      ].join('\n');
    }).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;
    res.type('application/xml; charset=utf-8').send(xml);
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'noor-salman-trading-api',
      smtpConfigured: isSmtpConfigured(),
      recipientEmail: RECIPIENT_EMAIL,
    });
  });

  app.post('/api/contact', async (req, res) => {
    const parsed = contactPayloadSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: 'Please check that all required inquiry fields are valid.',
        issues: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const referenceId = `NST-${Date.now().toString(36).toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    const baseRecord = {
      referenceId,
      ...parsed.data,
      receivedAt,
    };

    let deliveredByEmail = false;

    if (isSmtpConfigured()) {
      try {
        await sendInquiryEmail(baseRecord);
        deliveredByEmail = true;
      } catch (err) {
        console.error('SMTP delivery error:', err);
        res.status(502).json({
          ok: false,
          error: `Unable to deliver email to ${RECIPIENT_EMAIL} right now. Please try again or email us directly.`,
        });
        return;
      }
    }

    const stored: StoredInquiry = {
      ...baseRecord,
      deliveredByEmail,
    };
    submittedInquiries.push(stored);
    if (submittedInquiries.length > 500) {
      submittedInquiries.shift();
    }

    res.status(201).json({
      ok: true,
      deliveredByEmail,
      recipientEmail: RECIPIENT_EMAIL,
      referenceId,
      receivedAt,
    });
  });

  app.all('/api/*', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  const isKnownPageRoute = (reqPath: string) =>
    (INDEXABLE_ROUTES as readonly string[]).includes(normalizePathname(reqPath));

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        if (path.extname(req.path)) {
          res.status(404).type('text/plain').send('Not Found');
          return;
        }
        const indexPath = path.resolve(__dirname, 'index.html');
        const rawTemplate = fs.readFileSync(indexPath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const finalHtml = injectSeoIntoHtml(transformed, req.path, getRequestOrigin(req));
        const statusCode = isKnownPageRoute(req.path) ? 200 : 404;
        res.status(statusCode).type('text/html; charset=utf-8').send(finalHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath, { index: false }));
      app.get('*', (req, res) => {
        if (path.extname(req.path)) {
          res.status(404).type('text/plain').send('Not Found');
          return;
        }
        const indexHtmlPath = path.join(distPath, 'index.html');
        const rawHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
        const finalHtml = injectSeoIntoHtml(rawHtml, req.path, getRequestOrigin(req));
        const statusCode = isKnownPageRoute(req.path) ? 200 : 404;
        res.status(statusCode).type('text/html; charset=utf-8').send(finalHtml);
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
