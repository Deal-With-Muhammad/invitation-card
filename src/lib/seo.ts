import type { Metadata } from "next";

import type { TemplateMeta } from "@/invite/templates/types";

import type { Guide } from "./guides";
import type { LandingPage } from "./pages";
import { site } from "./site";

// JSON-LD built from the same copy that's visible on the page, so structured data
// never drifts from what people read.

const ORG_ID = `${site.url}/#organization`;
const person = { "@id": ORG_ID };

const personNode = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/apple-icon`,
  email: site.email,
  description: "Online invitations for weddings and celebrations, sent as a link.",
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.email, availableLanguage: ["en"] },
};

const faqNode = (id: string, faqs: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "@id": id,
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const appNode = {
  "@type": "WebApplication",
  "@id": `${site.url}/#app`,
  name: site.name,
  url: `${site.url}/`,
  description: site.appDescription,
  image: `${site.url}/opengraph-image`,
  applicationCategory: "DesignApplication",
  operatingSystem: "Any (web browser)",
  browserRequirements: "Requires a modern browser with JavaScript.",
  inLanguage: "en",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: site.featureList,
  dateModified: site.updated.iso,
  author: person,
  creator: person,
  publisher: person,
  isPartOf: { "@id": `${site.url}/#website` },
};

const howToNode = (id: string, name: string, description: string, steps: { name: string; text: string }[], url: string) => ({
  "@type": "HowTo",
  "@id": id,
  name,
  description,
  step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text, url })),
});

export function buildHomeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: person,
      },
      appNode,
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: `${site.url}/`,
        name: site.title,
        description: site.description,
        inLanguage: "en",
        dateModified: site.updated.iso,
        isPartOf: { "@id": `${site.url}/#website` },
        mainEntity: { "@id": `${site.url}/#app` },
        author: person,
      },
      howToNode(`${site.url}/#how-to`, site.howTo.name, site.howTo.description, site.howTo.steps, `${site.url}/#how`),
      faqNode(`${site.url}/#faq`, site.faqs),
    ],
  };
}

const crumbs = (url: string, items: { name: string; url: string }[]) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  itemListElement: [{ name: site.name, url: `${site.url}/` }, ...items].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: c.url,
  })),
});

export const pageUrl = (page: LandingPage) => `${site.url}/${page.slug}`;

export function buildPageJsonLd(page: LandingPage) {
  const url = pageUrl(page);
  const steps = page.sections.find((s) => s.id === page.steps)?.items ?? [];
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${page.title} | ${site.name}`,
        description: page.description,
        inLanguage: page.lang,
        dateModified: page.dateModified,
        isPartOf: { "@id": `${site.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        about: { "@id": `${site.url}/#app` },
        author: person,
      },
      crumbs(url, [{ name: page.label, url }]),
      ...(steps.length ? [howToNode(`${url}#how-to`, page.title, page.answer, steps.map((s) => ({ name: s.term, text: s.text })), `${url}#${page.steps}`)] : []),
      faqNode(`${url}#faq`, page.faqs),
    ],
  };
}

export function buildTemplateJsonLd(meta: TemplateMeta) {
  const url = `${site.url}/templates/${meta.id}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${meta.name} invitation template | ${site.name}`,
        description: meta.description,
        inLanguage: "en",
        dateModified: site.updated.iso,
        isPartOf: { "@id": `${site.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        about: { "@id": `${site.url}/#app` },
        primaryImageOfPage: `${url}/opengraph-image`,
        author: person,
      },
      crumbs(url, [
        { name: "Templates", url: `${site.url}/templates` },
        { name: meta.name, url },
      ]),
    ],
  };
}

export function pageMetadata(page: LandingPage): Metadata {
  const title = `${page.title} | ${site.name}`;
  return {
    title: { absolute: title },
    description: page.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: { type: "article", url: `/${page.slug}`, siteName: site.name, title, description: page.description, locale: page.lang === "ms" ? "ms_MY" : "en_US" },
    twitter: { card: "summary_large_image", title, description: page.description },
  };
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so it can't close the tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** A plain page (about, pricing, contact, an index): WebPage + breadcrumb, and an FAQ when it shows one. */
export function buildInfoJsonLd({
  path,
  name,
  description,
  trail = [],
  faqs,
  dateModified = site.updated.iso,
}: {
  path: string;
  name: string;
  description: string;
  /** Breadcrumb steps between the home page and this page. */
  trail?: { name: string; path: string }[];
  faqs?: { q: string; a: string }[];
  dateModified?: string;
}) {
  const url = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${name} | ${site.name}`,
        description,
        inLanguage: "en",
        dateModified,
        isPartOf: { "@id": `${site.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        publisher: person,
      },
      crumbs(url, [...trail.map((t) => ({ name: t.name, url: `${site.url}${t.path}` })), { name, url }]),
      ...(faqs?.length ? [faqNode(`${url}#faq`, faqs)] : []),
    ],
  };
}

export const guideUrl = (guide: Guide) => `${site.url}/guides/${guide.slug}`;

/** An article under /guides: Article + breadcrumb + FAQ. */
export function buildGuideJsonLd(guide: Guide) {
  const url = guideUrl(guide);
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode,
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        inLanguage: "en",
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
        image: `${site.url}/opengraph-image`,
        author: person,
        publisher: person,
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: { "@id": `${site.url}/#website` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${guide.title} | ${site.name}`,
        description: guide.description,
        inLanguage: "en",
        dateModified: guide.dateModified,
        isPartOf: { "@id": `${site.url}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      crumbs(url, [
        { name: "Guides", url: `${site.url}/guides` },
        { name: guide.label, url },
      ]),
      faqNode(`${url}#faq`, guide.faqs),
    ],
  };
}

export function guideMetadata(guide: Guide): Metadata {
  const title = `${guide.title} | ${site.name}`;
  const path = `/guides/${guide.slug}`;
  return {
    title: { absolute: title },
    description: guide.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: site.name,
      title,
      description: guide.description,
      locale: "en_US",
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
    },
    twitter: { card: "summary_large_image", title, description: guide.description },
  };
}
