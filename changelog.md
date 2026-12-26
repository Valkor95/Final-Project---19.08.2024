1. 15.12.2026 - Merge pull request #1: feat/0000/add-format-files

- Added ESLint and Prettier configuration files.
- Added Prettier and the import-sorting plugin as development dependencies.
- Reformatted `src/App.jsx` to match the configured style.
- Updated the lockfile for the dependency changes.

2. 15.12.2026 - feat:[0001] add architecture guides and storefront roadmap (`015a0e0`)

- Added `AGENTS.md` with repository structure, commands, coding style, and contribution guidance.
- Added `FSD_RULES.md` explaining Feature-Sliced Design concepts and conventions for complex React applications.
- Added `ROADMAP.md` and `MODULE_EXPANSION_PLAN.md` to document the storefront architecture direction, migration milestones, and future module expansion.
- Removed the unused React import from `src/main.jsx`.

3. 16.12.2026 - chore: [0002] configure root imports and scaffold FSD (PR #3, `a010efe`)

- Configured the `@` alias in Vite and editor tooling so imports such as `@/src/App.jsx` resolve from the project root.
- Added placeholder folders for `app`, `pages`, `entities/cart`, and `shared` under `src/fsd/`.
- Added Wayfinder plans with four decision tickets each for the MUI migration and the cart and checkout refactor.
- Moved repository guidance to `.agents/AGENTS.md`.
- Reformatted imports and JSX in `src/main.jsx`.

4. 19.12.2026 - chore: [0003] replace FSD migration plan with Bulletproof React (PR #4, `87c42bf`)

- Replaced `FSD_RULES.md` with `BULLETPROOF_REACT_RULES.md`, defining independent feature modules, app-level composition, direct imports, state ownership, API configuration and MUI conventions.
- Reworked `ROADMAP.md` into five migration milestones with a file-by-file destination inventory and acceptance checks for the storefront.
- Updated `MODULE_EXPANSION_PLAN.md`, `.agents/AGENTS.md` and `README.md` to align feature expansion, contributor guidance and documentation navigation with Bulletproof React.
- Updated both `.scratch/` migration maps and all eight issue files to align the MUI, cart pricing, cart persistence, warehouse selection and order submission work with the new architecture.
- Removed the empty `src/fsd/` scaffold (`app`, `pages`, `entities/cart` and `shared`) and created `src/fb/` with `app`, `assets`, `components`, `config`, `features/auth`, `hooks`, `lib`, `testing`, `types` and `utils`. Added `.gitkeep` files for the empty leaf directories, including the auth feature's `api`, `components`, `hooks`, `stores` and `types`.
- Recorded the initial verification results in `ROADMAP.md`. The production build passed with a chunk-size warning, and lint reported 171 existing errors and 2 warnings. The documentation and directory scaffold are prepared for subsequent code migration.

5. 19.12.2026 - fix: [0004] align migration paths with src/fb (PR #5, `5a71d08`)

- Corrected the target directory structure and file migration inventory in `ROADMAP.md` to place the Bulletproof React modules under `src/fb/`.
- Aligned the architecture rules, module expansion plan, contributor guidance and migration decision tickets with the same paths.
- Clarified that the planned `@/` alias would resolve from `src/`, with imports into the new architecture using `@/fb/`.

6. 19.12.2026 - fix: [0005] resolve ESLint violations and stabilize cart queries (PR #6, `f12ce29`)

- Removed unused React imports, variables and component imports, and added missing PropTypes across the storefront.
- Replaced sequential product requests in `CartWindow.jsx` with the shared RTK Query catalog request, skipping it when the cart is empty.
- Fixed checkout's Rules of Hooks violations by replacing per-item query hooks inside callbacks with a single top-level catalog query.
- Matched cart entries with catalog products by ID, derived checkout totals from the matched items and passed product data to the checkout list through props.
- Reduced the ESLint baseline from 171 errors and 2 warnings to zero errors and warnings, as recorded in the subsequent roadmap update.

7. 22.12.2026 - feat: [0006] migrate storefront shell to MUI (PR #7, `146bd0a`)

- Completed milestone 1 of the Bulletproof React migration and captured 12 desktop and mobile baseline screenshots covering the catalog, category navigation, product detail, cart and checkout.
- Moved app composition, providers, Redux store configuration, route definitions, route views, logo and shared MUI styles into `src/fb/`. Updated the Vite entry point and configured the `@/` alias to resolve from `src/`.
- Replaced the legacy shell with a responsive MUI layout, header, footer, cart badge and category navigation. Added a desktop category list and a keyboard-accessible mobile drawer with focus restoration, replacing the Redux visibility slice with local state.
- Updated legacy catalog, product detail, cart and checkout views to fit smaller screens and use MUI controls. Preserved existing storefront URLs and integrated the existing cart reducer and FakeStore API.
- Recorded successful lint and production build checks, with a 552.39 kB JavaScript chunk warning. Verified all five routes without horizontal overflow at viewport widths of 320, 390, 768, 1024 and 1440 px, plus category navigation, cart quantity changes and initial checkout keyboard navigation in Chromium.
- Updated the migration roadmap and decision tickets to mark the baseline and shell work complete. Catalog migration is the next milestone, and Bootstrap removal remains scheduled for milestone 5.

8. 23.12.2026 - refactor: [0007] standardize component props and MUI styles (PR #8, `72d0323`)

- Updated components in the app shell, catalog, cart, and checkout to destructure props at the start of the function body.
- Moved component-specific MUI `sx` definitions into named style functions below each component.
- Documented these conventions in the architecture rules, feature expansion plan, and migration roadmap.

9. 24.12.2026 - docs: [0008] rewrite project documentation in Simplified Technical English (staged)

- Revised 15 Markdown files using the writing principles of ASD-STE100 Issue 9.
- Translated the storefront requirements in `README.md` into English.
- Divided contributor instructions, architecture rules, and feature expansion procedures into shorter steps.
- Split roadmap tasks into individual checklist items and kept their completion status.
- Separated decisions from open questions in the two migration maps and eight issue files in `.scratch/`.

10. 25.12.2026 - refactor: [0009] migrate catalog endpoints to the shared FakeStore API (staged)

- Moved the FakeStore base URL to `src/fb/config/api.js` and the shared RTK Query instance to `src/fb/lib/fakeStoreApi.js`.
- Used `injectEndpoints()` in `src/fb/features/catalog/api/catalogApi.js` to add four product and category queries to the shared API.
- Updated the catalog, cart, and checkout imports to use the existing query hooks from the catalog feature.
- Kept the same request URLs, endpoint names, Redux reducer path, middleware registration, and cache settings.

11. 26.12.2026 - refactor: [0010] migrate catalog components 

- Moved category navigation, the product grid, cards, product details, and the loading and empty views to `src/fb/features/catalog/components/`.
- Moved product queries and cart actions to the app routes. The components use callbacks to add products to the cart.
- Changed the catalog route to request only the selected category when a category is active.
- Removed the cart action from **Back to menu**. The button now opens the catalog without adding a product.
- Added a loading indicator without a simulated percentage and a **Retry** button for failed requests.
- Updated the migration plans. The milestone 2 checks remain open.

12. 26.12.2026 - refactor: [0011] migrate cart state and pricing 

- Moved cart state, selectors, pure price calculations, and persistence to `src/fb/features/cart/`. The slice uses pure reducers. A persistence adapter restores entries at initialization and saves after state changes. Invalid or corrupt data falls back silently to an empty cart.
- Added `src/fb/app/hooks/useCartDetails.js`. The hook runs one catalog query, skips it when the cart is empty, and memoizes the pricing result. Cart and checkout routes use the same result.
- Moved cart components to `src/fb/features/cart/components/`: `CartList`, `CartListPreview`, `CartItem`, `CartQuantity`, `CartActions`, `CartUnavailableMessage`, `ProductImage`, `ProductTitle`, and `ProductPrice`. Components receive data and callbacks as props. They make no direct requests or storage calls.
- Updated `CatalogRoute` and `ProductRoute` to import `addToCart` from the cart feature.
- Connected cart actions through the app. The cart route shows quantity controls, removal, and clearing. The checkout route shows a read-only preview and blocks submission when any product lacks a price.
- Fixed the order payload to send `{ id, quantity }` entries, matching the original API contract.
- Updated the migration roadmap, architecture map, and MUI migration map. Marked issues 01 (cart pricing) and 02 (cart persistence) as resolved.
