# Repository Guidelines

## Project Structure & Module Organization

This repository is a Vite React storefront. Application entry points are `src/main.jsx` and `src/App.jsx`; route pages live in `src/ROUTES/`. Reusable UI is under `src/componets/` (preserve this existing directory spelling), Redux Toolkit setup and API slices are in `src/store/`, shared route/API helpers are in `src/utils/`, styles are in `src/styles/`, and images are in `src/img/`. There is no separate test directory. Keep new code near the feature it supports and avoid committing generated `dist/` output or `node_modules/`.

## Build, Test, and Development Commands

Run these from this directory:

- `npm ci` installs the lockfile-defined dependencies.
- `npm run dev` starts the Vite development server.
- `npm run build` creates the production bundle in `dist/`.
- `npm run preview` serves the production bundle locally after building.
- `npm run lint` runs ESLint across JavaScript and JSX files.

No test runner or test script is currently configured. For changes, run the linter and production build; add focused tests if a test framework is introduced.

## Coding Style & Naming Conventions

Use the repository's Prettier settings: two spaces, single quotes, semicolons, trailing commas, and a 110-character print width. Sort imports with the configured Prettier plugin. Follow existing React patterns and component organization; use PascalCase for React components and camelCase for functions, variables, and utility modules. Use PropTypes where component props need runtime validation.

## Testing Guidelines

There is no established automated test suite or coverage threshold. Verify UI behavior in the development server for interactive changes, and run `npm run lint` and `npm run build` before submitting. Do not claim automated tests passed when none were run.

## Commit & Pull Request Guidelines

Recent history uses a `type:...` style (for example, `feat:0000 add format files and set format settings`) alongside merge commits. Prefer concise imperative subjects with a type such as `feat:` or `fix:` and a short scope when useful. Pull requests should explain user-visible behavior and implementation scope, link related work when available, and include screenshots for visual changes. Note lint/build results and any known limitations.
