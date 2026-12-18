# ariadnadelgado.dev

My personal portfolio: who I am, what I've built and how to reach me. Available in English and Spanish.

**Live site:** [ariadnadelgado.dev](https://ariadnadelgado.dev)

![Screenshot of the portfolio home page](docs/screenshot.png)

## Features

- **Two languages.** English at `/` and Spanish at `/es`, with the browser language detected on the first visit.
- **SEO per language.** Title, description, Open Graph image, canonical URL and `hreflang` links for each version.
- **Static site.** Every page is prerendered with `nuxt generate`, so no server code runs in production.
- **Projects from data.** Projects, experience and tech stacks live in typed files, not in the templates.
- **Light motion.** Sections fade in with CSS scroll-driven animations, and the motion turns off when the system asks for reduced motion.
- **Accessible.** Semantic landmarks, labelled icon links and tap targets of at least 24px.
- **Responsive.** Built mobile first, with a menu for small screens.
- **Downloadable CV** in both languages, and a custom 404 page.

## Tech stack

| Area      | Tools                                                  |
| --------- | ------------------------------------------------------ |
| Framework | Nuxt 4, Vue 3.5, TypeScript                            |
| Styling   | Tailwind CSS 4                                         |
| i18n      | @nuxtjs/i18n                                           |
| Assets    | @nuxt/icon (Lucide, Simple Icons), @nuxt/fonts (Geist) |
| Quality   | ESLint, Prettier, `nuxt typecheck`                     |
| Hosting   | Docker, nginx, Dokploy on my own VPS                   |

## Getting started

You need Node.js 22 or later.

```bash
npm ci          # install dependencies
npm run dev     # start the dev server at http://localhost:3000
```

Other scripts:

```bash
npm run check     # lint, formatting and type check in one go
npm run generate  # build the static site into .output/public
npm run preview   # serve the built site locally
```

## Project structure

```
app/
├── components/
│   ├── layout/      # header, footer, background shapes
│   └── sections/    # one component per page section
├── data/            # profile, projects, experience, techs
├── types/           # TypeScript types for the data
├── pages/index.vue  # the single page that puts the sections together
└── error.vue        # 404 and error page
i18n/locales/        # en.json and es.json
public/              # CV PDFs, Open Graph images, project media, icons
```

## Adding a project

1. Add an entry to `app/data/projects.ts`. Set `featured: true` to show it as a large card, or leave it out to list it in the compact list.
2. Add its title and summary under `projects.<id>` in both `i18n/locales/en.json` and `es.json`.
3. For a featured project, put its poster and videos in `public/projects/`.

## Deployment

The `Dockerfile` builds the site in two stages: a Node image generates the static files, and a small nginx image serves them with long-term caching for hashed assets. Dokploy builds and redeploys the container on every push to `main`, and Traefik handles HTTPS with Let's Encrypt.

To try the production image locally:

```bash
docker build -t portfolio .
docker run --rm -p 8080:80 portfolio
```

## Roadmap

- [ ] GitHub Actions to run `npm run check` on every pull request
- [ ] Component tests
- [ ] More projects and case studies

## License

The code is released under the [MIT License](LICENSE). The CV, texts and project media are mine, so please don't reuse them.

## Contact

[LinkedIn](https://www.linkedin.com/in/ariadnadelgadosantana) · [ariadnadelgadodev@gmail.com](mailto:ariadnadelgadodev@gmail.com)
