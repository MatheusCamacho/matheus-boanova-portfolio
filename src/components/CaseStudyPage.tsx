import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { getCaseStudy } from "@/data/caseStudies";
import { portfolioCopy } from "@/data/portfolioCopy";
import { languageAlternates, languageTags, locales, localizedPath, openGraphLocales, sectionIds, siteConfig, type Locale } from "@/lib/site";
import styles from "@/app/projetos/[slug]/project.module.css";

export function caseStudyMetadata(locale: Locale, slug: string): Metadata {
  const project = getCaseStudy(slug, locale);

  if (!project) return {};

  const projectUrl = localizedPath(locale, slug);
  const title = `${project.name} — ${siteConfig.name}`;

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: projectUrl, languages: languageAlternates(slug) },
    openGraph: {
      type: "article",
      locale: openGraphLocales[locale],
      alternateLocale: [openGraphLocales[locale === "pt" ? "en" : "pt"]],
      url: projectUrl,
      title,
      description: project.summary,
      images: [
        {
          url: project.image,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [project.image],
    },
  };
}

export function CaseStudyPage({ locale, slug }: { locale: Locale; slug: string }) {
  const project = getCaseStudy(slug, locale);

  if (!project) notFound();
  const { demo } = project;
  const copy = portfolioCopy[locale];
  const home = localizedPath(locale);

  return (
    <main id="top" className={`${styles.page} ${styles[project.theme]}`}>
      <Header locale={locale} slug={slug} />

      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          <Link href={`${home}#${sectionIds[locale].projects}`}>← {copy.projects}</Link>
          <span>{project.role}</span>
          <span>{project.year}</span>
        </div>

        <div className={styles.heroGrid}>
          <div>
            <p className={styles.kicker}>{project.kicker}</p>
            <h1>{project.name}</h1>
          </div>
          <div className={styles.heroDetails}>
            <p className={styles.summary}>{project.summary}</p>
            <div className={styles.contribution}>
              <h2>{copy.contributionTitle}</h2>
              <p>{project.contribution}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.coverSection}>
        <div className={styles.cover}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            unoptimized={project.slug === "pokegrid" || project.image.endsWith(".svg")}
            priority
            sizes="(max-width: 900px) 100vw, 1400px"
          />
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.sectionIndex}>01 — {copy.caseOverview}</div>
        <div className={styles.overviewGrid}>
          <div className={styles.copyLarge}>
            {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className={styles.stackBlock}>
            <span>Stack</span>
            <div>
              {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
            <a href={project.repository} target="_blank" rel="noopener noreferrer">{copy.codeLink} ↗</a>
            {project.release ? (
              <a href={project.release} target="_blank" rel="noopener noreferrer">{copy.releaseLink} ↗</a>
            ) : null}
          </div>
        </div>
      </section>

      <section className={`${styles.contentSection} ${styles.featuresSection}`}>
        <div className={styles.sectionIndex}>02 — {copy.caseFeatures}</div>
        <div className={styles.featuresGrid}>
          {project.highlights.map((feature, index) => (
            <div className={styles.feature} key={feature}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {project.secondaryImage && project.secondaryImageAlt ? (
        <figure className={styles.secondaryVisual}>
          <div className={styles.secondaryImage}>
            <Image
              src={project.secondaryImage}
              alt={project.secondaryImageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 1400px"
            />
          </div>
          {project.secondaryImageCaption ? (
            <figcaption>{project.secondaryImageCaption}</figcaption>
          ) : null}
        </figure>
      ) : null}

      {demo && (
        <section className={styles.demoSection} aria-labelledby="project-demo">
          <h2 id="project-demo">{copy.demoTitle}</h2>
          <figure className={styles.demo}>
            <video controls playsInline preload="none" poster={project.image}
              aria-labelledby="project-demo" aria-describedby="project-demo-caption project-demo-description">
              <source src={demo.src} type="video/mp4" />
              {locales.map((language) => (
                <track key={language} kind="captions" src={demo.captions[language]}
                  srcLang={languageTags[language]} label={language === "pt" ? "Português" : "English"}
                  default={language === locale} />
              ))}
              <a href={demo.src}>{copy.demoFallback}</a>
            </video>
            <figcaption id="project-demo-caption">{copy.demoCaption}</figcaption>
          </figure>
          <p id="project-demo-description" className={styles.demoDescription}>{copy.demoDescription}</p>
        </section>
      )}

      <section className={styles.contentSection}>
        <div className={styles.sectionIndex}>03 — {copy.caseDecisions}</div>
        <div className={styles.decisions}>
          {project.decisions.map((decision) => (
            <article key={decision.title}>
              <h2>{decision.title}</h2>
              <p>{decision.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.contentSection} ${styles.learningSection}`}>
        <div className={styles.sectionIndex}>04 — {copy.caseLearnings}</div>
        <div className={styles.learningGrid}>
          <h2>{copy.learningsTitle}</h2>
          <ol>
            {project.learnings.map((learning) => <li key={learning}>{learning}</li>)}
          </ol>
        </div>
      </section>

      <section className={styles.nextProject}>
        <span>{copy.nextProject}</span>
        <Link href={localizedPath(locale, project.nextSlug)}>
          {project.nextName}<span>↗</span>
        </Link>
      </section>

      <footer className={styles.footer}>
        <Link href={`${home}#top`}>{siteConfig.name}</Link>
        <span>{copy.location} · 2026</span>
      </footer>
    </main>
  );
}
