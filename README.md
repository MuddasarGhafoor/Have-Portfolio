<div align="center">

<img src="public/images/logo.svg" alt="Have Portfolio logo" width="96" />

# Have Portfolio

A personal portfolio website built with Next.js 14 (App Router), React 18 and TypeScript. It has a home page, an about page, a filterable project gallery, a Markdown-powered blog and a contact page, and every page reads its content from one data file.

[![Live Demo](https://img.shields.io/badge/Live_Demo-have--portfolio.vercel.app-FFDB6E?style=for-the-badge&logo=vercel&logoColor=black)](https://have-portfolio.vercel.app/)

![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Markdown](https://img.shields.io/badge/Blog-Markdown-000000?logo=markdown&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-FFDB6E)](LICENSE)

</div>

<p align="center">
  <img src="docs/screenshots/home.png" alt="Home page" width="100%" />
</p>

| About | Portfolio |
| :---: | :---: |
| ![About page](docs/screenshots/about.png) | ![Portfolio page with category filter](docs/screenshots/portfolio.png) |
| **Project details** | **Blog** |
| ![Project details popup](docs/screenshots/project-details.png) | ![Blog list](docs/screenshots/blog.png) |
| **Blog post** | **Contact** |
| ![Single blog post](docs/screenshots/blog-post.png) | ![Contact page with map](docs/screenshots/contact.png) |

## Table of contents

- [About](#about)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Editing content](#editing-content)
- [Deployment](#deployment)
- [Demo notice](#demo-notice)
- [Known limitations](#known-limitations)
- [License](#license)

## About

Have Portfolio is a learning project: a dark, card-based portfolio with yellow accents, set on an animated starfield background. It was built to practise the Next.js App Router with TypeScript, static generation and a Markdown blog, and to keep all of the site's content in a single data file so it can be reused as a template.

## Features

| Page | What it shows |
| --- | --- |
| **Home** | Avatar, name, role and tagline · "View my work" and "Get in touch" buttons |
| **About** | Bio · education and experience timelines · skill bars · services |
| **Portfolio** | Project grid with category filter buttons · details popup with live site and source code links |
| **Blog** | Post cards with cover image, category, date and preview text · one page per post, written in Markdown |
| **Contact** | Google Maps embed · contact details · social links · form with live validation |

### Highlights

- **One data file**: every page reads its content from [`lib/data.ts`](lib/data.ts), so nothing else needs to change to make the site your own.
- **Markdown blog**: posts are `.md` files with front matter, parsed with gray-matter and rendered with react-markdown.
- **Static generation**: `generateStaticParams` pre-renders one page per blog post, and `generateMetadata` gives each post its own tab title and description.
- **Automatic filters**: the portfolio's filter buttons are built from the project categories.
- **Accessible popup**: the project details dialog closes on <kbd>Esc</kbd> or a click outside.
- **Form validation**: the send button stays disabled until every field is valid.
- **CSS-only starfield** background, responsive layout and plain CSS (no CSS framework).

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 14](https://nextjs.org/) (App Router, static generation) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| UI | React 18, plain CSS |
| Markdown | [gray-matter](https://github.com/jonschlinkert/gray-matter), [react-markdown](https://github.com/remarkjs/react-markdown) |
| Icons | [Ionicons](https://ionic.io/ionicons) (loaded from a CDN) |
| Font | [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts) |
| Hosting | [Vercel](https://vercel.com/) |

## Project structure

```text
app/
├── about/           # About page
├── blogs/           # Blog list
│   └── [slug]/      # Single post page (reads public/blogs/<slug>.md)
├── contact/         # Contact page and form
├── portfolio/       # Project grid, category filter and details popup
├── globals.css      # Shared styles and colour variables
├── layout.tsx       # Root layout: starfield, navbar, icons and page metadata
└── page.tsx         # Home page
components/
├── Navbar.tsx       # Top navigation with the active link highlighted
└── Starfield/       # Animated background
hooks/
├── useForm.ts       # Enables the submit button only when the form is valid
└── useToggle.ts     # Small true/false toggle helper
lib/
└── data.ts          # All site content: profile, socials, timeline, skills, projects, blog list
public/
├── blogs/           # Blog posts as Markdown files
└── images/          # Logo, avatar, project, service and blog images
docs/screenshots/    # Images used in this README
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.17 or later
- [pnpm](https://pnpm.io/) (npm or yarn also work)

### 1. Clone and install

```bash
git clone https://github.com/MuddasarGhafoor/Have-Portfolio.git
cd Have-Portfolio
pnpm install
```

### 2. Run the app

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed.

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Check the code with ESLint |

## Editing content

Everything shown on the site comes from [`lib/data.ts`](lib/data.ts):

| What | Where in `data.ts` |
| --- | --- |
| Name, role, tagline, email, phone, location and map | `profile` |
| Social links | `socials` (icon names from [Ionicons](https://ionic.io/ionicons)) |
| About page | `education`, `experience`, `skills`, `services` |
| Portfolio | `projects` (filter buttons are built from the categories automatically) |
| Blog list | `blogPosts` |

### Adding a blog post

1. Create a Markdown file in `public/blogs/`, for example `public/blogs/my-new-post.md`:

   ```md
   ---
   title: "My New Post"
   author: Your Name
   date: 2025-08-01
   ---

   ## Hello

   The post content, written in Markdown.
   ```

   The post page shows the `author` and `date` from the front matter. The title, category and preview text come from `lib/data.ts`.

2. Put the cover image in `public/images/blogs/`.
3. Add an entry to `blogPosts` in `lib/data.ts` whose `slug` matches the file name (`my-new-post`).

## Deployment

The live version runs on Vercel:

1. Import the repository into [Vercel](https://vercel.com/new).
2. Keep the detected Next.js settings. No environment variables are needed.
3. Deploy.

## Demo notice

This is a learning project. The names, links, projects, blog posts and contact details on the site are placeholder data.

## Known limitations

- The contact form only works in the browser: it validates, clears itself and shows a confirmation, but it doesn't send the message anywhere. To receive messages, connect it to a service such as Formspree or EmailJS, or to a Next.js API route.
- Social links and project links point to placeholder URLs.
- Ionicons and the Poppins font load from CDNs, so they need an internet connection.

## License

The source code is released under the [MIT License](LICENSE). © 2026 Muddasar Ali Ghafoor.

The images in `public/images/` (the avatar, client logos, testimonial photos, and blog and project images) are placeholder artwork that may come from third parties, and are **not** covered by the license.

---

<div align="center">

Built by [MuddasarGhafoor](https://github.com/MuddasarGhafoor) · [Live demo](https://have-portfolio.vercel.app/)

</div>
