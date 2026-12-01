# Matheus Boanova Camacho — Portfólio

Portfólio pessoal desenvolvido para apresentar meus projetos, experiências e evolução como desenvolvedor de software.

A proposta do projeto foi criar uma experiência simples, direta e visualmente marcante, com foco em tipografia, espaçamento e apresentação dos projetos, evitando o formato tradicional de portfólio baseado em cards e componentes genéricos.

## Tecnologias

* Next.js
* React
* TypeScript
* CSS
* Vercel

## Sobre o projeto

O portfólio reúne alguns dos principais projetos que desenvolvi durante meus estudos e minha evolução em desenvolvimento de software.

Entre eles:

### POKÉGRID

Aplicação desktop para exploração de dados de Pokémon, comparação de espécies, montagem de times e análise de fraquezas, cobertura de tipos e golpes.

O projeto usa Electron, Node.js e PokéAPI, possui favoritos e times salvos, filtros por geração e tipo, Move Lab, builds para Windows/Linux e pipeline de releases.

[Ver repositório](https://github.com/MatheusCamacho/pokegrid) · [Baixar versão desktop](https://github.com/MatheusCamacho/pokegrid/releases/latest)

### SaldoClaro

Aplicação full stack para gestão financeira pessoal, desenvolvida com Java, Spring Boot e PostgreSQL.

O projeto possui autenticação, lançamentos financeiros, categorias, orçamentos, metas, recorrências, dashboard e documentação da API.

[Ver repositório](https://github.com/MatheusCamacho/saldo-claro)

### JobTrack

Aplicação desenvolvida em Vue.js para organizar candidaturas de emprego e acompanhar processos seletivos.

Possui gerenciamento de candidaturas, etapas de processo, métricas e armazenamento local dos dados.

[Ver repositório](https://github.com/MatheusCamacho/jobtrack-vue)

### Bolão da Copa

Disponível na seção **Mais projetos**.

Aplicação de terminal desenvolvida em Python para gerenciamento de apostas e pontuações de um bolão de futebol.

O projeto trabalha com PostgreSQL, organização em camadas, regras de negócio e testes automatizados.

[Ver repositório](https://github.com/MatheusCamacho/bolao-copa-python)

### UniFlow

Organizador acadêmico para disciplinas, tarefas e compromissos, com agenda pesquisável e sincronização bidirecional com o Google Calendar.

[Ver repositório](https://github.com/MatheusCamacho/UniFlow)

### Outros projetos

* [Loja de Jogos API](https://github.com/MatheusCamacho/loja-jogos-api)
* [Biblioteca POO em TypeScript](https://github.com/MatheusCamacho/biblioteca-poo-typescript)

## Case studies

Os principais projetos possuem páginas próprias dentro do portfólio, onde apresento com mais detalhes:

* contexto do projeto;
* funcionalidades;
* tecnologias utilizadas;
* decisões técnicas;
* arquitetura;
* principais aprendizados.

Rotas:

```text
/projetos/pokegrid
/projetos/saldo-claro
/projetos/jobtrack
/projetos/uniflow
/projetos/bolao-da-copa
```

A home em inglês fica em `/en`. Os estudos de caso em inglês ficam em `/en/projects/<slug>`. O seletor no cabeçalho abre a página equivalente no outro idioma.

## Estrutura

```text
src/
├── app/
│   ├── api/
│   ├── (pt)/
│   └── en/
├── components/
├── data/
└── lib/

public/
└── projects/
```

## Executando localmente

Clone o repositório:

```bash
git clone https://github.com/MatheusCamacho/matheus-boanova-portfolio.git
```

Entre na pasta:

```bash
cd matheus-boanova-portfolio
```

Instale as dependências:

```bash
npm install
```

Execute o ambiente de desenvolvimento:

```bash
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

## Funcionalidades

Além da apresentação dos projetos, o portfólio possui:

* layout responsivo;
* páginas individuais para projetos;
* navegação entre case studies;
* metadata para SEO;
* Open Graph para compartilhamento;
* sitemap e robots.txt;
* links para GitHub, LinkedIn e contato;
* sistema opcional de notificação de novas visitas.

Para usar um endereço canônico específico, defina `NEXT_PUBLIC_SITE_URL`. Na Vercel, o build pode usar o domínio de produção fornecido pela plataforma.

## Alertas de visita

Configure `VISIT_ALERT_ENABLED=true`, `RESEND_API_KEY`, `VISIT_ALERT_FROM` e, opcionalmente, `VISIT_ALERT_TO` nas variáveis de produção da Vercel e refaça o deploy. O destinatário padrão é o e-mail de contato deste portfólio. Use uma chave Resend com permissão de envio e mantenha-a nas variáveis do servidor. O remetente de teste `onboarding@resend.dev` só entrega ao endereço da própria conta Resend. Se forem diferentes, configure um remetente de domínio já verificado.

O navegador solicita o aviso ao abrir uma página visível pela primeira vez em uma sessão da aba. O Resend deduplica os envios em janelas fixas de quatro horas, com um limite de seis e-mails por dia para o portfólio inteiro. A mensagem informa apenas o intervalo, sem IP, localização, dados do navegador ou endereço da página. Deploys de preview da Vercel ficam com o envio desativado.

## Experiência e formação

O portfólio também apresenta parte da minha trajetória em desenvolvimento de software, incluindo minha formação em Análise e Desenvolvimento de Sistemas e minha participação no programa CWI Crescer.

Projetos desenvolvidos durante o CWI que possuem restrições de compartilhamento não têm código ou materiais internos publicados neste repositório.

## Contato

**Matheus Boanova Camacho**

GitHub: [github.com/MatheusCamacho](https://github.com/MatheusCamacho)

LinkedIn: [Matheus Boanova Camacho](https://www.linkedin.com/in/matheus-boanova-camacho-34193b357/)

E-mail: [matheuscamachombc@hotmail.com](mailto:matheuscamachombc@hotmail.com)
