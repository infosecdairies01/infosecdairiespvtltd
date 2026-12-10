import type { JSX } from "react";

type MetaTag = JSX.IntrinsicElements["meta"];
type LinkTag = JSX.IntrinsicElements["link"];
type ScriptTag = JSX.IntrinsicElements["script"];

export const SITE_URL = "https://infosecdairies.io";
export const SITE_NAME = "InfosecDairies";
export const LEGAL_NAME = "InfosecDairies Private Limited";
export const CONTACT_EMAIL = "Contact@infosecdairies.io";
export const LINKEDIN_URL = "https://www.linkedin.com/company/infosecdairies/";
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

export const DEFAULT_TITLE = `${SITE_NAME} | Cybersecurity for the Modern Enterprise`;
export const DEFAULT_DESCRIPTION = `${SITE_NAME} Pvt Ltd delivers penetration testing, threat hunting, and 24/7 SOC services to defend modern enterprises.`;

const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).href;

const safeJson = (data: unknown): string => (JSON.stringify(data) ?? "").replace(/</g, "\\u003c");

const jsonLdScript = (data: unknown): ScriptTag => ({
  type: "application/ld+json",
  children: safeJson(data),
});

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  alternateName: `${SITE_NAME} Pvt Ltd`,
  url: `${SITE_URL}/`,
  logo: OG_IMAGE_URL,
  image: OG_IMAGE_URL,
  email: CONTACT_EMAIL,
  sameAs: [LINKEDIN_URL],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: CONTACT_EMAIL,
    availableLanguage: "English",
    areaServed: ["IN", "AE", "US", "GB", "SG"],
  },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

export const siteGraphScripts = (): ScriptTag[] => [
  jsonLdScript(organizationJsonLd),
  jsonLdScript(websiteJsonLd),
];

export const defaultSeoMeta: MetaTag[] = [
  { charSet: "utf-8" },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  { title: DEFAULT_TITLE },
  { name: "description", content: DEFAULT_DESCRIPTION },
  { name: "author", content: LEGAL_NAME },
  { name: "robots", content: "index, follow" },
  { property: "og:site_name", content: SITE_NAME },
  { property: "og:title", content: DEFAULT_TITLE },
  { property: "og:description", content: DEFAULT_DESCRIPTION },
  { property: "og:type", content: "website" },
  { property: "og:url", content: `${SITE_URL}/` },
  { property: "og:image", content: OG_IMAGE_URL },
  { property: "og:image:alt", content: `${SITE_NAME} logo` },
  { property: "og:locale", content: "en_IN" },
  { name: "twitter:card", content: "summary" },
  { name: "twitter:title", content: DEFAULT_TITLE },
  { name: "twitter:description", content: DEFAULT_DESCRIPTION },
  { name: "twitter:image", content: OG_IMAGE_URL },
];

type SeoPageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

type SeoOptions = {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
  pageType?: SeoPageType;
};

export function seoHead({
  title,
  description,
  path,
  ogType = "website",
  pageType = "WebPage",
}: SeoOptions): { meta: MetaTag[]; links: LinkTag[]; scripts: ScriptTag[] } {
  const url = absoluteUrl(path);

  const meta: MetaTag[] = [
    { title },
    { name: "description", content: description },
    { name: "author", content: LEGAL_NAME },
    { name: "robots", content: "index, follow" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: ogType },
    { property: "og:url", content: url },
    { property: "og:image", content: OG_IMAGE_URL },
    { property: "og:image:alt", content: `${SITE_NAME} logo` },
    { property: "og:locale", content: "en_IN" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE_URL },
  ];

  const links: LinkTag[] = [{ rel: "canonical", href: url }];

  const scripts: ScriptTag[] = [
    jsonLdScript({
      "@context": "https://schema.org",
      "@type": pageType,
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: OG_IMAGE_URL,
      },
    }),
  ];

  return { meta, links, scripts };
}
