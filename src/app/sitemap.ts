import type { MetadataRoute } from "next";
import { getDoctors, getNewsList, getServices } from "@/lib/api";
import { toIsoDate } from "@/lib/date";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 300;

const STATIC_PATHS = [
  "", "/about", "/services", "/doctors", "/media", "/galery", "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, doctors, news] = await Promise.all([
    getServices(),
    getDoctors(),
    getNewsList(),
  ]);

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...services.map(({ id }) => ({ url: `${SITE_URL}/services/${id}` })),
    ...doctors.map(({ id }) => ({ url: `${SITE_URL}/doctors/${id}` })),
    ...news.map(({ id, date }) => ({
      url: `${SITE_URL}/media/${id}`,
      lastModified: toIsoDate(date),
    })),
  ];
}
