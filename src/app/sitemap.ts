import type { MetadataRoute } from "next";
import { allPlanSlugs } from "@/data/seo-plans";
import { remainingWebsiteSlugs } from "@/data/seo-remaining-websites";
import { allServiceSlugs } from "@/data/seo-services";
import { SITE_URL } from "@/lib/seo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const core: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/services",
    "/plans",
    "/contact",
    "/services/websites",
    "/web-development-company-in-delhi",
    "/seo-company-in-delhi",
    "/software-development-company-in-delhi",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const services = allServiceSlugs().map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const websiteVerticals: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/services/websites/saas`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/websites/education`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/websites/startup`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/websites/travel`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/websites/ecommerce`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/services/websites/healthcare`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...remainingWebsiteSlugs.map((slug) => ({
      url: `${SITE_URL}/services/websites/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
  ];

  const plans = allPlanSlugs().map((slug) => ({
    url: `${SITE_URL}/plans/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...core, ...services, ...websiteVerticals, ...plans];
}
