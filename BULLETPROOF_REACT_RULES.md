# Bulletproof React architecture rules

These rules define the target architecture for this Vite storefront under `src/fb/`. They apply the [Bulletproof React project structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md) to the existing JavaScript, React Router, Redux Toolkit, RTK Query, MUI, and Formik/Yup stack. Follow the [migration roadmap](ROADMAP.md) to introduce them incrementally.

## 1. Organize by capability

| Directory | Responsibility |
| --- | --- |
| `src/fb/app/` | Application entry component, routes, providers, storefront layout, store configuration and composition across features |
| `src/fb/features/catalog/` | Categories, product queries, catalog listing, product details and product presentation |
| `src/fb/features/cart/` | Cart items, quantities, pricing, persistence and cart presentation |
| `src/fb/features/checkout/` | Contact and delivery forms, validation, warehouse lookup and order submission |
| `src/fb/components/` | Reusable application-wide UI and MUI primitives |
| `src/fb/assets/` | Global images and other static assets |
| `src/fb/config/` | Route paths, integration configuration and environment values |
| `src/fb/lib/` | Configured API infrastructure, MUI theme and generic library adapters |
| `src/fb/hooks/`, `src/fb/utils/` | Application-wide hooks and pure utilities, introduced when used |
| `src/fb/stores/`, `src/fb/testing/` | Global state independent of features, shared test setup and mocks, introduced when needed |

Create folders within a feature as code needs them. Typical folders are `api/`, `components/`, `hooks/`, `stores/`, `utils/` and `assets/`. Keep one-off helpers and styles beside their consumers. Use feature-owned files for business rules, even if multiple screens use them. Add future capabilities under `features/` using the same rules in [MODULE_EXPANSION_PLAN.md](MODULE_EXPANSION_PLAN.md).

## 2. Control imports and composition

The arrows below show which directories may import from which.

```text
app ──────► features ──────► common root directories
  └────────────────────────► common root directories
```

- An app route, provider or layout may combine multiple features. A feature can use its own files and common root directories. Common modules can depend on other common modules without creating cycles.
- Keep feature-to-feature imports and imports from features into `app/` out of the target architecture. Compose related actions and data in `app/`. Pass callbacks, data or React children to the relevant feature components.
- Keep common code independent of feature-specific rules. Assemble feature reducers, middleware and providers in `app/` so features can use React Redux hooks without importing the assembled store.
- Import the defining file directly across features' interfaces from `app/` and across common directories. Use relative imports inside a feature. Export the functions, hooks and components intended for callers from their own files. Avoid feature-wide `index.js` barrels and wildcard re-exports.
- Use `@/` for imports rooted at `src/`. Vite and `jsconfig.json` share this alias, so `@/fb/config/routes.js` resolves to `src/fb/config/routes.js`.

Paths such as `app/`, `features/` and `lib/` in these rules are relative to `src/fb/`. For example, the catalog route imports `ProductGrid` from `@/fb/features/catalog/components/ProductGrid.jsx` and the `addToCart` action from `@/fb/features/cart/stores/cartCount.js`. It passes an `onAddToCart` callback to the grid. Catalog components only need the callback. A checkout route can likewise supply cart lines, totals and an order confirmation callback to a checkout form.

## 3. Keep state with its owner

