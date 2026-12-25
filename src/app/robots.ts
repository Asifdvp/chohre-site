import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// /_next/ bağlanmamalıdır: Google səhifəni render etmək üçün
// oradakı CSS, JS və şəkilləri yükləyir.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
