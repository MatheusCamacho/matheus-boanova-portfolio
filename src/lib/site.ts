const fallbackUrl = "http://localhost:3000";
const deploymentDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  || (deploymentDomain ? `https://${deploymentDomain}` : fallbackUrl);

export const locales = ["pt", "en"] as const;
export type Locale = typeof locales[number];

export const languageTags = { pt: "pt-BR", en: "en" } as const;
export const openGraphLocales = { pt: "pt_BR", en: "en_US" } as const;
export const sectionIds = {
  pt: { projects: "projetos", about: "sobre", contact: "contato" },
  en: { projects: "projects", about: "about", contact: "contact" },
} as const;

export function localizedPath(locale: Locale, slug?: string) {
  if (!slug) return locale === "pt" ? "/" : "/en";
  return locale === "pt" ? `/projetos/${slug}` : `/en/projects/${slug}`;
}

export function languageAlternates(slug?: string) {
  return {
    "pt-BR": localizedPath("pt", slug),
    en: localizedPath("en", slug),
    "x-default": localizedPath("pt", slug),
  };
}

export const siteConfig = {
  name: "Matheus Boanova Camacho",
  url: siteUrl.replace(/\/$/, ""),
  email: "matheuscamachombc@hotmail.com",
  github: "https://github.com/MatheusCamacho",
  linkedin: "https://www.linkedin.com/in/matheus-boanova-camacho-34193b357/",
};