Apply the [Bulletproof React state management guidance](https://github.com/alan2207/bulletproof-react/blob/master/docs/state-management.md) using the tools already in the repository.

| State | Owner and mechanism |
| --- | --- |
| Local UI | React state within a component or its owning feature, such as the category menu state |
| URL | React Router paths and parameters, read by app routes |
| Server data | RTK Query cache, including the existing FakeStore product and category queries |
| Persistent client data | Cart-owned Redux slice, selectors and persistence adapter |
| Form | Formik values, Yup schema and checkout-owned delivery state |

- Separate pure calculations and validation from rendering. Hooks may coordinate requests, Redux or form state. Views render values and statuses and expose callbacks for user actions. Hooks execute at the top level of React components or custom hooks.
- Cart owns the calculation that joins cart entries with product data and derives quantities, priced lines, totals and checkout eligibility. An app-level hook obtains the catalog query result and cart items and passes them to that calculation. Both cart and checkout routes use the same result contract.
- Restore the existing `cartCount` local storage key and `{ id, quantity }` entries through a cart persistence adapter at store initialization. Keep `state.cartCount.items` compatible during migration. Write after relevant state changes via a cart-owned listener registered by the app. Keep reducers pure.
- Checkout owns form validation, warehouse lookup, request payload construction and submission status. The checkout route supplies a callback that reads the current Redux cart at submission and handles confirmed orders by coordinating cart clearing and navigation. See the [cart and checkout decisions](.scratch/storefront-architecture/map.md) for open behavior questions.

## 4. Organize requests by integration and feature

The [Bulletproof React API guidance](https://github.com/alan2207/bulletproof-react/blob/master/docs/api-layer.md) informs this project's request organization.

- Put the shared FakeStore RTK Query base instance in `lib/fakeStoreApi.js` and base URLs in `config/api.js`. Preserve the existing reducer path and register its middleware once in `app/store.js`.
- Declare catalog endpoints under `features/catalog/api/` and the FakeStore order mutation under `features/checkout/api/` using endpoint injection into the common instance. Ensure app composition loads feature endpoint declarations before their hooks are used. Preserve existing endpoint names, URLs and payload contracts.
- Place Nova Poshta warehouse requests under `features/checkout/api/` with their integration-specific configuration. Expose request status, error and cancellation or stale-response handling through checkout hooks. Keep request details out of rendering components.
- Use the existing full-catalog query for cart and checkout pricing to avoid sequential per-item requests and dynamic numbers of hooks. Keep loading, request failure and unavailable-product states distinct. Keep credentials and personal form values out of logs and test fixtures. Use synthetic data and controlled responses for checkout verification.

## 5. React, MUI and naming conventions

- Use PascalCase component names and files, camelCase hooks and functions, and kebab-case names for multiword feature directories. Keep the current JavaScript/JSX format and PropTypes conventions. Follow the repository's ESLint and Prettier configuration.
- Components that receive props should accept a `props` parameter and destructure the required values at the beginning of the function body, preserving defaults and PropTypes.
- Use MUI primitives and the theme for colors, spacing, breakpoints and controls. Move component-specific `sx` definitions into a named `<componentName>Styles()` function below the component in the same file, initialize `const styles = <componentName>Styles()` before rendering, and reference named entries through `sx={styles.elementName}`. Follow `app/layout/Header.jsx` as the example. Put commonly reused style helpers in `lib/` and product-specific styles within the owning feature.
- Preserve semantic landmarks, headings, accessible names, focus behavior and keyboard navigation. Use `memo` and `useCallback` where stable identity has a concrete benefit. See [components and styling](https://github.com/alan2207/bulletproof-react/blob/master/docs/components-and-styling.md).
- Extract components with a clear responsibility and small interface. A component with only a single feature consumer can remain in that feature. App-specific shell components live under `app/layout/`.

## 6. Migration and verification

- Follow the [roadmap and file inventory](ROADMAP.md). Move one working flow at a time into its final destination. When a migrated flow still needs legacy code, limit the temporary dependency to app-level composition or an adapter there, and record its removal milestone.
- Review imports for feature-to-feature dependencies, imports into `app/` from lower-level code, and cycles. Include both relative and alias paths in the audit. Configure ESLint import restrictions and alias resolution in the cleanup milestone to enforce the new structure.
- Run lint and build after each implementation milestone. Exercise relevant loading, empty, success, error and retry scenarios, including direct URLs and saved-cart reloads. When automated tests are introduced, colocate them with the feature files they exercise and keep shared mocks in `testing/`.
- Finish migration when the legacy folders and temporary adapters are gone, all callers use the target paths, the route and integration contracts are preserved, and the [roadmap acceptance checks](ROADMAP.md#acceptance-checks) pass.
