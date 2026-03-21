# Repository Guidelines

## Project Structure & Module Organization
This repository is an Astro 5 content site. Keep page routes in `src/pages/`, reusable UI in `src/components/`, and shared layouts in `src/layouts/`. Author posts in `src/data/blog/`; localized content already uses parallel paths such as `src/pages/en/`. Put site settings in `src/config.ts` and shared constants in `src/constants.ts`. Static assets live in `public/`, while generated search assets are copied to `public/pagefind/` during build and should not be edited manually.

## Build, Test, and Development Commands
Use `pnpm install` to install dependencies. Main commands:

- `pnpm run dev`: start the Astro dev server at `http://localhost:4321`
- `pnpm run build`: run `astro check`, build the site, generate Pagefind output, and refresh `public/pagefind/`
- `pnpm run preview`: serve the production build locally
- `pnpm run lint`: run ESLint across the repo
- `pnpm run format` / `pnpm run format:check`: apply or verify Prettier formatting

Run `pnpm run build` before opening a PR when you touch routing, content collections, or search-related markup.

## Coding Style & Naming Conventions
Prettier is the source of truth: 2-space indentation, semicolons, 80-column width, and LF line endings. Astro files are formatted with `prettier-plugin-astro`; Tailwind class ordering is normalized by `prettier-plugin-tailwindcss`. ESLint uses the Astro and TypeScript recommended configs and rejects `console` usage. Use PascalCase for component files like `PostActions.astro`, camelCase for utilities like `getSortedPosts.ts`, and kebab-case for content filenames like `welcome-to-astro-fusion.md`.

## Testing Guidelines
There is no dedicated automated test suite yet. Treat `pnpm run lint` and `pnpm run build` as the required validation baseline. When adding logic in `src/utils/`, prefer small pure functions so future test coverage is easy to add. For content changes, verify affected routes locally and confirm search, RSS, and OG generation still build cleanly.

## Commit & Pull Request Guidelines
The current history follows Conventional Commit style, for example `feat: add post markdown actions and meta bar polish`. Keep using prefixes such as `feat:`, `fix:`, `docs:`, and `chore:`. PRs should include a short summary, note any changed routes or content model updates, and attach screenshots for visible UI changes. Mention validation steps you ran, such as `pnpm run lint` and `pnpm run build`.

## Content & Configuration Notes
Posts in `src/data/blog/` should provide accurate frontmatter such as `title`, `description`, `pubDatetime`, and optional `tags`, `category`, or `draft`. Search only indexes pages that include `data-pagefind-body`, so preserve that marker when editing searchable templates.
