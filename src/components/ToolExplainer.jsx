import React from "react";
import { TOOL_EXPLAINERS } from "../data/guidesData";

/**
 * Reusable 300–500 word educational explainer + FAQ section rendered directly
 * beneath calculator interfaces to strengthen editorial depth & SEO value.
 */
export default function ToolExplainer({ toolId }) {
  const data = TOOL_EXPLAINERS[toolId];
  if (!data) return null;

  return (
    <section
      style={{
        marginTop: 26,
        background: "rgba(15, 10, 32, 0.78)",
        border: "1px solid rgba(212, 175, 55, 0.25)",
        borderRadius: 16,
        padding: "22px 24px",
        color: "rgba(241, 231, 208, 0.88)",
        lineHeight: 1.75,
      }}
    >
      <h2 style={{ color: "#FDE68A", fontSize: 19, fontWeight: 800, margin: "0 0 12px" }}>
        {data.heading}
      </h2>
      {data.paragraphs.map((p, idx) => (
        <p key={idx} style={{ fontSize: 14, margin: "0 0 12px" }}>
          {p}
        </p>
      ))}
      {data.guideSlug && (
        <div style={{ margin: "14px 0 18px" }}>
          <a
            href={`/guides/${data.guideSlug}`}
            style={{
              display: "inline-block",
              padding: "8px 16px",
              borderRadius: 10,
              background: "rgba(245, 158, 11, 0.14)",
              border: "1px solid rgba(245, 158, 11, 0.4)",
              color: "#FDE68A",
              fontSize: 13,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            {data.guideLabel}
          </a>
        </div>
      )}
      {data.faqs?.length > 0 && (
        <div style={{ borderTop: "1px solid rgba(212, 175, 55, 0.18)", paddingTop: 14 }}>
          <h3 style={{ color: "#FDE68A", fontSize: 16, fontWeight: 800, margin: "0 0 10px" }}>
            Frequently Asked Questions
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {data.faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  background: "rgba(0, 0, 0, 0.28)",
                  border: "1px solid rgba(212, 175, 55, 0.16)",
                  borderRadius: 10,
                  padding: "12px 14px",
                }}
              >
                <div style={{ fontSize: 13.5, fontWeight: 800, color: "#F3D37A", marginBottom: 4 }}>
                  {faq.q}
                </div>
                <div style={{ fontSize: 13, color: "rgba(241, 231, 208, 0.85)", lineHeight: 1.6 }}>
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
