import type { MetadataRoute } from "next";
import { caseStudies } from "@/data/caseStudies";
import { languageAlternates, locales, localizedPath, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return locales.flatMap((locale) => [undefined, ...caseStudies.map(({ slug }) => slug)].map((slug) => ({
    url: `${siteConfig.url}${localizedPath(locale, slug)}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: slug ? 0.8 : 1,
    alternates: {
      languages: Object.fromEntries(Object.entries(languageAlternates(slug))
        .map(([lang, path]) => [lang, `${siteConfig.url}${path}`])),
    },
  })));
}
