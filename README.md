# Code Connect

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Prisma](https://img.shields.io/badge/Prisma-5.22-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-4169E1?logo=postgresql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

Code Connect is a social network for developers, where each post shares an idea and a code snippet. It is a full-stack application built with the **Next.js 14 App Router**: pages are rendered on the server and read from a **PostgreSQL** database through **Prisma**, with no separate backend.

This is a study project, built while following Alura's *Next.js 14* learning track. The goal is to understand how the framework works, step by step, rather than to ship features quickly.

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Database](#database)
- [Available scripts](#available-scripts)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Roadmap](#roadmap)
- [Credits](#credits)

## Features

- Post feed rendered on the server, laid out as a responsive card grid
- Search by post title (case-insensitive), kept across pages
- Pagination through the `?page=` query string, six posts per page, newest first
- Post details page with the author and a code snippet converted from Markdown on the server
- Likes, saved on the server with a Server Action and a pending spinner while the request runs
- Comments, posted from a modal built on the native `<dialog>` element, listed newest first
- Replies to comments, loaded on demand from a Route Handler
- Custom 404 page and a client-side error page
- Optimized images with `next/image` (including remote covers and avatars) and fonts with `next/font`
- Structured server-side logging with `winston`

## Tech stack

| Area | Technology |
|---|---|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) and [React 18](https://react.dev/) |
| Language | JavaScript |
| Styling | CSS Modules |
| Database | [PostgreSQL 15](https://www.postgresql.org/), running in Docker |
| ORM | [Prisma](https://www.prisma.io/) 5.22 |
| Mutations | [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations) (likes, comments and replies) |
| Markdown | [remark](https://github.com/remarkjs/remark) and [remark-html](https://github.com/remarkjs/remark-html) |
| Logging | [winston](https://github.com/winstonjs/winston) |

## Architecture

The Next.js server is the backend. Pages are Server Components that query the database directly, so the browser receives HTML that is already filled with content. There is no REST API between the page and the database.

```
Browser
   |  GET /?q=react&page=1
   v
Next.js server (Server Component)
   |  db.post.findMany({ where, skip, take, orderBy, include })
   v
Prisma Client
   |  SQL
   v
PostgreSQL (Docker, 127.0.0.1:5433)
```

Writes go through **Server Actions**: forms call functions marked with `'use server'`, which update the database and then call `revalidatePath` so the affected pages are rendered again with fresh data.

The only HTTP endpoint is a **Route Handler** (`GET /api/comment/[id]/replies`). It exists because replies are loaded on demand, after the page is already in the browser, so the client needs a URL to call.

Because data is fetched on the server, the page needs no `useEffect`, shows no loading flicker, and search engines see the full content. Database code and credentials never reach the browser.

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- [Docker](https://www.docker.com/) with Docker Compose

### Setup

```bash
# 1. Clone the repository and install dependencies
git clone https://github.com/DanielGranato/code-connect-nextjs.git
cd code-connect-nextjs
npm install

# 2. Create the environment file (see "Environment variables" below)
cp .env.example .env

# 3. Start PostgreSQL
docker compose up -d

# 4. Create the tables and load the seed data
npx prisma migrate dev
npx prisma db seed

# 5. Start the development server
npm run dev
```

The application is then available at [http://localhost:3000](http://localhost:3000).

On later runs, only steps 3 and 5 are needed: start the database if it is not running, then start Next.js. The data persists in a Docker volume.

## Environment variables

Configuration is read from a `.env` file at the project root. This file is ignored by Git. `.env.example` documents the expected format.

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string used by Prisma |

The format is:

```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5433/DATABASE?schema=public"
```

For the Docker setup in this repository, use:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/codeconnect_dev?schema=public"
```

The user is the default `postgres` user and the database is `codeconnect_dev`, as defined in `docker-compose.yaml`. The container uses `trust` authentication, so the password is not checked, but the connection string still needs a value in that position.

## Database

### Docker

PostgreSQL runs in a container defined in `docker-compose.yaml`:

- **Image:** `postgres:15-alpine`
- **Port:** the container's port 5432 is published on host port **5433**, to avoid clashing with a PostgreSQL installed locally. It is bound to `127.0.0.1`, so the database accepts connections only from your own machine.
- **Persistence:** data is stored in the named volume `postgres_data`, so it survives restarting or recreating the container.
- **Authentication:** `POSTGRES_HOST_AUTH_METHOD: trust` means there is no password. This is acceptable for local development only, which is why the port is not exposed to the network. Never use this configuration in production.

| Command | Effect |
|---|---|
| `docker compose up -d` | Starts the database in the background |
| `docker compose stop` | Stops the container and keeps the data |
| `docker compose down` | Removes the container and keeps the data |
| `docker compose down -v` | Removes the container **and the data volume** |

### Data model

The schema is defined in `prisma/schema.prisma`:

- **User:** `id`, `name`, `username` (unique), `avatar`
- **Post:** `id`, `cover`, `title`, `slug` (unique), `body`, `markdown`, `likes` (default 0), `createdAt`, `updatedAt`, and `authorId`, which references `User`
- **Comment:** `id`, `text`, `createdAt`, `updatedAt`, `authorId` (references `User`), `postId` (references `Post`) and an optional `parentId`, which points to another `Comment` and turns it into a reply

### Migrations and seed

```bash
# Apply migrations (creates the tables)
npx prisma migrate dev

# Load the seed data: one author and 12 posts
npx prisma db seed

# Optional: browse the data in a web interface
npx prisma studio
```

The seed script (`prisma/seed.js`) uses `upsert`, so running it more than once does not duplicate data.

To start over from an empty database, remove the volume and repeat the setup:

```bash
docker compose down -v
docker compose up -d
npx prisma migrate dev
npx prisma db seed
```

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Starts Next.js in development mode |
| `npm run build` | Creates the production build |
| `npm run start` | Runs the production build |
| `npm run lint` | Runs ESLint |

## Routes

| Route | Description |
|---|---|
| `/` | Post feed with search (`?q=`) and pagination (`?page=`) |
| `/posts/[slug]` | Post details, comments and replies |
| `/api/comment/[id]/replies` | `GET`: replies of a comment, as JSON, oldest first |
| Any other path | Custom 404 page |

## Project structure

```
.
├── docker-compose.yaml          # PostgreSQL service and data volume
├── .env.example                 # Template for the environment file
├── next.config.mjs              # Allows remote images from raw.githubusercontent.com
├── prisma/
│   ├── schema.prisma            # Data model (User, Post and Comment)
│   ├── migrations/              # SQL migrations
│   ├── seed.js                  # Initial data
│   └── db.js                    # Shared Prisma Client instance
└── src/
    ├── logger.js                # winston logger (error.log and combined.log)
    ├── app/
    │   ├── layout.js            # Root layout: font, metadata, sidebar, search
    │   ├── page.js              # Home: searchable, paginated feed
    │   ├── error.js             # Error page (Client Component)
    │   ├── not-found.js         # 404 page
    │   ├── _error/              # Assets for the error pages (private folder)
    │   ├── actions/
    │   │   └── index.js         # Server Actions: likes, comments and replies
    │   ├── api/comment/[id]/replies/
    │   │   └── route.js         # Route Handler: replies of a comment
    │   └── posts/[slug]/
    │       └── page.js          # Post details
    └── components/
        ├── Aside/               # Sidebar with the logo
        ├── Avatar/              # Author avatar and username
        ├── Button/              # Primary button
        ├── CardPost/            # Post card, like button and comment count
        ├── Comment/             # A single comment
        ├── CommentList/         # Comments section of a post
        ├── Heading/             # Page heading
        ├── IconButton/          # Icon-only button
        ├── Modal/               # Reusable modal on the native <dialog>
        ├── ModalComment/        # Modal with the comment form
        ├── ModalReply/          # Modal with the reply form
        ├── Replies/             # Replies of a comment, loaded on demand
        ├── SearchForm/          # Title search field
        ├── Spinner/             # Loading indicator
        ├── SubmitButton/        # Submit button with pending state
        ├── Subheading/, Textarea/
        └── icons/               # SVG icons
```

## Roadmap

This repository follows the first three courses of the track, with one branch per course:

- [x] **Course 1:** Next.js fundamentals (`feature/nextjs-fundamentals`)
- [x] **Course 2:** PostgreSQL and Prisma ORM, running with Docker (`feature/postgres-prisma`)
- [x] **Course 3:** Server Actions (`feature/server-actions`)

Courses 4 (static site generation) and 5 (AI chatbot with the Vercel AI SDK) are built in separate repositories.

## Credits

- Built while following Alura's **"Next.js 14: desenvolvendo aplicações robustas com alta produtividade"** track.
- Post covers and author avatars come from the course assets repository, [viniciosneves/code-connect-assets](https://github.com/viniciosneves/code-connect-assets).
