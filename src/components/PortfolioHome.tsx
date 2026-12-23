import Link from "next/link";
import { Header } from "@/components/Header";
import { ProjectVideo } from "@/components/ProjectVideo";
import { getCaseStudy } from "@/data/caseStudies";
import { ProjectPreview } from "@/components/ProjectPreview";
import { SectionLabel } from "@/components/SectionLabel";
import { getMoreProjects, getSelectedProjects } from "@/data/projects";
import { portfolioCopy } from "@/data/portfolioCopy";
import { localizedPath, sectionIds, type Locale } from "@/lib/site";
import { personalLinks } from "@/data/links";
import styles from "@/app/page.module.css";

export function PortfolioHome({ locale }: { locale: Locale }) {
  const copy = portfolioCopy[locale];
  const sections = sectionIds[locale];
  const featured = getCaseStudy("uniflow", locale);
  const projects = getSelectedProjects(locale);
  return (
    <main id="top" className={styles.page}>
      <Header locale={locale} />

      <section className={styles.hero}>
        <div className={styles.heroMeta}>
          <SectionLabel number="01">{copy.portfolioLabel}</SectionLabel>
          <div className={styles.heroLocation}>
            <span>{copy.location}</span>
            <span>2026</span>
          </div>
        </div>

        <div className={styles.heroContent}>
          <h1>
            Matheus
            <br />
            Boanova
            <br />
            Camacho
          </h1>
          <p className={styles.heroRole}>{copy.position}</p>
          <div className={styles.heroActions}>
            <a href={`#${sections.projects}`}>{copy.viewProjects}<span aria-hidden="true">↓</span></a>
            <a href={`/resume/matheus-boanova-camacho-${locale}.pdf`} download>
              {copy.downloadResume}<span aria-hidden="true">PDF ↓</span>
            </a>
          </div>
        </div>
      </section>

      <section id={sections.projects} className={styles.section}>
        <div className={styles.sectionHeader}>
          <SectionLabel number="02">{copy.selected}</SectionLabel>
          <p>
            {copy.selectedIntro}
          </p>
        </div>

        {featured?.demo && featured.liveUrl && (
          <article id="uniflow" className={styles.featured}>
            <div className={styles.featuredContent}>
              <p className={styles.featuredLabel}>{copy.featuredProject}</p>
              <h2 id="featured-uniflow"><Link href={localizedPath(locale, featured.slug)}>UniFlow</Link></h2>
              <p className={styles.featuredSummary}>{featured.summary}</p>
              <div className={styles.techList}>
                {["React", "FastAPI", "PostgreSQL", "Firebase Cloud Messaging"].map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <div className={styles.featuredActions}>
                <Link className={styles.featuredPrimary} href={localizedPath(locale, featured.slug)}>
                  {copy.readCase}<span aria-hidden="true">↗</span>
                </Link>
                <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer">
                  {copy.liveLink}<span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <figure className={styles.featuredMedia}>
              <ProjectVideo demo={featured.demo} locale={locale} poster={featured.image}
                className={styles.featuredVideo} labelledBy="featured-uniflow" describedBy="featured-uniflow-caption" />
              <figcaption id="featured-uniflow-caption">{featured.demo.caption}</figcaption>
            </figure>
          </article>
        )}

        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <ProjectPreview key={project.slug} project={project} locale={locale} lead={project.slug === "ordyn"} />
          ))}
        </div>
      </section>

      <section id={sections.about} className={`${styles.section} ${styles.aboutSection}`}>
        <div className={styles.aboutIntro}>
          <SectionLabel number="03">{copy.aboutTitle}</SectionLabel>
          <p className={styles.aboutLead}>
            {copy.aboutLead}
          </p>
          <p>
            {copy.aboutFocus}
          </p>
          <p>
            {copy.aboutGoal}
          </p>
          <p>{copy.aiConsultation}</p>
        </div>

        <div className={styles.experience}>
          <h2>{copy.education}</h2>

          <div className={styles.experienceItem}>
            <h3>CWI Crescer</h3>
            <span>2026</span>
            <p>
              {copy.crescer}
            </p>
            <p className={styles.muted}>
              {copy.crescerNote}
            </p>
          </div>

          <div className={styles.experienceItem}>
            <h3>{copy.degree}</h3>
            <span>UniSenac Pelotas · 2025 — 2028</span>
            <p>
              {copy.degreeFocus}
            </p>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.moreSection}`}>
        <SectionLabel number="04">{copy.moreProjects}</SectionLabel>
        <div className={styles.moreList}>
          {getMoreProjects(locale).map((project) => (
            <Link href={project.href} target={project.external ? "_blank" : undefined}
              rel={project.external ? "noreferrer" : undefined} className={styles.moreItem} key={project.name}>
              <strong>{project.name}</strong>
              <span>{project.description}</span>
              <span>{project.technologies}</span>
              <span>{project.year}</span>
              <span className={styles.moreArrow} aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section id={sections.contact} className={`${styles.section} ${styles.contactSection}`}>
        <SectionLabel number="05">{copy.contactTitle}</SectionLabel>
        <div className={styles.contactGrid}>
          <h2>{copy.contactLines[0]}<br />{copy.contactLines[1]}</h2>
          <div className={styles.contactContent}>
            <p>
              {copy.contactIntro}
            </p>
            <div className={styles.contactLinks}>
              <a href={personalLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={personalLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={personalLinks.email}>Email ↗</a>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <strong>Matheus Boanova Camacho</strong>
          <span>{copy.position}.</span>
        </div>
        <div>
          <span>{copy.location}</span>
          <span>2026</span>
        </div>
      </footer>
    </main>
  );
}
