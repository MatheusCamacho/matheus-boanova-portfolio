import type { Metadata } from "next";
import { connection } from "next/server";
import { VisitNotifier } from "@/components/VisitNotifier";
import { portfolioCopy } from "@/data/portfolioCopy";
import { languageAlternates, languageTags, localizedPath, openGraphLocales, siteConfig, type Locale } from "@/lib/site";

export function portfolioMetadata(locale: Locale): Metadata {
  const copy = portfolioCopy[locale];
  const title = `${siteConfig.name} — ${copy.position}`;
  const url = localizedPath(locale);
  const image = locale === "pt" ? "/opengraph-image" : "/en/opengraph-image";
  const other = locale === "pt" ? "en" : "pt";

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: `%s — ${siteConfig.name}` },
    description: copy.description,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    alternates: { canonical: url, languages: languageAlternates() },
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      alternateLocale: [openGraphLocales[other]],
      url,
      siteName: siteConfig.name,
      title,
      description: copy.description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description: copy.description, images: [image] },
    robots: { index: true, follow: true },
  };
}

export async function PortfolioLayout({ children, locale }: Readonly<{ children: React.ReactNode; locale: Locale }>) {
  await connection();

  return (
    <html lang={languageTags[locale]}>
      <body>
        {children}
        <VisitNotifier />
      </body>
    </html>
  );
}
