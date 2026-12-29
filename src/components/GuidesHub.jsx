import React, { useState } from "react";
import { GUIDES, GUIDE_CATEGORIES } from "../data/guidesData";
import JsonLd from "./JsonLd";

const cardBase = {
  background: "linear-gradient(135deg, rgba(22, 14, 44, 0.92), rgba(11, 8, 25, 0.96))",
  border: "1px solid rgba(212, 175, 55, 0.26)",
  borderRadius: 16,
  padding: "24px 22px",
  color: "rgba(241, 231, 208, 0.9)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
};

export function GuidesIndexPage({ lang = "en", onNavigate }) {
  const hi = lang === "hi";
  const [activeCat, setActiveCat] = useState("All");

  const filtered = activeCat === "All"
    ? GUIDES
    : GUIDES.filter((g) => g.category === activeCat);

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Vedic Astrology Guides & Knowledge Hub — Jyotish Paramarsh",
    url: "https://www.jyotishparamash.com/guides",
    description: "In-depth, classical Parashari Vedic astrology guides on Sarvashtakavarga (SAV), D9 Navamsha, Vimshottari Dasha, Panchang, and Muhurat.",
  };

  return (
    <section style={{ maxWidth: 1080, margin: "0 auto 44px" }}>
      <JsonLd id="jsonld-guides-index" data={schema} />

      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 12.5, color: "rgba(241,231,208,0.7)", marginBottom: 10 }}>
          <a
            href="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate("/");
              }
            }}
            style={{ color: "#F3D37A", textDecoration: "none" }}
          >
            Home
          </a>
          <span style={{ margin: "0 8px", opacity: 0.55 }}>&gt;</span>
          <span>Guides</span>
        </nav>

        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.35)", borderRadius: 16, padding: "4px 14px", color: "#FDE68A", fontSize: 12, fontWeight: 800, marginBottom: 10 }}>
          📚 {hi ? "वैदिक ज्योतिष ज्ञान केंद्र" : "VEDIC ASTROLOGY KNOWLEDGE HUB"}
        </div>
        <h1 style={{ color: "#FDE68A", fontSize: 32, fontWeight: 900, margin: "0 0 10px", lineHeight: 1.25 }}>
          {hi ? "ज्योतिष मार्गदर्शिका एवं अध्ययन लेख (Guides)" : "Vedic Astrology Guides & Study Hub"}
        </h1>
        <p style={{ maxWidth: 680, margin: "0 auto", color: "rgba(241,231,208,0.8)", fontSize: 15, lineHeight: 1.65 }}>
          Clear, classical guides grounded in <em>Brihat Parashara Hora Shastra</em> and Lahiri (Chitra Paksha) Ayanamsha — written to help you read your own chart with confidence and zero guesswork.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginBottom: 26 }}>
        {GUIDE_CATEGORIES.map((cat) => {
          const active = activeCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              style={{
                padding: "7px 16px",
                borderRadius: 20,
                fontSize: 13,
                fontWeight: active ? 800 : 600,
                cursor: "pointer",
                background: active ? "linear-gradient(135deg, #F59E0B, #D97706)" : "rgba(22, 14, 44, 0.85)",
                color: active ? "#0F0A1E" : "#FDE68A",
                border: active ? "1px solid #F59E0B" : "1px solid rgba(212,175,55,0.28)",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div style={{ ...cardBase, textAlign: "center", padding: "36px 24px" }}>
          <p style={{ margin: "0 0 10px", color: "#FDE68A", fontWeight: 700 }}>
            New guides in &ldquo;{activeCat}&rdquo; are being prepared.
          </p>
          <button
            type="button"
            onClick={() => setActiveCat("All")}
            className="gold-cta-btn"
            style={{ padding: "8px 18px", fontSize: 13 }}
          >
            View All Published Guides
          </button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {filtered.map((guide) => {
            const loc = hi && guide.hi ? guide.hi : null;
            const gTitle = loc?.title || guide.title;
            const gExcerpt = loc?.excerpt || guide.excerpt;
            const gCategory = loc?.category || guide.category;
            const gReadTime = loc?.readTime || guide.readTime;
            const gAuthor = loc?.author || guide.author;
            return (
            <article
              key={guide.slug}
              style={{
                ...cardBase,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                cursor: "pointer",
                transition: "transform 0.2s ease, border-color 0.2s ease",
              }}
              onClick={() => onNavigate && onNavigate(`/guides/${guide.slug}`)}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#F59E0B", background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 10, padding: "2px 9px" }}>
                    {gCategory}
                  </span>
                  <span style={{ fontSize: 11.5, color: "rgba(241,231,208,0.65)" }}>{gReadTime}</span>
                </div>
                <h2 style={{ color: "#FDE68A", fontSize: 19, fontWeight: 800, margin: "0 0 10px", lineHeight: 1.35 }}>
                  <a
                    href={`/guides/${guide.slug}`}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault();
                        e.stopPropagation();
                        onNavigate(`/guides/${guide.slug}`);
                      }
                    }}
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    {gTitle}
                  </a>
                </h2>
                <p style={{ fontSize: 13.5, color: "rgba(241,231,208,0.82)", lineHeight: 1.65, margin: "0 0 16px" }}>
                  {gExcerpt}
                </p>
              </div>
              <div style={{ borderTop: "1px solid rgba(212,175,55,0.16)", paddingTop: 12, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
                <span style={{ color: "rgba(241,231,208,0.65)" }}>
                  {gAuthor} · {guide.datePublished}
                </span>
                <span style={{ color: "#F59E0B", fontWeight: 800 }}>{hi ? "लेख पढ़ें →" : "Read Guide →"}</span>
              </div>
            </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export function GuideArticlePage({ slug, lang = "en", onNavigate }) {
  const hi = lang === "hi";
  const guide = GUIDES.find((g) => g.slug === slug) || GUIDES[0];
  const loc = hi && guide.hi ? guide.hi : null;
  const gTitle = loc?.title || guide.title;
  const gExcerpt = loc?.excerpt || guide.excerpt;
  const gCategory = loc?.category || guide.category;
  const gReadTime = loc?.readTime || guide.readTime;
  const gAuthor = loc?.author || guide.author;
  const gAuthorRole = loc?.authorRole || guide.authorRole;
  const gSections = loc?.sections || guide.sections;
  const gCtaLabel = loc?.ctaTool?.label || guide.ctaTool.label;
  const gCtaDesc = loc?.ctaTool?.desc || guide.ctaTool.desc;
  const related = GUIDES.filter((g) => guide.relatedSlugs.includes(g.slug));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    mainEntityOfPage: `https://www.jyotishparamash.com/guides/${guide.slug}`,
    author: {
      "@type": "Organization",
      name: guide.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Jyotish Paramarsh",
      url: "https://www.jyotishparamash.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://www.jyotishparamash.com/logo.png",
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.jyotishparamash.com/" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://www.jyotishparamash.com/guides" },
      { "@type": "ListItem", position: 3, name: guide.title, item: `https://www.jyotishparamash.com/guides/${guide.slug}` },
    ],
  };

  return (
    <article style={{ ...cardBase, maxWidth: 880, margin: "0 auto 44px", padding: "34px 28px", lineHeight: 1.8 }}>
      <JsonLd id="jsonld-article" data={articleSchema} />
      <JsonLd id="jsonld-article-breadcrumb" data={breadcrumbSchema} />

      <nav aria-label="Breadcrumb" style={{ fontSize: 12.5, color: "rgba(241,231,208,0.7)", marginBottom: 14 }}>
        <a href="/" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("/"); } }} style={{ color: "#F3D37A", textDecoration: "none" }}>
          {hi ? "होम" : "Home"}
        </a>
        <span style={{ margin: "0 8px", opacity: 0.55 }}>&gt;</span>
        <a href="/guides" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("/guides"); } }} style={{ color: "#F3D37A", textDecoration: "none" }}>
          {hi ? "ज्ञान केंद्र" : "Guides"}
        </a>
        <span style={{ margin: "0 8px", opacity: 0.55 }}>&gt;</span>
        <span>{gTitle}</span>
      </nav>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontSize: 11.5, fontWeight: 800, color: "#F59E0B", background: "rgba(245,158,11,0.14)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 10, padding: "2px 10px" }}>
          {gCategory}
        </span>
        <span style={{ fontSize: 12.5, color: "rgba(241,231,208,0.7)" }}>{gReadTime}</span>
        <span style={{ fontSize: 12.5, color: "rgba(241,231,208,0.7)" }}>· {hi ? "प्रकाशित" : "Published"} {guide.datePublished}</span>
        <span style={{ fontSize: 12.5, color: "rgba(241,231,208,0.7)" }}>· {hi ? "अद्यतन" : "Updated"} {guide.dateModified}</span>
      </div>

      <h1 style={{ color: "#FDE68A", fontSize: 30, fontWeight: 900, margin: "0 0 12px", lineHeight: 1.28 }}>
        {gTitle}
      </h1>
      <p style={{ fontSize: 15.5, color: "rgba(241,231,208,0.86)", margin: "0 0 22px" }}>{gExcerpt}</p>

      {/* Author Byline */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(212,175,55,0.2)", borderRadius: 12, marginBottom: 24 }}>
        <img src="/logo.webp" alt="Jyotish Paramarsh" width="40" height="40" style={{ width: 40, height: 40, borderRadius: "50%", border: "1.5px solid #F59E0B" }} />
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 800, color: "#FDE68A" }}>{gAuthor}</div>
          <div style={{ fontSize: 12, color: "rgba(241,231,208,0.7)" }}>{gAuthorRole}</div>
        </div>
      </div>

      {/* Table of Contents */}
      <div style={{ background: "rgba(245,158,11,0.07)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 12, padding: "14px 18px", marginBottom: 28 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: "#FDE68A", textTransform: "uppercase", letterSpacing: 0.7, marginBottom: 8 }}>
          {hi ? "विषय-सूची" : "Table of Contents"}
        </div>
        <ol style={{ margin: 0, paddingLeft: 20, fontSize: 13.5, lineHeight: 1.9 }}>
          {gSections.map((sec) => (
            <li key={sec.id}>
              <a href={`#${sec.id}`} style={{ color: "#F3D37A", textDecoration: "none" }}>
                {sec.heading}
              </a>
            </li>
          ))}
        </ol>
      </div>

      {/* Article Body */}
      {gSections.map((sec) => (
        <section key={sec.id} id={sec.id} style={{ marginBottom: 26 }}>
          <h2 style={{ color: "#FDE68A", fontSize: 21, fontWeight: 800, margin: "24px 0 10px", borderBottom: "1px solid rgba(212,175,55,0.18)", paddingBottom: 6 }}>
            {sec.heading}
          </h2>
          {sec.paragraphs.map((p, idx) => (
            <p key={idx} style={{ fontSize: 15, color: "rgba(241,231,208,0.9)", margin: "0 0 14px" }}>
              {p}
            </p>
          ))}
          {sec.table && (
            <div style={{ overflowX: "auto", margin: "16px 0 18px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
                <thead>
                  <tr style={{ background: "rgba(245,158,11,0.15)" }}>
                    {sec.table.headers.map((h, i) => (
                      <th key={i} style={{ textAlign: "left", padding: "10px 12px", color: "#FDE68A", border: "1px solid rgba(212,175,55,0.25)", fontWeight: 800 }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sec.table.rows.map((row, rIdx) => (
                    <tr key={rIdx} style={{ background: rIdx % 2 === 0 ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.03)" }}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} style={{ padding: "10px 12px", border: "1px solid rgba(212,175,55,0.18)", color: "rgba(241,231,208,0.88)" }}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      {/* Internal Calculator CTA */}
      <div style={{ background: "linear-gradient(135deg, rgba(45, 27, 82, 0.72), rgba(20, 12, 40, 0.9))", border: "1.5px solid rgba(245,158,11,0.5)", borderRadius: 14, padding: "20px 22px", margin: "28px 0" }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "#F59E0B", letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 4 }}>
          {hi ? "अपनी जन्म कुंडली पर जांचें" : "Try It With Your Birth Chart"}
        </div>
        <h3 style={{ color: "#FDE68A", fontSize: 18, fontWeight: 800, margin: "0 0 6px" }}>
          {gCtaLabel}
        </h3>
        <p style={{ fontSize: 13.5, color: "rgba(241,231,208,0.85)", margin: "0 0 14px" }}>
          {gCtaDesc}
        </p>
        <a
          href={`/astrology-tools/${guide.ctaTool.slug}`}
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate(`/astrology-tools/${guide.ctaTool.slug}`);
            }
          }}
          className="gold-cta-btn"
          style={{ display: "inline-block", padding: "10px 20px", fontSize: 13.5, textDecoration: "none" }}
        >
          {gCtaLabel} →
        </a>
      </div>

      {/* Author Mini Bio Box */}
      <div style={{ background: "rgba(0,0,0,0.32)", border: "1px solid rgba(212,175,55,0.22)", borderRadius: 12, padding: "16px 18px", marginBottom: 24, fontSize: 13.5 }}>
        <strong style={{ color: "#FDE68A" }}>About the {guide.author}:</strong>{" "}
        Educational guides on Jyotish Paramarsh follow classical <em>Brihat Parashara Hora Shastra</em> principles and Lahiri (Chitra Paksha) Ayanamsha astronomy. For questions or content corrections, visit{" "}
        <a href="/contact" onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate("/contact"); } }} style={{ color: "#F59E0B", textDecoration: "underline" }}>
          Contact Us
        </a>.
      </div>

      {/* Related Guides */}
      {related.length > 0 && (
        <div>
          <h3 style={{ color: "#FDE68A", fontSize: 17, fontWeight: 800, margin: "0 0 12px" }}>
            Related Guides
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
            {related.map((rg) => (
              <a
                key={rg.slug}
                href={`/guides/${rg.slug}`}
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate(`/guides/${rg.slug}`);
                  }
                }}
                style={{ display: "block", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(212,175,55,0.24)", borderRadius: 12, padding: "14px 16px", textDecoration: "none", color: "rgba(241,231,208,0.9)" }}
              >
                <div style={{ fontSize: 11, color: "#F59E0B", fontWeight: 700, marginBottom: 4 }}>{rg.category}</div>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: "#FDE68A", lineHeight: 1.35 }}>{rg.title}</div>
                <div style={{ fontSize: 12, color: "rgba(241,231,208,0.65)", marginTop: 6 }}>{rg.readTime} →</div>
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
