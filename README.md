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

- `/seo-course` contains the syllabus and written lessons.
- `/seo-course/play?lesson=keyword-research&mode=practice` opens an interactive lesson.
  Use `mode=teach` to record. Add one-based `scene` and `step` parameters to share a specific point.

Keep lesson slugs stable for video links. Use each scene’s `reading` field for
written explanations and `note` for presenter cues. Practice answers are stored
in the browser under the course year and lesson slug.

The shared player stays out of search and the sitemap. When the course is
ready to launch, set `courseIndexable` to `true` in `src/course/config.ts` to
enable indexing and sitemap inclusion for the course page.

See the [course authoring guide](docs/seo-course-authoring.md) for slide
and recording conventions. Run `npm test`, `npm run check` and `npm run build`
before publishing changes to the course.
