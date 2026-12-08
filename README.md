# Code Connect

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![json-server](https://img.shields.io/badge/API-json--server-2C8EBB)
![Status](https://img.shields.io/badge/status-in%20progress-orange)

**Code Connect** is a social network for developers, where each post shares an idea and a code snippet. It is being built from scratch with **Next.js 14 (App Router)** while following Alura's *Next.js 14* learning track, with a focus on **server-side rendering (SSR)**.

> 📚 This is a study project. The goal is to understand how Next.js works, step by step, rather than to ship features fast.

---

## ✨ Features

- **Post feed** with a responsive grid of cards, rendered on the server
- **Pagination** through the `?page=` query string (6 posts per page)
- **Post details page** at `/posts/[slug]`, with a highlighted card and the post's code snippet
- **Markdown to HTML** conversion of code snippets on the server, with `remark`
- **404 page** for posts that do not exist (`notFound()`)
- **Optimized images** with `next/image`, including remote covers and avatars
- **Optimized fonts** with `next/font` (Prompt, from Google Fonts)
- **Structured logs** with `winston`, written to `error.log` and `combined.log`
- **SEO metadata** through the `metadata` export

## 🧠 What I practiced

| Concept | Where it shows up |
|---|---|
| App Router and file-based routing | `src/app/page.js`, `src/app/posts/[slug]/page.js` |
| Root layout shared by every page | `src/app/layout.js` (sidebar + page content) |
| Async Server Components fetching data with `await` | Home and post details pages |
| Dynamic routes with `params` | `/posts/[slug]` |
| Reading the query string with `searchParams` | Pagination on the home page |
| `notFound()` for missing resources | Post details page |
| `next/image` with `remotePatterns` | `CardPost`, `Avatar`, `next.config.mjs` |
| `next/font` | `src/app/layout.js` |
| CSS Modules | One `*.module.css` file per component and page |
| Server-side logging | `src/logger.js` |

## 🛠️ Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) and [React 18](https://react.dev/)
- JavaScript with CSS Modules
- [json-server](https://github.com/typicode/json-server) 0.17 as a fake REST API
- [remark](https://github.com/remarkjs/remark) + [remark-html](https://github.com/remarkjs/remark-html) for Markdown
- [winston](https://github.com/winstonjs/winston) for logging

## 📁 Project structure

```
├── posts.json                    # Data served by json-server (12 posts)
├── next.config.mjs               # Allows remote images from raw.githubusercontent.com
└── src/
    ├── logger.js                 # winston logger (error.log and combined.log)
    ├── app/
    │   ├── layout.js             # Root layout: font, metadata, sidebar + content
    │   ├── globals.css
    │   ├── page.js               # Home: paginated post feed (route "/")
    │   ├── page.module.css
    │   └── posts/
    │       └── [slug]/
    │           ├── page.js       # Post details (route "/posts/:slug")
    │           └── page.module.css
    └── components/
        ├── Aside/                # Sidebar with the logo
        ├── Avatar/               # Author avatar and username
        └── CardPost/             # Post card (regular and highlighted)
```

## 🚀 Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- [Docker](https://www.docker.com/) with Docker Compose, to run PostgreSQL

### Running locally

The app reads its data from a PostgreSQL database, which runs in Docker. Next.js talks to it directly through Prisma, so there is no separate API to start.

```bash
# 1. Clone and install
git clone https://github.com/DanielGranato/code-connect-nextjs.git
cd code-connect-nextjs
npm install

# 2. Create the environment file
#    For the Docker setup use: user "postgres", password "postgres" (any value works, the
#    database uses "trust" authentication) and database "codeconnect_dev"
cp .env.example .env

# 3. Start PostgreSQL → localhost:5433 (reachable only from this machine)
docker compose up -d

# 4. Create the tables and load the seed data (author and 12 posts)
npx prisma migrate dev
npx prisma db seed

# 5. Start Next.js → http://localhost:3000
npm run dev
```

### Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Starts Next.js in development mode |
| `npm run build` | Creates the production build |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs ESLint |

## 🔄 How a page is rendered

```
Browser requests /posts/introducao-ao-react
        ↓
Next.js runs the Server Component on the server
        ↓
fetch → json-server → post data
        ↓
remark converts the Markdown snippet into HTML
        ↓
The browser receives the page already filled with content
```

Because the data is fetched on the server, there is no `useEffect`, no loading flicker, and search engines see the full content.

## 🗺️ Roadmap

This repository follows the first three courses of the track, one branch per course:

- [x] **Course 1:** Next.js fundamentals (`feature/nextjs-fundamentals`)
- [ ] **Course 2:** PostgreSQL and Prisma ORM, running with Docker (`feature/postgres-prisma`)
- [ ] **Course 3:** Server Actions (`feature/server-actions`)

Courses 4 (static site generation) and 5 (AI chatbot with the Vercel AI SDK) are built in separate repositories.

## 🙏 Credits

- Built while following Alura's **"Next.js 14: desenvolvendo aplicações robustas com alta produtividade"** track.
- Post covers and author avatars come from the course assets repository, [viniciosneves/code-connect-assets](https://github.com/viniciosneves/code-connect-assets).
