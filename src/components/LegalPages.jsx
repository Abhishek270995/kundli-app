import React, { useState } from "react";
import JsonLd from "./JsonLd";

const cardStyle = {
  background: "linear-gradient(135deg, rgba(22, 14, 44, 0.92), rgba(11, 8, 25, 0.96))",
  border: "1px solid rgba(212, 175, 55, 0.28)",
  borderRadius: 18,
  padding: "32px 28px",
  maxWidth: 920,
  margin: "0 auto 36px",
  color: "rgba(241, 231, 208, 0.9)",
  lineHeight: 1.75,
  boxShadow: "0 12px 36px rgba(0,0,0,0.45)",
};

const h2Style = {
  color: "#FDE68A",
  fontSize: 20,
  fontWeight: 800,
  margin: "28px 0 10px",
  borderBottom: "1px solid rgba(212, 175, 55, 0.18)",
  paddingBottom: 6,
};

const linkStyle = {
  color: "#F59E0B",
  textDecoration: "underline",
  fontWeight: 600,
  cursor: "pointer",
};

function LegalBreadcrumb({ label, onNavigate }) {
  return (
    <nav aria-label="Breadcrumb" style={{ fontSize: 12.5, color: "rgba(241,231,208,0.7)", marginBottom: 14 }}>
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
      <span>{label}</span>
    </nav>
  );
}

function NavLink({ href, onNavigate, children }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (onNavigate) {
          e.preventDefault();
          onNavigate(href);
        }
      }}
      style={linkStyle}
    >
      {children}
    </a>
  );
}

export function AboutPage({ lang = "en", onNavigate }) {
  const hi = lang === "hi";
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Jyotish Paramarsh",
    url: "https://www.jyotishparamash.com/about",
    mainEntity: {
      "@type": "Organization",
      name: "Jyotish Paramarsh",
      url: "https://www.jyotishparamash.com/",
      email: "teamjyotishparamarsh@gmail.com",
    },
  };

  return (
    <article style={cardStyle}>
      <JsonLd id="jsonld-about" data={schema} />
      <LegalBreadcrumb label={hi ? "हमारे बारे में" : "About Us"} onNavigate={onNavigate} />
      <h1 style={{ color: "#FDE68A", fontSize: 30, fontWeight: 900, margin: "0 0 10px", lineHeight: 1.25 }}>
        {hi ? "ज्योतिष परामर्श के बारे में (About Us)" : "About Jyotish Paramarsh"}
      </h1>
      <p style={{ color: "rgba(243,211,122,0.85)", fontSize: 14, margin: "0 0 22px" }}>
        {hi ? "अंतिम अद्यतन: 29 दिसंबर 2026" : "Last Updated: December 29, 2026"}
      </p>

      <p>
        <strong>Jyotish Paramarsh</strong> (<a href="https://www.jyotishparamash.com/" style={linkStyle}>https://www.jyotishparamash.com/</a>) is an independently operated Vedic astrology platform dedicated to making classical <em>Jyotish Shastra</em>, KP (Krishnamurti Paddhati), Panchang, Muhurat, and numerology tools free, transparent, and accessible to everyone worldwide.
      </p>

      <h2 style={h2Style}>Our Mission</h2>
      <p>
        Traditional astrological calculations are often locked behind confusing software or opaque subscriptions. Our mission is to preserve authentic Sidereal (*Nirayana*) Indian astronomy and present classical insights in clear, modern English and Hindi — empowering readers to learn, reflect, and understand the traditional framework behind every chart rather than relying on fear-based claims.
      </p>

      <h2 style={h2Style}>Founder &amp; Editorial Methodology</h2>
      {/* TODO: Replace [Founder Name] and [Short Bio/Credentials] with your real name, background, and study credentials */}
      <div style={{ background: "rgba(245, 158, 11, 0.08)", border: "1px solid rgba(245, 158, 11, 0.28)", borderRadius: 12, padding: "16px 18px", margin: "14px 0" }}>
        <p style={{ margin: "0 0 6px" }}>
          <strong>Founder &amp; Lead Maintainer:</strong> [Founder Name]
        </p>
        <p style={{ margin: 0, fontSize: 14, color: "rgba(241,231,208,0.85)" }}>
          [Short Bio/Credentials — e.g., Software engineer and student of classical Parashari Jyotish focused on faithful astronomical computation, clear bilingual documentation, and educational tools.]
        </p>
      </div>
      <p>
        All chart calculations on Jyotish Paramarsh follow:
      </p>
      <ul style={{ paddingLeft: 22 }}>
        <li><strong>Lahiri (Chitra Paksha) Ayanamsha</strong> for converting tropical planetary longitudes into the Sidereal zodiac.</li>
        <li><strong>Brihat Parashara Hora Shastra (BPHS)</strong> principles for Rashi (D1), Shodashvarga divisional charts (D2–D60), Vimshottari Dasha, Graha Drishti (aspects), and Sarvashtakavarga (SAV) bindus.</li>
        <li><strong>Client-Side Computation:</strong> Entered birth dates, times, and coordinates are processed directly inside your web browser to compute your chart and divisional tables immediately.</li>
      </ul>

      <h2 style={h2Style}>How This Site Is Supported</h2>
      <p>
        Jyotish Paramarsh is independently operated and free for all users to browse and calculate charts. To sustain hosting, domain, and ongoing editorial development, the platform may be supported by optional voluntary <em>Shraddha Dakshina</em> contributions, optional downloadable report packages, and non-intrusive display advertising (such as Google AdSense).
      </p>

      <h2 style={h2Style}>Explore Further</h2>
      <p>
        Want to learn how to read your chart step by step? Visit our{" "}
        <NavLink href="/guides" onNavigate={onNavigate}>Vedic Astrology Knowledge Hub (/guides)</NavLink>.
        If you spot a calculation bug, have a content correction, or want to reach out, please visit our{" "}
        <NavLink href="/contact" onNavigate={onNavigate}>Contact Us</NavLink> page.
      </p>
    </article>
  );
}

