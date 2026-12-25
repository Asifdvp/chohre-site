import type { Metadata } from "next";

export const SITE_URL = "https://cohre.az";
export const SITE_NAME = "Çöhrə Estetik Klinikası";
export const CLINIC_ID = `${SITE_URL}/#clinic`;
export const LOGO_URL = `${SITE_URL}/images/logo-black.png`;

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

type PageMetadataOptions = {
  /** Brend adı olmadan: layout-dakı template onu özü əlavə edir. */
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  article?: { publishedTime?: string; authors?: string[] };
};

// Alt səhifənin openGraph obyekti layout-dakını tam əvəz edir,
// ona görə bütün sahələr hər səhifədə burada doldurulur.
export function pageMetadata({
  title,
  description,
  path,
  image,
  article,
}: PageMetadataOptions): Metadata {
  const common = {
    locale: "az_AZ",
    siteName: SITE_NAME,
    title: `${title} | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}${path}`,
    images: [image ?? DEFAULT_OG_IMAGE],
  };
  return {
    title,
    description,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: article
      ? { ...common, type: "article", ...article }
      : { ...common, type: "website" },
  };
}

export function breadcrumbSchema(...items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Ana səhifə", path: "" }, ...items].map(
      (item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${SITE_URL}${item.path}`,
      }),
    ),
  };
}

/** HTML-dən meta description üçün təmiz mətn çıxarır, sözü yarıda kəsmir. */
export function toPlainText(html: string, maxLength = 155): string {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 1))}…`;
}
