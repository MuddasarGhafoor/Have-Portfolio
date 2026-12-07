# Have Portfolio

A personal portfolio website built with **Next.js 14 (App Router)**, **React 18** and **TypeScript**. It has a home page, an about page, a filterable project gallery, a markdown-powered blog and a contact page, and every page reads its content from one data file.

> This is a learning project. Names, links, projects and contact details are placeholder data.

## Features

- **Home**: intro with avatar, role, tagline and call-to-action buttons
- **About**: bio, education and experience timelines, skill bars and services
- **Portfolio**: projects filtered by category, with a details popup that closes on <kbd>Esc</kbd> or a click outside
- **Blog**: a list of posts plus one statically generated page per post, written in Markdown with front matter
- **Contact**: Google Maps embed, contact details, social links and a form with live validation
- **One data file**: all site content lives in `lib/data.ts`
- Animated starfield background, responsive layout, and plain CSS (no CSS framework)

## Tech stack

| Area            | Tool                          |
| --------------- | ----------------------------- |
| Framework       | Next.js 14 (App Router)       |
| Language        | TypeScript                    |
| UI              | React 18, plain CSS           |
| Markdown        | gray-matter, react-markdown   |
| Icons           | Ionicons (loaded from a CDN)  |
| Font            | Poppins (Google Fonts)        |
| Package manager | pnpm                          |

## Getting started

You need **Node.js 18.17 or newer** and **pnpm**.

```bash
git clone https://github.com/MuddasarGhafoor/Have-Portfolio.git
cd Have-Portfolio
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command      | What it does                     |
| ------------ | -------------------------------- |
| `pnpm dev`   | Start the development server     |
| `pnpm build` | Create a production build        |
| `pnpm start` | Serve the production build       |
| `pnpm lint`  | Check the code with ESLint       |

## Project structure

```text
app/
  layout.tsx        Root layout: starfield, navbar, icons, page metadata
  page.tsx          Home page
  about/            About page
  portfolio/        Project grid, category filter and details popup
  blogs/            Blog list
  blogs/[slug]/     Single post page (reads public/blogs/<slug>.md)
  contact/          Contact page and form
  globals.css       Shared styles and colour variables
components/
  Navbar.tsx        Top navigation with the active link highlighted
  Starfield/        Animated background
hooks/
  useForm.ts        Enables the submit button only when the form is valid
  useToggle.ts      Small true/false toggle helper
lib/
  data.ts           All site content: profile, socials, timeline, skills, projects, blog list
public/
  blogs/            Blog posts as Markdown files
  images/           Avatar, project, service and blog images
```

## Editing content

Everything shown on the site comes from [`lib/data.ts`](lib/data.ts):

| What                                           | Where in `data.ts`                                   |
| ---------------------------------------------- | ---------------------------------------------------- |
| Name, role, tagline, email, phone, location, map | `profile`                                          |
| Social links                                   | `socials` (icon names from [Ionicons](https://ionic.io/ionicons)) |
| About page                                     | `education`, `experience`, `skills`, `services`      |
| Portfolio                                      | `projects` (filter buttons are built from the categories automatically) |
| Blog list                                      | `blogPosts`                                          |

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

## Notes

- The contact form only works in the browser: it validates, clears itself and shows a confirmation, but it doesn't send the message anywhere. To receive messages, connect it to a service such as Formspree or EmailJS, or to a Next.js API route.
- Ionicons and the Poppins font load from CDNs, so they need an internet connection.

## License

Released under the [MIT License](LICENSE).
