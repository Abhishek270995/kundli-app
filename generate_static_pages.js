import fs from "fs";
import path from "path";
import { GUIDES } from "./src/data/guidesData.js";

const DOMAIN = "https://www.jyotishparamash.com";
const LASTMOD = "2026-12-29";

const STATIC_PAGES = [
  {
    dir: "about",
    title: "About Us — Mission & Methodology | Jyotish Paramarsh",
    description: "Learn about Jyotish Paramarsh, our mission to provide free classical Vedic astrology tools, and our Lahiri (Chitra Paksha) Ayanamsha methodology.",
    ogType: "website"
  },
  {
    dir: "contact",
    title: "Contact Us — Support & Feedback | Jyotish Paramarsh",
    description: "Contact Jyotish Paramarsh for astrology calculator feedback, bug reports, content corrections, or legal inquiries at teamjyotishparamarsh@gmail.com.",
    ogType: "website"
  },
  {
    dir: "privacy-policy",
    title: "Privacy Policy — Data, GA4 & AdSense Cookies | Jyotish Paramarsh",
    description: "Privacy Policy for Jyotish Paramarsh detailing client-side birth chart processing, Google Analytics (GA4), and Google AdSense advertising cookie disclosures.",
    ogType: "website"
  },
  {
    dir: "terms",
    title: "Terms of Service | Jyotish Paramarsh",
    description: "Terms of Service governing use of free Vedic astrology calculators, editorial guides, optional Shraddha Dakshina, and liability limitations on Jyotish Paramarsh.",
    ogType: "website"
  },
  {
    dir: "disclaimer",
    title: "Astrological & General Disclaimer | Jyotish Paramarsh",
    description: "Astrological and general disclaimer: Vedic astrology content is for informational, cultural, and spiritual purposes only and not professional advice.",
    ogType: "website"
  },
  {
    dir: "guides",
    title: "Vedic Astrology Guides & Knowledge Hub | Jyotish Paramarsh",
    description: "Classical Parashari Vedic astrology guides on Sarvashtakavarga (SAV) 337 bindus, D9 Navamsha vs D1 Rashi, Vimshottari Dasha, Panchang, and Muhurat.",
    ogType: "website"
  }
];

function buildHtml({ url, title, description, ogType = "website", jsonLd = null }) {
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const ldBlock = jsonLd
    ? `\n    <script type="application/ld+json">\n    ${JSON.stringify(jsonLd)}\n    </script>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="Jyotish Paramarsh" />
    <meta name="robots" content="index, follow" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" />
    <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <meta name="theme-color" content="#0a0520" />
    <link rel="canonical" href="${esc(url)}" />${ldBlock}
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Jyotish Paramarsh" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${DOMAIN}/og-banner.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${DOMAIN}/og-banner.jpg" />
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-P8RMZ1CZC4"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-P8RMZ1CZC4', { send_page_view: true });
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`;
}

// 1. Generate static HTML shells for the 5 legal pages + /guides index
for (const p of STATIC_PAGES) {
  const dir = path.resolve(p.dir);
  fs.mkdirSync(dir, { recursive: true });
  const url = `${DOMAIN}/${p.dir}`;
  fs.writeFileSync(
    path.join(dir, "index.html"),
    buildHtml({ url, title: p.title, description: p.description, ogType: p.ogType }),
    "utf8"
  );
}

// 2. Generate static HTML shells for every guide article in /guides/<slug>
for (const g of GUIDES) {
  const dir = path.resolve("guides", g.slug);
  fs.mkdirSync(dir, { recursive: true });
  const url = `${DOMAIN}/guides/${g.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.metaDescription,
    datePublished: g.datePublished,
    dateModified: g.dateModified,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: g.author },
    publisher: {
      "@type": "Organization",
      name: "Jyotish Paramarsh",
      url: `${DOMAIN}/`,
      logo: { "@type": "ImageObject", url: `${DOMAIN}/logo.png` }
    }
  };
  fs.writeFileSync(
    path.join(dir, "index.html"),
    buildHtml({ url, title: g.metaTitle, description: g.metaDescription, ogType: "article", jsonLd: articleSchema }),
    "utf8"
  );
}

// 3. Build clean, deduplicated public/sitemap.xml
const seen = new Set();
const urls = [];
const addUrl = (loc, changefreq, priority) => {
  if (seen.has(loc) || loc.includes("#")) return;
  seen.add(loc);
  urls.push({ loc, lastmod: LASTMOD, changefreq, priority });
};

addUrl(`${DOMAIN}/`, "weekly", "1.0");
addUrl(`${DOMAIN}/daily`, "daily", "0.9");
addUrl(`${DOMAIN}/panchang`, "daily", "0.9");
addUrl(`${DOMAIN}/muhurat`, "daily", "0.85");
addUrl(`${DOMAIN}/festivals`, "weekly", "0.8");
addUrl(`${DOMAIN}/matchmaking`, "monthly", "0.85");
addUrl(`${DOMAIN}/astrology-tools`, "weekly", "0.9");

// Discover all 21 astrology calculator slugs
const toolsDir = path.resolve("astrology-tools");
if (fs.existsSync(toolsDir)) {
  fs.readdirSync(toolsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((d) => {
      addUrl(`${DOMAIN}/astrology-tools/${d.name}`, "monthly", "0.8");
    });
}

// Guides hub + all seeded articles
addUrl(`${DOMAIN}/guides`, "weekly", "0.85");
GUIDES.forEach((g) => {
  addUrl(`${DOMAIN}/guides/${g.slug}`, "weekly", "0.8");
});

// 5 Mandatory Trust & Legal Pages
for (const slug of ["about", "contact", "privacy-policy", "terms", "disclaimer"]) {
  addUrl(`${DOMAIN}/${slug}`, "monthly", "0.5");
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.mkdirSync(path.resolve("public"), { recursive: true });
fs.writeFileSync(path.resolve("public", "sitemap.xml"), xml, "utf8");
console.log(`Generated ${STATIC_PAGES.length} legal/hub pages, ${GUIDES.length} guide article pages, and public/sitemap.xml (${urls.length} unique URLs).`);