export function ContactPage({ lang = "en", onNavigate }) {
  const hi = lang === "hi";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("General");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Jyotish Paramarsh",
    url: "https://www.jyotishparamash.com/contact",
  };

  const mailtoHref = `mailto:teamjyotishparamarsh@gmail.com?subject=${encodeURIComponent(
    `[Jyotish Paramarsh - ${subject}] Message from ${name || "Reader"}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${subject}\n\n${message}`)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please write a short message (at least 10 characters).");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(0,0,0,0.45)",
    border: "1px solid rgba(212,175,55,0.32)",
    borderRadius: 10,
    padding: "11px 14px",
    color: "#FFF",
    fontSize: 14,
    marginTop: 5,
  };

  return (
    <article style={cardStyle}>
      <JsonLd id="jsonld-contact" data={schema} />
      <LegalBreadcrumb label={hi ? "संपर्क करें" : "Contact Us"} onNavigate={onNavigate} />
      <h1 style={{ color: "#FDE68A", fontSize: 30, fontWeight: 900, margin: "0 0 10px" }}>
        {hi ? "संपर्क करें (Contact Us)" : "Contact Us"}
      </h1>
      <p style={{ margin: "0 0 18px" }}>
        Have feedback on a calculator, found a bug, or need to request a content correction or legal notice? Reach our editorial help desk directly.
      </p>

      {/* TODO: Add a branded domain email such as contact@jyotishparamash.com once MX/forwarding is configured */}
      <div style={{ background: "rgba(16, 185, 129, 0.08)", border: "1px solid rgba(16, 185, 129, 0.3)", borderRadius: 12, padding: "16px 18px", marginBottom: 24 }}>
        <div style={{ fontSize: 14, marginBottom: 4 }}>
          <strong>Official Help Desk Email:</strong>{" "}
          <a href="mailto:teamjyotishparamarsh@gmail.com" style={{ color: "#6EE7B7", fontWeight: 700, textDecoration: "underline" }}>
            teamjyotishparamarsh@gmail.com
          </a>
        </div>
        <div style={{ fontSize: 13, color: "rgba(241,231,208,0.8)" }}>
          <strong>Typical Response Time:</strong> 2–3 business days
        </div>
      </div>

      <h2 style={h2Style}>Send a Message</h2>
      {submitted ? (
        <div style={{ background: "rgba(16,185,129,0.12)", border: "1px solid #10B981", borderRadius: 12, padding: "18px 20px" }}>
          <div style={{ color: "#6EE7B7", fontWeight: 800, fontSize: 16, marginBottom: 6 }}>
            ✓ Message Ready to Send
          </div>
          <p style={{ fontSize: 13.5, margin: "0 0 12px" }}>
            Because Jyotish Paramarsh runs client-side without storing form submissions on a third-party server, click below to send your pre-filled message straight from your email app to <strong>teamjyotishparamarsh@gmail.com</strong>.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={mailtoHref} className="gold-cta-btn" style={{ padding: "10px 18px", fontSize: 13.5, textDecoration: "none" }}>
              Open Email App &amp; Send →
            </a>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              style={{ padding: "10px 16px", borderRadius: 10, background: "transparent", border: "1px solid rgba(212,175,55,0.4)", color: "#FDE68A", cursor: "pointer", fontWeight: 600 }}
            >
              Edit Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
            <div>
              <label htmlFor="contact-name" style={{ fontSize: 13, fontWeight: 700, color: "#FDE68A" }}>
                Full Name *
              </label>
              <input id="contact-name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={inputStyle} />
            </div>
            <div>
              <label htmlFor="contact-email" style={{ fontSize: 13, fontWeight: 700, color: "#FDE68A" }}>
                Email Address *
              </label>
              <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" style={inputStyle} />
            </div>
          </div>
          <div>
            <label htmlFor="contact-subject" style={{ fontSize: 13, fontWeight: 700, color: "#FDE68A" }}>
              Subject
            </label>
            <select id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value)} style={inputStyle}>
              <option value="General">General Inquiry</option>
              <option value="Bug Report">Bug Report</option>
              <option value="Astrology Tool Feedback">Astrology Tool Feedback</option>
              <option value="Content Correction">Content Correction</option>
              <option value="Legal">Legal / Privacy</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" style={{ fontSize: 13, fontWeight: 700, color: "#FDE68A" }}>
              Message *
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can help..."
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {error && (
            <div role="alert" style={{ color: "#FCA5A5", fontSize: 13, background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)", borderRadius: 8, padding: "9px 12px" }}>
              {error}
            </div>
          )}

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <button type="submit" className="gold-cta-btn" style={{ padding: "12px 24px", fontSize: 14 }}>
              Continue to Send →
            </button>
            <a href={mailtoHref} style={{ ...linkStyle, fontSize: 13 }}>
              Or email teamjyotishparamarsh@gmail.com directly
            </a>
          </div>
        </form>
      )}

      <p style={{ marginTop: 24, fontSize: 13, color: "rgba(241,231,208,0.75)" }}>
        Please also review our <NavLink href="/privacy-policy" onNavigate={onNavigate}>Privacy Policy</NavLink> and{" "}
        <NavLink href="/disclaimer" onNavigate={onNavigate}>Astrological &amp; General Disclaimer</NavLink>.
      </p>
    </article>
  );
}

export function PrivacyPolicyPage({ lang = "en", onNavigate }) {
  const hi = lang === "hi";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy — Jyotish Paramarsh",
    url: "https://www.jyotishparamash.com/privacy-policy",
    dateModified: "2026-12-29",
  };

  return (
    <article style={cardStyle}>
      <JsonLd id="jsonld-privacy" data={schema} />
      <LegalBreadcrumb label={hi ? "गोपनीयता नीति" : "Privacy Policy"} onNavigate={onNavigate} />
      <h1 style={{ color: "#FDE68A", fontSize: 30, fontWeight: 900, margin: "0 0 10px" }}>
        {hi ? "गोपनीयता नीति (Privacy Policy)" : "Privacy Policy"}
      </h1>
      <p style={{ color: "rgba(243,211,122,0.85)", fontSize: 14, margin: "0 0 22px" }}>
        <strong>Effective / Last Updated:</strong> December 29, 2026
      </p>

      <p>
        This Privacy Policy describes how <strong>Jyotish Paramarsh</strong> (<a href="https://www.jyotishparamash.com/" style={linkStyle}>https://www.jyotishparamash.com/</a>) collects, uses, and protects information when you visit our website and use our free Vedic astrology calculators and guides.
      </p>

      <h2 style={h2Style}>1. Birth Chart Data</h2>
      <p>
        Birth dates, birth times, and birth locations you enter into our Janam Kundli, Kundli Milan, or astrology calculator tools are processed <strong>client-side inside your web browser</strong> to compute your charts and readings. We may store convenience preferences (such as your selected language, currency, or unlocked report flags) in your browser&apos;s local storage (`localStorage`), which stays on your device and can be cleared anytime. We do not sell entered birth chart details to third parties.
      </p>

      <h2 style={h2Style}>2. Optional Email &amp; Contact Submissions</h2>
      <p>
        If you voluntarily email us at <a href="mailto:teamjyotishparamarsh@gmail.com" style={linkStyle}>teamjyotishparamarsh@gmail.com</a> or provide an email address when confirming an order or requesting Daily Horoscope updates, we use that email solely to respond to your inquiry, deliver requested materials, or send the updates you opted into. You may request deletion of your email correspondence at any time by writing to us.
      </p>

      <h2 style={h2Style}>3. Google Analytics (GA4)</h2>
      <p>
        We use <strong>Google Analytics 4 (GA4)</strong> to understand aggregate site traffic, popular calculators, pages visited, general device/browser types, and performance metrics so we can improve the quality and accuracy of Jyotish Paramarsh. Google Analytics uses cookies and similar identifiers to compile anonymized usage statistics. You can learn more about Google&apos;s data practices at{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={linkStyle}>
          https://policies.google.com/privacy
        </a>.
      </p>

      <h2 style={h2Style}>4. Google AdSense &amp; Third-Party Advertising Cookies</h2>
      <p>
        To keep our Vedic astrology calculators and educational guides free, Jyotish Paramarsh may display advertisements served by <strong>Google AdSense</strong> and other third-party advertising networks. Please note the following required disclosures:
      </p>
      <ul style={{ paddingLeft: 22 }}>
        <li>Third-party vendors, including <strong>Google</strong>, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites.</li>
        <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to Jyotish Paramarsh and/or other sites on the Internet.</li>
        <li>
          Users may opt out of personalized advertising by visiting{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
            Google Ads Settings (https://adssettings.google.com)
          </a>{" "}
          or by opting out of third-party vendor cookies for personalized advertising at{" "}
          <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" style={linkStyle}>
            https://www.aboutads.info
          </a>.
        </li>
      </ul>

      <h2 style={h2Style}>5. User Privacy Choices (EEA, UK &amp; Switzerland)</h2>
      <p>
        Visitors located in the European Economic Area (EEA), the United Kingdom, or Switzerland will be presented with a Google-certified consent management prompt before personalized advertising cookies are loaded (once Google AdSense is active on the site). You can also manage or disable cookies anytime directly inside your browser settings.
      </p>

      <h2 style={h2Style}>6. Policy Updates &amp; Contact</h2>
      <p>
        We may update this Privacy Policy periodically as new tools or advertising partners are added. Any revisions will be posted on this page with an updated effective date. For privacy questions, contact{" "}
        <a href="mailto:teamjyotishparamarsh@gmail.com" style={linkStyle}>teamjyotishparamarsh@gmail.com</a>.
      </p>
    </article>
  );
}

export function TermsPage({ lang = "en", onNavigate }) {
  const hi = lang === "hi";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service — Jyotish Paramarsh",
    url: "https://www.jyotishparamash.com/terms",
    dateModified: "2026-12-29",
  };

  return (
    <article style={cardStyle}>
      <JsonLd id="jsonld-terms" data={schema} />
      <LegalBreadcrumb label={hi ? "नियम एवं शर्तें" : "Terms of Service"} onNavigate={onNavigate} />
      <h1 style={{ color: "#FDE68A", fontSize: 30, fontWeight: 900, margin: "0 0 10px" }}>
        {hi ? "नियम एवं शर्तें (Terms of Service)" : "Terms of Service"}
      </h1>
      <p style={{ color: "rgba(243,211,122,0.85)", fontSize: 14, margin: "0 0 22px" }}>
        <strong>Effective Date:</strong> December 29, 2026
      </p>

      <p>
        By accessing or using <strong>Jyotish Paramarsh</strong> (<a href="https://www.jyotishparamash.com/" style={linkStyle}>https://www.jyotishparamash.com/</a>), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please discontinue use of the website.
      </p>

      <h2 style={h2Style}>1. Acceptable Use of Free Calculators</h2>
      <p>
        You may use our Janam Kundli generator, Kundli Milan, Panchang, Muhurat, and 21 astrology calculators for lawful personal, educational, and spiritual study. You agree not to scrape, overload, reverse-engineer for malicious purposes, or redistribute automated bulk copies of the site&apos;s interface or content without prior written permission.
      </p>

      <h2 style={h2Style}>2. Intellectual Property</h2>
      <p>
        All original guides, editorial articles, user interface designs, graphics, branding, and compiled explanatory text on Jyotish Paramarsh belong to Jyotish Paramarsh unless otherwise attributed. Classical Sanskrit terms and traditional public-domain astrological rules remain part of our shared cultural heritage.
      </p>

      <h2 style={h2Style}>3. Optional Shraddha Dakshina &amp; Digital Reports</h2>
      <p>
        Optional <em>Shraddha Dakshina</em> contributions offered to support this platform are <strong>voluntary, non-refundable expressions of support</strong> and do not constitute payment for guaranteed outcomes or predictions. Digital report unlocks (such as downloadable PDFs or timing breakdowns) are delivered as informational software outputs based on the birth data you provide.
      </p>

      <h2 style={h2Style}>4. Limitation of Liability</h2>
      <p>
        All tools, astronomical calculations, Panchang timings, and editorial guides are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. Jyotish Paramarsh shall not be liable for any direct, indirect, incidental, or consequential damages resulting from decisions made using information on this website. See our{" "}
        <NavLink href="/disclaimer" onNavigate={onNavigate}>Astrological &amp; General Disclaimer</NavLink>.
      </p>

      <h2 style={h2Style}>5. External Links &amp; Third-Party Services</h2>
      <p>
        Our site may contain links to external resources (such as payment apps, Google privacy settings, or reference sites). We do not control and are not responsible for the content or practices of third-party websites.
      </p>

      <h2 style={h2Style}>6. Governing Law</h2>
      <p>
        These Terms of Service are governed by and construed in accordance with the laws of <strong>India</strong>, without regard to conflict-of-law principles. For legal inquiries, email{" "}
        <a href="mailto:teamjyotishparamarsh@gmail.com" style={linkStyle}>teamjyotishparamarsh@gmail.com</a>.
      </p>
    </article>
  );
}

export function DisclaimerPage({ lang = "en", onNavigate }) {
  const hi = lang === "hi";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Astrological & General Disclaimer — Jyotish Paramarsh",
    url: "https://www.jyotishparamash.com/disclaimer",
    dateModified: "2026-12-29",
  };

  return (
    <article style={cardStyle}>
      <JsonLd id="jsonld-disclaimer" data={schema} />
      <LegalBreadcrumb label={hi ? "अस्वीकरण (Disclaimer)" : "Disclaimer"} onNavigate={onNavigate} />
      <h1 style={{ color: "#FDE68A", fontSize: 30, fontWeight: 900, margin: "0 0 10px" }}>
        {hi ? "ज्योतिषीय एवं सामान्य अस्वीकरण" : "Astrological & General Disclaimer"}
      </h1>
      <p style={{ color: "rgba(243,211,122,0.85)", fontSize: 14, margin: "0 0 22px" }}>
        <strong>Effective Date:</strong> December 29, 2026
      </p>

      <h2 style={h2Style}>1. Informational, Cultural &amp; Spiritual Purpose Only</h2>
      <p>
        All Vedic astrology calculations, Janam Kundli readings, Nadi marriage timing projections, Kundli Milan scores, daily horoscopes, Panchang timings, Shubh Muhurat windows, gemstone/Rudraksha notes, and traditional remedies published on <strong>Jyotish Paramarsh</strong> are provided strictly for <strong>informational, educational, cultural, and spiritual enrichment purposes</strong>.
      </p>

      <h2 style={h2Style}>2. Not Professional Advice</h2>
      <p>
        Content on this website is <strong>not</strong> a substitute for qualified professional advice. Never disregard, delay, or replace guidance from a licensed physician, mental health professional, attorney, certified financial advisor, or investment specialist because of an astrological interpretation, transit forecast, or suggested remedy.
      </p>

      <h2 style={h2Style}>3. Accuracy &amp; Calculation Notes</h2>
      <p>
        Our tools compute Sidereal planetary positions using established astronomical algorithms and the Lahiri (Chitra Paksha) Ayanamsha. However, minor differences may exist compared to other panchangs or software due to ayanamsha variants, geographic coordinates, daylight-saving adjustments, or true vs. mean node conventions. Always verify critical religious or ceremonial timings with your family priest or local panchang.
      </p>

      <h2 style={h2Style}>4. Advertising Disclosure</h2>
      <p>
        When display advertising is enabled on Jyotish Paramarsh, ads are served by third-party networks such as <strong>Google AdSense</strong>. The appearance of any advertisement on this site does <strong>not</strong> constitute an endorsement, recommendation, or guarantee by Jyotish Paramarsh of the advertised product, service, or claim.
      </p>

      <p style={{ marginTop: 22, fontSize: 13.5 }}>
        Questions? Contact <a href="mailto:teamjyotishparamarsh@gmail.com" style={linkStyle}>teamjyotishparamarsh@gmail.com</a> or visit our{" "}
        <NavLink href="/privacy-policy" onNavigate={onNavigate}>Privacy Policy</NavLink> and{" "}
        <NavLink href="/terms" onNavigate={onNavigate}>Terms of Service</NavLink>.
      </p>
    </article>
  );
}
