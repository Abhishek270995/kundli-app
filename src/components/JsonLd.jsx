import { useEffect } from "react";

/**
 * Reusable JSON-LD Structured Data injector for Vite + React SPA/MPA routes.
 * Safely mounts a <script type="application/ld+json"> into document.head
 * and cleans it up whenever `data` changes or the component unmounts.
 */
export default function JsonLd({ data, id }) {
  useEffect(() => {
    if (!data) return;
    const scriptId = id || `jsonld-${Math.random().toString(36).slice(2, 9)}`;
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = scriptId;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
    return () => {
      const el = document.getElementById(scriptId);
      if (el && el.parentNode) {
        el.parentNode.removeChild(el);
      }
    };
  }, [data, id]);

  return null;
}
