import type { CaseStudySlug } from "@/data/caseStudies";
import { localizedPath, type Locale } from "@/lib/site";

export type Project = {
  name: string;
  slug: CaseStudySlug;
  description: string;
  technologies: string[];
  variant: "dark" | "light";
  image: string;
  imageAlt: string;
};

const selectedProjects: (Omit<Project, "description" | "imageAlt"> & {
  copy: Record<Locale, Pick<Project, "description" | "imageAlt">>;
})[] = [
  {
    name: "POKÉGRID",
    slug: "pokegrid",
    copy: {
      pt: {
        description: "Aplicação desktop para explorar dados de Pokémon, montar e salvar times, comparar espécies e analisar fraquezas, cobertura de tipos e golpes.",
        imageAlt: "Interface de pesquisa e comparação de espécies do POKÉGRID",
      },
      en: {
        description: "A desktop app for exploring Pokémon data, comparing species, building teams, and analyzing weaknesses, type coverage, and moves.",
        imageAlt: "POKÉGRID species research and comparison interface",
      },
    },
    technologies: ["Electron", "Node.js", "PokéAPI"],
    variant: "light",
    image: "/projects/pokegrid.webp",
  },
  {
    name: "SaldoClaro",
    slug: "saldo-claro",
    copy: {
      pt: {
        description: "Aplicação full stack para controle financeiro pessoal, com autenticação, lançamentos, categorias, metas e visualização de dados.",
        imageAlt: "Dashboard de visão geral do SaldoClaro",
      },
      en: {
        description: "Full-stack personal finance app with authentication, transactions, categories, savings goals, and data visualization.",
        imageAlt: "SaldoClaro overview dashboard",
      },
    },
    technologies: ["Java", "Spring Boot", "PostgreSQL"],
    variant: "dark",
    image: "/projects/saldo-claro.webp",
  },
  {
    name: "JobTrack",
    slug: "jobtrack",
    copy: {
      pt: {
        description: "Aplicação para organizar candidaturas de emprego, acompanhar etapas de processos seletivos e visualizar informações de forma prática.",
        imageAlt: "Dashboard de visão geral do JobTrack",
      },
      en: {
        description: "A web app for organizing job applications, tracking interview stages, and seeing the progress of a job search at a glance.",
        imageAlt: "JobTrack overview dashboard",
      },
    },
    technologies: ["Vue 3", "Vite", "JavaScript"],
    variant: "light",
    image: "/projects/jobtrack.webp",
  },
  {
    name: "UniFlow",
    slug: "uniflow",
    copy: {
      pt: {
        description: "Organizador acadêmico com agenda, tarefas, disciplinas e sincronização em dois sentidos com o Google Calendar.",
        imageAlt: "Agenda mensal, compromissos e formulário de eventos do UniFlow",
      },
      en: {
        description: "An academic planner with a calendar, tasks, courses, and two-way Google Calendar sync.",
        imageAlt: "UniFlow monthly calendar, appointments, and event form",
      },
    },
    technologies: ["React", "FastAPI", "SQLite"],
    variant: "light",
    image: "/projects/uniflow-agenda.webp",
  },
];

const moreProjects = [
  {
    name: "Pontos de Pelotas",
    description: {
      pt: "Mapa interativo de Pelotas para explorar pontos de interesse, filtrar por categoria e salvar novos locais no navegador.",
      en: "An interactive map of Pelotas for exploring landmarks, filtering by category, and saving new places in the browser.",
    },
    technologies: { pt: "React / Leaflet / OpenStreetMap", en: "React / Leaflet / OpenStreetMap" },
    year: "2026",
    href: "https://github.com/MatheusCamacho/Projeto_Pontos_de_Pelotas",
  },
  {
    name: "Bolão da Copa",
    description: {
      pt: "Aplicação de terminal para administrar um bolão da Copa e simular a divisão do prêmio.",
      en: "A command-line app for managing a World Cup betting pool and simulating prize payouts.",
    },
    technologies: { pt: "Python / PostgreSQL", en: "Python / PostgreSQL" },
    year: "2026",
    slug: "bolao-da-copa",
  },
  {
    name: "Loja de Jogos API",
    description: {
      pt: "API REST desenvolvida com Node.js e Express, com autenticação, controle de acesso, logs e outras funcionalidades de backend.",
      en: "A Node.js and Express REST API featuring authentication, access control, logging, and other backend capabilities.",
    },
    technologies: { pt: "Node.js / Express", en: "Node.js / Express" },
    year: "2026",
    href: "https://github.com/MatheusCamacho/loja-jogos-api",
  },
  {
    name: "Biblioteca POO",
    description: {
      pt: "Projeto em TypeScript focado em programação orientada a objetos, organização de responsabilidades e modelagem de entidades.",
      en: "A TypeScript library management project focused on object-oriented programming, separation of responsibilities, and domain modeling.",
    },
    technologies: { pt: "TypeScript / POO", en: "TypeScript / OOP" },
    year: "2026",
    href: "https://github.com/MatheusCamacho/biblioteca-poo-typescript",
  },
];

export function getSelectedProjects(locale: Locale): Project[] {
  return selectedProjects.map(({ copy, ...project }) => ({ ...project, ...copy[locale] }));
}

export function getMoreProjects(locale: Locale) {
  return moreProjects.map((project) => ({
    name: project.name,
    description: project.description[locale],
    technologies: project.technologies[locale],
    year: project.year,
    href: project.href ?? localizedPath(locale, project.slug),
    external: !!project.href,
  }));
}
