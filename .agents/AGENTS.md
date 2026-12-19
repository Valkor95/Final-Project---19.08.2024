# Repository Guidelines

## Project Structure & Module Organization

This repository is a Vite React storefront undergoing the migration described in [ROADMAP.md](../ROADMAP.md). Until the relevant milestone is complete, existing files may live in `src/ROUTES/`, `src/componets/`, `src/store/`, `src/utils/`, `src/styles/` and `src/img/`. The roadmap maps these files to their final destinations. `src/main.jsx` is the Vite entry point. Avoid committing generated `dist/` output or `node_modules/`.

## Architecture Direction

Follow [BULLETPROOF_REACT_RULES.md](../BULLETPROOF_REACT_RULES.md) for all new and migrated code.

- Organize business capabilities under `src/fb/features/` (`catalog`, `cart`, `checkout`) and compose them under `src/fb/app/`. Use `components/`, `config/`, `lib/`, `assets/` and other common directories under `src/fb/` as needed.
- Features depend on their own files and common root modules. Compose across features in app routes or providers. Import defining files directly, using relative imports within a feature and the source alias after milestone 1 configures it.
- Keep MUI views focused on rendering and interactions, colocate business rules and requests with their owning feature, and register feature stores and query infrastructure in app composition.
- Migrate one working flow at a time, preserving routes, integration contracts and saved carts. Track temporary legacy dependencies in the roadmap and remove them at their assigned milestones.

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
