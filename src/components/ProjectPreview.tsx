import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { portfolioCopy } from "@/data/portfolioCopy";
import { localizedPath, type Locale } from "@/lib/site";
import styles from "../app/page.module.css";

export function ProjectPreview({ project, locale, lead = false }: { project: Project; locale: Locale; lead?: boolean }) {
  const href = localizedPath(locale, project.slug);
  const copy = portfolioCopy[locale];

  return (
    <article className={lead ? `${styles.projectCard} ${styles.leadProject}` : styles.projectCard} id={project.slug}>
      <Link
        className={`${styles.preview} ${styles[`preview_${project.variant}`]} ${styles.previewWithImage}`}
        href={href}
        aria-label={`${copy.viewCase} ${project.name}`}
      >
        <Image
          className={styles.previewImage}
          src={project.image}
          alt={project.imageAlt}
          fill
          unoptimized={project.slug === "pokegrid" || project.image.endsWith(".svg")}
          sizes={lead ? "(max-width: 850px) 100vw, 60vw" : "(max-width: 720px) 100vw, 50vw"}
        />
      </Link>

      <div className={lead ? styles.leadProjectContent : undefined}>
        <div className={styles.projectHeading}>
          <h3><Link href={href}>{project.name}</Link></h3>
          <Link href={href} aria-label={`${copy.openCase} ${project.name}`}>↗</Link>
        </div>
        <p>{project.description}</p>
        <div className={styles.techList}>
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        {lead && (
          <Link href={`${href}#project-demo`} className={styles.leadDemoLink}>
            {copy.watchDemo}<span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </article>
  );
}
