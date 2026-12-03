# CLAUDE.md — Code Connect (Next.js 14)

## Sobre o projeto

Code Connect é uma rede social para pessoas desenvolvedoras, construída do zero durante a trilha da Alura **"Next.js 14: desenvolvendo aplicações robustas com alta produtividade"**.

Este é um **projeto de estudo**: o objetivo é aprender Next.js seguindo as aulas passo a passo, e não entregar funcionalidades o mais rápido possível.

## Como trabalhar comigo neste projeto

- **Siga o ritmo das aulas.** Altere apenas o que eu pedir explicitamente. Não adiante etapas, não crie arquivos nem instale pacotes por conta própria.
- **Explique antes de fazer.** Para qualquer alteração, comece pela visão geral: onde o trecho se encaixa no projeto, quando ele é executado (no servidor ou no navegador, no build ou a cada requisição) e por que ele é necessário.
- **Mostre o escopo antes de executar.** Antes de alterações em vários arquivos, liste o que será criado, alterado e removido, e espere a minha confirmação.
- **Respeite as escolhas do curso**, mesmo quando houver alternativas mais modernas. Se existir uma forma mais atual, mencione em uma linha, sem aplicar.
- Responda em português.

## Stack

- Next.js 14 com **App Router**, código em `src/app/`
- **JavaScript** (como no curso)
- PostgreSQL + Prisma ORM, rodando com Docker (a partir do curso 2)
- Deploy contínuo (a definir conforme o curso)

## Organização do repositório

O Code Connect atravessa os três primeiros cursos da trilha. Cada curso tem a sua branch, que entra no `main` ao final:

| Branch                       | Curso                                             |
|------------------------------|---------------------------------------------------|
| `feature/nextjs-fundamentals` | 1. Next.js: conheça o framework React            |
| `feature/postgres-prisma`     | 2. Next.js: construa suas aplicações com Postgres e Prisma |
| `feature/server-actions`      | 3. Next.js: construindo com Server Actions       |

- Um commit por aula ou etapa, com mensagens no padrão Conventional Commits, em inglês.
- Os cursos 4 (Meteora, SSG) e 5 (chatbot com Vercel AI SDK) ficam em repositórios próprios.

## Roadmap (não implementar agora)

Temas importantes que esta trilha não cobre e que serão estudados depois, de preferência na migração do projeto **Le Scent Atelier** (repositório `le-scent-atelier-nextjs`), e não neste:

- Next.js com **TypeScript**
- **Autenticação**
- **Testes** com Jest (ou Vitest) e Testing Library
- **Migração** de um projeto React existente para Next.js
- Integração com uma **API própria em FastAPI**

Esta seção é só um registro de planejamento: nenhum desses itens deve ser implementado neste repositório.
