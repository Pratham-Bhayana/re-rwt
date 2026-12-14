import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/admin/", "/api/admin", "/api/admin/", "/p/", "/i/", "/unsubscribe"] },
      { userAgent: "Googlebot", allow: "/", disallow: ["/admin", "/admin/", "/api/admin", "/api/admin/", "/p/", "/i/", "/unsubscribe"] },
      { userAgent: "Bingbot", allow: "/", disallow: ["/admin", "/admin/", "/api/admin", "/api/admin/", "/p/", "/i/", "/unsubscribe"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
