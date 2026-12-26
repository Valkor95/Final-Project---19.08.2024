# Bulletproof React architecture rules

These rules specify the target structure of the Vite storefront in `src/fb/`.
They apply the [Bulletproof React project structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md) to the existing technologies.
The storefront uses JavaScript, React Router, Redux Toolkit, RTK Query, Material UI (MUI), Formik, and Yup.
Apply the rules in stages as specified in the [migration roadmap](ROADMAP.md).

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

Make directories in a feature when the code needs them.
Typical directories are `api/`, `components/`, `hooks/`, `stores/`, `utils/`, and `assets/`.
If only one file uses a helper or style, keep them together.
Keep business rules in the applicable feature, including rules for multiple screens.
For new features in `features/`, follow the [feature expansion plan](MODULE_EXPANSION_PLAN.md).

## 2. Control imports and composition

The arrows below show which directories may import from which.

```text
app ──────► features ──────► common root directories
  └────────────────────────► common root directories
```

Paths such as `app/`, `features/`, and `lib/` are relative to `src/fb/`.

- Use app routes, providers, or layouts to connect features.
- In a feature, import only its own files and common root modules.
- Do not import a different feature or code from `app/` into a feature.
- Keep common code independent of feature rules.
- Common modules can import other common modules if the imports do not cause cycles.
- Connect related actions and data in `app/`.
- Pass callbacks, data, or React children to the applicable feature components.
- Assemble feature reducers, middleware, and providers in `app/`.
- In features, use React Redux hooks without an import of the complete store.

### Import paths

- From `app/`, import feature definitions directly from the files that define them.
- Use direct file imports between common directories.
- Use `./` for local imports from the same directory or a subdirectory.
- Export public functions, hooks, and components from the files that define them.
- Try to prevent wildcard re-exports and `index.js` files that re-export a complete feature.
- Use `@/` for imports from the source root, including paths that would start with `../`.

Vite and `jsconfig.json` use the same alias.
For example, `@/fb/config/routes.js` refers to `src/fb/config/routes.js`.

### Route examples

The catalog route imports `ProductGrid` from `@/fb/features/catalog/components/ProductGrid.jsx`.
The catalog and product routes import `addToCart` from `@/store/slices/cartCount.js`.
In milestone 3, change both imports to `@/fb/features/cart/stores/cartCount.js`.
The catalog route passes an `onAddToCart` callback to the grid.
The product route passes this callback to `ProductDetails`.
The catalog components need only this callback.

The checkout route can pass cart lines, totals, and an order confirmation callback to the checkout form.

## 3. Keep state with its owner

