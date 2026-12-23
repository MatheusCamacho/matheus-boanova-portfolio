export type CaseStudySlug = "pokegrid" | "saldo-claro" | "jobtrack" | "uniflow" | "ordyn" | "bolao-da-copa";

export type ProjectDemo = {
  src: string;
  captions: Record<Locale, string>;
  caption: string;
  description: string;
};

export type CaseStudy = {
  slug: CaseStudySlug;
  name: string;
  kicker: string;
  summary: string;
  contribution: string;
  year: string;
  role: string;
  repository: string;
  release?: string;
  liveUrl?: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  secondaryImageCaption?: string;
  demo?: ProjectDemo;
  theme: "finance" | "jobs" | "terminal" | "system" | "uniflow";
  technologies: string[];
  overview: string[];
  highlights: string[];
  decisions: { title: string; text: string }[];
  learnings: string[];
  nextSlug: CaseStudySlug;
  nextName: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "pokegrid",
    name: "POKÉGRID",
    kicker: "Pokémon tratado como sistema de dados, não como uma lista de cards.",
    summary:
      "Aplicação desktop para explorar espécies, comparar atributos, montar e salvar times e analisar fraquezas, cobertura de tipos e golpes em uma interface de pesquisa.",
    contribution: "Desenvolvi a interface de pesquisa e comparação, organizei a integração com a PokéAPI e empacotei o aplicativo para Windows e Linux com releases automatizadas.",
    year: "2026",
    role: "Projeto pessoal · Desktop / full stack",
    repository: "https://github.com/MatheusCamacho/pokegrid",
    release: "https://github.com/MatheusCamacho/pokegrid/releases/latest",
    image: "/projects/pokegrid.webp",
    imageAlt: "Interface de pesquisa e comparação de espécies do POKÉGRID",
    theme: "system",
    technologies: [
      "Electron",
      "Node.js",
      "JavaScript",
      "HTML / CSS",
      "PokéAPI",
      "Web Audio API",
      "electron-builder",
      "GitHub Actions",
    ],
    overview: [
      "O POKÉGRID começou como uma interface para consultar Pokémon e evoluiu para uma aplicação desktop completa. A proposta foi evitar a aparência de uma Pokédex tradicional e organizar os dados como um sistema de pesquisa, com índice, fichas de espécie, comparações e análise de time.",
      "O mesmo código funciona no navegador e dentro do Electron. No desktop, a aplicação inicia um serviço Node local, normaliza os dados da PokéAPI, mantém cache em memória e disco e entrega a interface sem exigir que o usuário tenha Node.js ou qualquer ambiente de desenvolvimento instalado.",
    ],
    highlights: [
      "Busca por nome, número e formas como Mega e Gigantamax",
      "Filtros por tipo e geração",
      "Favoritos e times salvos localmente",
      "Team Lab com matriz de fraquezas, resistências e imunidades",
      "Move Lab com cobertura ofensiva, STAB e classe de dano",
      "Comparação lado a lado de Pokémon",
      "Interface em inglês e português do Brasil",
      "Builds para Windows e Linux com releases automatizadas",
    ],
    decisions: [
      {
        title: "Dados atrás de uma camada própria",
        text: "A interface não consome a PokéAPI diretamente. O backend local resolve espécies, formas, gerações e golpes e devolve um formato normalizado, o que reduz acoplamento e facilita cache, tratamento de erro e testes.",
      },
      {
        title: "Desktop sem abrir o renderer",
        text: "O Electron mantém nodeIntegration desativado, contextIsolation e sandbox ativos. O renderer recebe apenas uma ponte mínima para informações do sistema e atualização, enquanto toda a lógica principal continua passando pela API local.",
      },
      {
        title: "Análise que mostra os dados",
        text: "O Team Lab não esconde tudo atrás de uma nota. A matriz dos 18 tipos continua visível, e o Move Lab calcula cobertura a partir dos golpes escolhidos para que o usuário consiga entender de onde cada resultado veio.",
      },
    ],
    learnings: [
      "Empacotar e distribuir uma aplicação desktop com pipeline de release.",
      "Normalizar dados de uma API externa e trabalhar com cache e fallback.",
      "Tratar interface, lógica de domínio, persistência local e distribuição como partes do mesmo produto.",
    ],
    nextSlug: "saldo-claro",
    nextName: "SaldoClaro",
  },
  {
    slug: "saldo-claro",
    name: "SaldoClaro",
    kicker: "Finanças pessoais sem planilha complicada.",
    summary:
      "Aplicação full stack para acompanhar entradas, despesas, orçamentos, metas e recorrências em um único lugar.",
    contribution: "Modelei as regras de lançamentos, orçamentos e metas. Implementei a API com autenticação JWT, a persistência em PostgreSQL e os testes das rotinas financeiras.",
    year: "2026",
    role: "Projeto pessoal · Full stack",
    repository: "https://github.com/MatheusCamacho/saldo-claro",
    image: "/projects/saldo-claro.webp",
    imageAlt: "Dashboard de visão geral do SaldoClaro",
    secondaryImage: "/projects/saldo-claro-login.webp",
    secondaryImageAlt: "Tela de login do SaldoClaro",
    secondaryImageCaption: "Entrada do produto — autenticação e apresentação da proposta do SaldoClaro.",
    theme: "finance",
    technologies: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "PostgreSQL",
      "Flyway",
      "Docker",
      "OpenAPI",
    ],
    overview: [
      "O SaldoClaro nasceu da ideia de tornar o controle financeiro pessoal mais direto: entender quanto entrou, quanto saiu e onde o orçamento precisa de atenção sem depender de uma planilha extensa.",
      "A aplicação concentra as principais rotinas em um único produto, com interface web servida pelo próprio backend e uma API REST protegida por autenticação JWT.",
    ],
    highlights: [
      "Cadastro, login e autenticação stateless com JWT",
      "Lançamentos com filtros e exportação em CSV",
      "Orçamentos mensais por categoria",
      "Metas com aportes, retiradas e conclusão automática",
      "Receitas e despesas recorrentes",
      "Dashboard com fluxo de caixa e distribuição por categoria",
      "Tema claro/escuro e layout responsivo",
      "Documentação da API com OpenAPI / Swagger",
    ],
    decisions: [
      {
        title: "Regras no backend",
        text: "Validações importantes — como compatibilidade entre categoria e tipo de lançamento, limites de orçamento e regras de metas — ficam na camada de negócio e não dependem da interface.",
      },
      {
        title: "Organização por domínio",
        text: "O código foi separado por áreas como transaction, budget, goal, recurring, category e auth, mantendo controller, serviço, DTOs e regras relacionadas próximos entre si.",
      },
      {
        title: "Ambiente reproduzível",
        text: "Flyway versiona as mudanças de banco, enquanto Docker Compose permite subir aplicação e PostgreSQL juntos. O projeto também possui testes automatizados e pipeline de CI.",
      },
    ],
    learnings: [
      "Projetar regras de negócio antes de pensar somente na interface.",
      "Trabalhar autenticação, persistência, migrations e API como partes de um único sistema.",
      "Organizar um backend maior sem concentrar tudo em poucos arquivos ou classes.",
    ],
    nextSlug: "jobtrack",
    nextName: "JobTrack",
  },
  {
    slug: "jobtrack",
    name: "JobTrack",
    kicker: "Menos abas abertas. Mais clareza na busca.",
    summary:
      "SPA em Vue para organizar candidaturas, acompanhar etapas de processos seletivos e visualizar o andamento da busca por oportunidades.",
    contribution: "Desenvolvi a SPA em Vue e organizei o fluxo de candidaturas em um quadro por etapas. Separei os cálculos dos indicadores da interface e mantive o armazenamento no navegador.",
    year: "2026",
    role: "Projeto pessoal · Frontend",
    repository: "https://github.com/MatheusCamacho/jobtrack-vue",
    image: "/projects/jobtrack.webp",
    imageAlt: "Dashboard de visão geral do JobTrack",
    theme: "jobs",
    technologies: [
      "Vue 3",
      "Vue Router",
      "JavaScript",
      "Vite",
      "CSS",
      "localStorage",
      "node:test",
    ],
    overview: [
      "O JobTrack foi criado para transformar uma busca de emprego espalhada entre abas, anotações e mensagens em um fluxo único e fácil de acompanhar.",
      "Ele funciona inteiramente no navegador: não exige backend ou banco externo, e mantém os dados localmente para que a aplicação continue simples de executar e demonstrar.",
    ],
    highlights: [
      "Dashboard com indicadores da busca por vagas",
      "Cadastro e edição de oportunidades",
      "Quadro por etapas com drag and drop",
      "Filtros por texto e modelo de trabalho",
      "Acompanhamento de entrevistas futuras",
      "Distribuição por status e origem",
      "Persistência automática com localStorage",
      "Exportação dos dados em JSON e tema claro/escuro",
    ],
    decisions: [
      {
        title: "Estado no navegador",
        text: "A persistência usa Web Storage API. Isso elimina configuração de servidor e mantém o projeto fácil de abrir, testar e demonstrar sem sacrificar o fluxo principal do produto.",
      },
      {
        title: "Componentização",
        text: "A estrutura separa views, componentes reutilizáveis, composables, rotas e funções puras. Isso evita que regras de cálculo e estado fiquem presas aos componentes visuais.",
      },
      {
        title: "Interface próxima de produto",
        text: "O projeto não foi tratado como uma coleção de telas isoladas: filtros, indicadores, quadro, entrevistas e dados de demonstração foram pensados como partes do mesmo fluxo de uso.",
      },
    ],
    learnings: [
      "Gerenciar estado compartilhado e persistência em uma SPA.",
      "Separar regra de cálculo de componente visual para facilitar testes.",
      "Construir responsividade e temas sem depender de uma biblioteca de componentes pronta.",
    ],
    nextSlug: "uniflow",
    nextName: "UniFlow",
  },
  {
    slug: "uniflow",
    name: "UniFlow",
    kicker: "Da agenda da semana ao próximo prazo",
    summary: "Organizador acadêmico que reúne aulas, disciplinas e entregas no navegador e avisa no Android quando um prazo se aproxima ou chega.",
    contribution: "Transformei um trabalho de faculdade em um produto que uso na minha rotina. Desenvolvi a interface, a API, as integrações e o fluxo de publicação do site e do APK.",
    year: "2026",
    role: "Projeto pessoal · Web e Android",
    repository: "https://github.com/MatheusCamacho/UniFlow",
    liveUrl: "https://uniflow-brown.vercel.app/",
    image: "/projects/uniflow-hoje.webp",
    imageAlt: "Painel Hoje do UniFlow com compromissos, prazos e tarefas atrasadas",
    secondaryImage: "/projects/uniflow-agenda.webp",
    secondaryImageAlt: "Grade semanal do UniFlow com horários de aulas, entregas e um conflito de horários",
    secondaryImageCaption: "Na visão semanal, aulas e entregas ocupam a mesma grade. Os blocos em vermelho indicam um conflito de horários.",
    demo: {
      src: "/projects/uniflow-demo.mp4",
      captions: { pt: "/projects/uniflow-demo-pt.vtt", en: "/projects/uniflow-demo-en.vtt" },
      caption: "1 min 05 s · Interface em português · Legendas em português e inglês",
      description: "Com dados fictícios, registro uma entrega atrasada, encontro um conflito na agenda, defino um lembrete para a hora do prazo e abro uma tarefa pelo aviso. No fim, recupero a conclusão pelo histórico.",
    },
    theme: "uniflow",
    technologies: ["React", "TypeScript", "Vite", "Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Android", "Firebase Cloud Messaging", "Google Calendar API"],
    overview: [
      "O UniFlow começou com uma pergunta prática: o que eu preciso resolver hoje? Horários de aula, trabalhos e compromissos chegavam por lugares diferentes. Comecei pela tela Hoje, onde o que está atrasado, o que vence no dia e o próximo compromisso ficam visíveis sem abrir o calendário inteiro.",
      "À medida que comecei a usar o projeto, a semana se tornou tão importante quanto o dia. Criei uma grade que mostra aulas e entregas juntas, permite separar disciplinas por instituição e sinaliza horários sobrepostos. O histórico guarda o registro de conclusões e mudanças de prazo.",
      "O frontend usa React e TypeScript com Vite. A API usa FastAPI e SQLAlchemy, com PostgreSQL no Neon em produção. No Android, o Firebase Cloud Messaging entrega os avisos como notificações do aplicativo.",
    ],
    highlights: [
      "Painel Hoje com compromissos, entregas e resolução de tarefas atrasadas",
      "Agenda semanal com sobreposição de horários e disciplinas de várias instituições",
      "Tarefas com prioridade, esforço estimado e lembrete configurável",
      "Histórico de atividade e lixeira com restauração",
      "Notificações no Android com links para a tarefa ou o evento",
      "Importação iCalendar e integração opcional com o Google Calendar",
    ],
    decisions: [
      {
        title: "Começar pelo que exige uma ação",
        text: "No painel Hoje, uma tarefa atrasada abre opções para registrar o que aconteceu. Quem já entregou pode marcá-la como feita com atraso sem passar pelo formulário de edição.",
      },
      {
        title: "Guardar a mudança antes de sincronizar",
        text: "A API grava a edição no banco do UniFlow antes de enviar ao Google Calendar. Se a integração estiver indisponível, a alteração continua salva e o estado de sincronização fica visível.",
      },
      {
        title: "Fazer o aviso levar ao item certo",
        text: "O lembrete mostra o horário previsto antes de salvar. Ao tocar em uma notificação do Android, o app usa a referência do aviso para abrir a tarefa ou o evento associado.",
      },
    ],
    learnings: [
      "Uma agenda útil precisa representar atrasos e mudanças, além de horários planejados.",
      "Fusos, eventos de dia inteiro e sincronização exigem regras e testes próprios.",
      "O valor do lembrete depende tanto da entrega quanto do destino ao abrir a notificação.",
    ],
    nextSlug: "ordyn",
    nextName: "Ordyn",
  },
  {
    slug: "ordyn",
    name: "Ordyn",
    kicker: "Do desenho de um fluxo ao resultado da execução",
    summary: "Editor visual de automações para montar fluxos com gatilhos, condições e ações, testar caminhos e acompanhar o resultado de cada execução.",
    contribution: "Desenvolvi o editor de nós, a simulação local, a publicação de versões e o histórico de execuções. Estruturei a API e o worker para executar os fluxos publicados em espaços de trabalho.",
    year: "2026",
    role: "Projeto pessoal · Full stack",
    repository: "https://github.com/MatheusCamacho/ordyn",
    image: "/projects/ordyn-editor.webp",
    imageAlt: "Canvas do Ordyn com um fluxo de triagem de contatos e dois caminhos de saída",
    demo: {
      src: "/projects/ordyn-demo.mp4",
      captions: { pt: "/projects/ordyn-demo-pt.vtt", en: "/projects/ordyn-demo-en.vtt" },
      caption: "Modo local · Interface em português · Legendas em português e inglês",
      description: "No editor local, simulo uma triagem de contatos, altero o limite da condição e confiro o segundo caminho. Depois publico uma versão no navegador e abro as etapas e a saída da simulação.",
    },
    theme: "system",
    technologies: ["React", "TypeScript", "React Flow", "Vite", "NestJS", "PostgreSQL", "Valkey", "Vitest", "Playwright"],
    overview: [
      "Comecei pelo momento em que uma automação se torna difícil de entender: há uma regra no editor, mas o resultado sozinho não explica por que um caminho foi escolhido. Construí um canvas para desenhar a regra e um histórico que acompanha as etapas percorridas e mostra a saída.",
      "No modo local, o visitante pode experimentar o editor sem conta. Rascunhos, versões e simulações ficam no navegador. A instalação com backend oferece espaços autenticados e execução no servidor a partir de uma versão publicada.",
      "React e React Flow cuidam do canvas. O NestJS expõe a API. O PostgreSQL persiste os dados dos espaços e o Valkey apoia a fila consumida pelo worker.",
    ],
    highlights: [
      "Canvas com gatilhos, transformações, condições, ações e conexões",
      "Simulação local com entradas de exemplo e inspeção dos caminhos percorridos",
      "Rascunhos editáveis e versões publicadas numeradas",
      "Histórico de execuções com etapas, resultado e saída estruturada",
      "Execuções manuais, agendadas e por webhook em instalações com backend configurado",
    ],
    decisions: [
      {
        title: "Testar os caminhos no próprio editor",
        text: "A triagem de exemplo usa uma condição de pontuação para escolher entre duas saídas. Mudar o limite e simular de novo deixa a regra visível sem consultar serviços externos.",
      },
      {
        title: "Vincular a execução à versão publicada",
        text: "O rascunho pode continuar mudando enquanto cada execução aponta para sua versão. Isso permite consultar o grafo que produziu determinado resultado depois de uma edição.",
      },
      {
        title: "Separar edição e execução no servidor",
        text: "A API registra o pedido e o worker processa o fluxo pela fila. Assim, o editor pode consultar o andamento e guardar o resultado sem manter uma requisição aberta durante toda a execução.",
      },
    ],
    learnings: [
      "Validar conexões e caminhos antes da publicação melhora a experiência de quem está montando a automação.",
      "Registrar a versão, as etapas e a saída facilita investigar o que aconteceu depois de uma mudança.",
      "Uma simulação local oferece uma forma rápida de experimentar regras com entradas controladas.",
    ],
    nextSlug: "pokegrid",
    nextName: "POKÉGRID",
  },
  {
    slug: "bolao-da-copa",
    name: "Bolão da Copa",
    kicker: "Um sistema completo sem precisar de interface gráfica.",
    summary:
      "Aplicação de terminal em Python para cadastrar apostas, persistir dados em PostgreSQL e simular a divisão do prêmio de um bolão da Copa do Mundo.",
    contribution: "Separei a interface de terminal, as regras do bolão e o acesso ao banco. Implementei a divisão proporcional do prêmio com Decimal e testei os cálculos sem depender do PostgreSQL.",
    year: "2026",
    role: "Projeto pessoal · Python / dados",
    repository: "https://github.com/MatheusCamacho/bolao-copa-python",
    image: "/projects/bolao-copa.webp",
    imageAlt: "Interface de terminal do sistema Bolão da Copa",
    theme: "terminal",
    technologies: [
      "Python 3.11+",
      "PostgreSQL",
      "psycopg2",
      "Rich",
      "Decimal",
      "unittest",
      "Docker Compose",
    ],
    overview: [
      "O objetivo aqui não era criar uma interface web, e sim organizar regras de negócio, persistência e interação de terminal em um projeto Python pequeno, mas estruturado.",
      "O sistema permite cadastrar, alterar e excluir apostas, gerar resumos por seleção e simular a seleção campeã com divisão proporcional do prêmio entre os vencedores.",
    ],
    highlights: [
      "Cadastro de apostas com valor mínimo",
      "Listagem, alteração e exclusão com validações",
      "Resumo de quantidade e valor apostado por seleção",
      "Simulação da seleção campeã",
      "Distribuição proporcional do prêmio",
      "Valores monetários tratados com Decimal",
      "Persistência em PostgreSQL",
      "Testes das regras de negócio independentes do banco",
    ],
    decisions: [
      {
        title: "Camadas separadas",
        text: "Interface, regras de negócio e acesso ao banco ficam em módulos diferentes. A aplicação mantém UI, service e repository desacoplados mesmo sendo um projeto executado no terminal.",
      },
      {
        title: "Dinheiro sem float",
        text: "Os cálculos de aposta e premiação usam Decimal para evitar erros de ponto flutuante e tratar corretamente arredondamentos em centavos.",
      },
      {
        title: "Testes sem PostgreSQL",
        text: "As regras principais podem ser testadas sem depender do banco de dados, deixando os testes mais rápidos e focados no comportamento do domínio.",
      },
    ],
    learnings: [
      "Aplicar separação de responsabilidades mesmo em um projeto pequeno de terminal.",
      "Modelar regras financeiras com precisão e arredondamento previsível.",
      "Diferenciar regra de negócio, persistência e apresentação para facilitar manutenção e testes.",
    ],
    nextSlug: "pokegrid",
    nextName: "POKÉGRID",
  },
];

export type CaseStudyCopy = Pick<CaseStudy,
  "kicker" | "summary" | "contribution" | "role" | "imageAlt" | "secondaryImageAlt" | "secondaryImageCaption" |
  "overview" | "highlights" | "decisions" | "learnings"> & {
  demoCopy?: Pick<ProjectDemo, "caption" | "description">;
};

export function getCaseStudy(slug: string, locale: Locale): CaseStudy | undefined {
  const project = caseStudies.find((entry) => entry.slug === slug);
  if (!project || locale === "pt") return project;
  const { demoCopy, ...copy } = englishCaseStudies[project.slug];
  const demo = project.demo && demoCopy ? { ...project.demo, ...demoCopy } : project.demo;
  return { ...project, ...copy, demo };
}
import type { Locale } from "@/lib/site";
import { englishCaseStudies } from "./caseStudies.en";
