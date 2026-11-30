# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

## Update the SEO course

The hub at `/seo-course/` features the first published entry in `src/course/editions.ts`
and links to earlier editions. Add future editions above 2027 and keep each
published edition’s year and lesson slugs stable so old video links keep working.

- `/seo-course/2027/` lists that edition’s lessons and interactive scenes.
- `/seo-course/2027/lessons/<slug>/` is the written lesson and canonical URL.
- `/seo-course/2027/lessons/<slug>/play/?mode=practice` opens the exercise.
  Use `mode=teach` to record, or append a one-based `scene` or `step` to deep-link.

Keep written explanations in each scene’s `reading` field and presenter cues
in `note`. Astro generates the pages and sitemap at build time. The player
routes use `noindex` and are excluded from the sitemap. Practice answers are
stored in the browser for each edition and lesson.

See the [course authoring guide](docs/seo-course-authoring.md) for slide
and recording conventions. Run `npm test`, `npm run check` and `npm run build`
before publishing changes to the course.