Apply the [Bulletproof React state management guidance](https://github.com/alan2207/bulletproof-react/blob/master/docs/state-management.md) using the tools already in the repository.

| State | Owner and mechanism |
| --- | --- |
| Local UI | React state within a component or its owning feature, such as the category menu state |
| URL | React Router paths and parameters, read by app routes |
| Server data | RTK Query cache, including the existing FakeStore product and category queries |
| Persistent client data | Cart-owned Redux slice, selectors and persistence adapter |
| Form | Formik values, Yup schema and checkout-owned delivery state |

### Components and hooks

Keep pure calculations and validation separate from rendering.
Hooks can control requests, Redux state, or form state.
Views show values and status information.
They supply callbacks for user actions.
Call hooks only at the top level of React components or custom hooks.

### Cart calculations

The cart feature matches cart entries to product data.
It calculates quantities, line prices, and totals.
It also determines if checkout is possible.

An app hook gets the catalog query result and the cart entries.
It passes the two inputs to the cart calculation.
The cart and checkout routes use the same result contract.

### Cart storage

1. At initialization, use the cart persistence adapter to restore `{ id, quantity }` entries from the `cartCount` local storage key.
2. In the app, register the listener from the cart feature.
3. After applicable state changes, use the listener to save the cart.

Keep `state.cartCount.items` compatible during migration.
Keep reducers pure.

### Checkout

The checkout feature controls form validation, warehouse lookup, request payload preparation, and submission status.
The checkout route supplies a callback that reads the current Redux cart at submission.
After order confirmation, the callback controls cart clearing and navigation.
See the [open questions about cart and checkout behavior](.scratch/storefront-architecture/map.md).

## 4. Organize requests by integration and feature

Follow the [Bulletproof React API guidance](https://github.com/alan2207/bulletproof-react/blob/master/docs/api-layer.md) for the application programming interface (API).

### FakeStore

1. Put the base URLs in `config/api.js`.
2. Put the common FakeStore RTK Query base instance in `lib/fakeStoreApi.js`.
3. Keep the existing reducer path.
4. Register the middleware once in `app/store.js`.
5. Use endpoint injection to add catalog endpoints from `features/catalog/api/` to the common instance.
6. Use endpoint injection to add the FakeStore order mutation from `features/checkout/api/` to the same instance.
7. In the app, load the endpoint declarations before the first call to their hooks.

Keep the existing endpoint names, URLs, and payload contracts.

### Nova Poshta

Put warehouse requests and their integration configuration in `features/checkout/api/`.
Use checkout hooks to report request status and errors.
Use these hooks to cancel requests or ignore obsolete responses.
Keep request details out of view components.

### Prices and data protection

Use the existing query for the complete catalog to calculate cart and checkout prices.
This prevents sequential requests for individual products and changes in the number of hook calls.
Show separate states for data loading, request failure, and unavailable products.

Do not put credentials or personal form data in logs or test fixtures.
For checkout checks, use synthetic data and controlled responses.

## 5. React, MUI and naming conventions

| Item | Name format |
| --- | --- |
| Components and component files | PascalCase |
| Hooks and functions | camelCase |
| Feature directories with more than one word | kebab-case |

Keep the existing JavaScript, JSX, and PropTypes conventions.
Follow the ESLint and Prettier settings in the repository.

Components that receive props should take a `props` parameter.
They should destructure the necessary values at the start of the function body.
Keep the default values and PropTypes.

### Component styles

Use MUI primitives and the theme for colors, spacing, breakpoints, and controls.
Follow the example in `app/layout/Header.jsx`.

1. In the same file, add a named `<componentName>Styles()` function below the component.
2. Move the `sx` definitions for the component into this function.
3. Before rendering, set `const styles = <componentName>Styles()`.
4. Refer to each named style with `sx={styles.elementName}`.

Put common style helpers in `lib/`.
Keep product styles in the applicable feature.

### Component design

Give each component a clear function and a small interface.
If only one feature uses a component, the component can stay in that feature.
Put shell components for the app in `app/layout/`.

Keep semantic landmarks, headings, accessible names, focus behavior, and keyboard navigation.
Use `memo` and `useCallback` when stable identity has a specific benefit.
See [components and styling](https://github.com/alan2207/bulletproof-react/blob/master/docs/components-and-styling.md).

## 6. Migration and verification

1. Follow the [roadmap and file inventory](ROADMAP.md).
2. Move one functional workflow at a time to its final location.
3. If the workflow needs legacy code, limit that dependency to app composition or an adapter in the app.
4. Record the milestone for removal of the temporary dependency.
5. Examine relative imports and alias imports for cycles, imports between features, and imports from `app/` into lower levels.
6. After each implementation milestone, run lint and the build.
7. Do the applicable checks for loading, empty results, success, errors, and retries.
8. Include direct URLs and page reloads with saved carts.
9. At the cleanup milestone, configure ESLint import restrictions and alias resolution to enforce the structure.

When you add automated tests, put them with the feature files that they test.
Keep common mocks in `testing/`.

The migration is complete when all these conditions are true.

- No legacy directories or temporary adapters stay.
- All callers use the target paths.
- The route and integration contracts remain the same.
- All [roadmap acceptance checks](ROADMAP.md#acceptance-checks) pass.
