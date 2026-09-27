import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  getMetaTags,
  getPageSeo,
  getStructuredData,
  serializeStructuredData,
} from "../data/seo.mjs";

// The build writes the same metadata into every page's initial HTML response.
export default function SEOHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getPageSeo(pathname);
    document.title = page.title;
    for (const [attribute, key, content] of getMetaTags(pathname)) {
      let element = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    }

    let canonical = document.querySelector('link[rel="canonical"]');
    if (page.canonical) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = page.canonical;
    } else {
      canonical?.remove();
    }

    let schema = document.getElementById("portfolio-schema");
    const data = getStructuredData(pathname);
    if (data) {
      if (!schema) {
        schema = document.createElement("script");
        schema.id = "portfolio-schema";
        schema.type = "application/ld+json";
        document.head.appendChild(schema);
      }
      schema.textContent = serializeStructuredData(data);
    } else {
      schema?.remove();
    }
  }, [pathname]);

  return null;
}
