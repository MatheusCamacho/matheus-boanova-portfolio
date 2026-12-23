import type { CaseStudy } from "@/data/caseStudies";
import { portfolioCopy } from "@/data/portfolioCopy";
import { languageTags, locales, type Locale } from "@/lib/site";

type ProjectVideoProps = {
  demo: NonNullable<CaseStudy["demo"]>;
  locale: Locale;
  poster: string;
  className: string;
  labelledBy: string;
  describedBy?: string;
};

export function ProjectVideo({ demo, locale, poster, className, labelledBy, describedBy }: ProjectVideoProps) {
  return (
    <video
      className={className}
      controls
      playsInline
      preload="none"
      poster={poster}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
    >
      <source src={demo.src} type="video/mp4" />
      {locales.map((language) => (
        <track
          key={language}
          kind="captions"
          src={demo.captions[language]}
          srcLang={languageTags[language]}
          label={language === "pt" ? "Português" : "English"}
          default={language === locale}
        />
      ))}
      <a href={demo.src}>{portfolioCopy[locale].demoFallback}</a>
    </video>
  );
}
