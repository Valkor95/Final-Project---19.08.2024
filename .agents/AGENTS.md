# Repository Guidelines

## Project structure

The storefront uses Vite and React. The migration is in progress.
The [roadmap](../ROADMAP.md) gives the destination of each file.
Until the applicable milestone is complete, files can stay in these directories.

- `src/ROUTES/`
- `src/componets/`
- `src/store/`
- `src/utils/`
- `src/styles/`
- `src/img/`

The Vite entry point is `src/main.jsx`.
Try to exclude from commits all generated files from `dist/` or dependencies from `node_modules/`.

## Architecture

Follow the [architecture rules](../BULLETPROOF_REACT_RULES.md) for new code and code that you migrate.

- Put `catalog`, `cart`, and `checkout` in `src/fb/features/`.
- Connect features in routes or providers in `src/fb/app/`.
- For common code and assets, use `components/`, `config/`, `lib/`, `assets/`, or other directories in `src/fb/` as necessary.
- Each feature can use only its own files and common root modules.
- Import each definition directly from its file.
- Use relative imports in a feature.
- After milestone 1 configures the source alias, use it for imports from the source root.
- Use Material UI (MUI) views for display and user interaction.
- Keep business rules and requests in the applicable feature.
- Register feature stores and query infrastructure in the app.
- Migrate one functional workflow at a time.
- Keep routes, integration contracts, and saved carts compatible.
- Record temporary dependencies on legacy code in the roadmap.
- Remove each dependency at the specified milestone.

## Development commands

Run the commands from this directory.

| Command | Function |
| --- | --- |
| `npm ci` | Installs the dependencies in the lockfile. |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Makes the production bundle in `dist/`. |
| `npm run preview` | Serves the production bundle locally after the build. |
| `npm run lint` | Runs ESLint on JavaScript and JSX files. |

## Code format and names

Use the repository settings for Prettier.

- Use two spaces for indentation.
- Use single quotes, semicolons, and trailing commas.
- Set the print width to 110 characters.
- Use the configured Prettier plugin to sort imports.

Follow the existing React patterns and component structure.
Use PascalCase for React components.
Use camelCase for functions, variables, and utility modules.
If props need validation at runtime, use PropTypes.

## Tests

The project has no configured test runner, test script, automated test suite, or coverage threshold.
If the project adds a test framework, add tests for the applicable changes.

Before you submit changes, do these steps.

1. For interactive changes, examine the user interface on the development server.
2. Run `npm run lint`.
3. Run `npm run build`.

If you did not run automated tests, do not report that they passed.

## Commits and pull requests

Recent commits include merge commits and subjects with the format `type:...`.
One example is `feat:0000 add format files and set format settings`.

Prefer short subjects with an imperative verb and a type such as `feat:` or `fix:`.
If useful, include a short description of the scope.

A pull request should include these items.

- Changes that users can see
- Scope of the implementation
- Links to related work, if available
- Screenshots for visual changes
- Lint and build results
- Known limitations
