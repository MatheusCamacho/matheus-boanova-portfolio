import Link from "next/link";
import { portfolioCopy } from "@/data/portfolioCopy";
import { languageTags, localizedPath, sectionIds, type Locale } from "@/lib/site";
import styles from "../app/page.module.css";

export function Header({ locale, slug }: { locale: Locale; slug?: string }) {
  const copy = portfolioCopy[locale];
  const other = locale === "pt" ? "en" : "pt";
  const home = localizedPath(locale);
  const sections = sectionIds[locale];
  return (
    <header className={styles.header}>
      <Link className={styles.monogram} href={`${home}#top`} aria-label={copy.home}>
        MBC
      </Link>

      <nav className={styles.nav} aria-label={copy.navigation}>
        <Link href={`${home}#${sections.projects}`}>{copy.projects}</Link>
        <Link href={`${home}#${sections.about}`}>{copy.about}</Link>
        <Link href={`${home}#${sections.contact}`}>{copy.contact}</Link>
        <Link className={styles.languageLink} href={localizedPath(other, slug)} hrefLang={languageTags[other]}
          lang={languageTags[other]} aria-label={copy.switchLanguage} title={copy.switchLanguage}>
          {other.toUpperCase()}
        </Link>
      </nav>
    </header>
  );
}
