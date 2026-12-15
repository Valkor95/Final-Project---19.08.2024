# Storefront Architecture Roadmap

**Status:** Draft for review

## Summary

Organize the storefront around three feature folders: `catalog`, `cart`, and `checkout`. Keep the architecture shallow, migrate the remaining Bootstrap UI to MUI, and move business logic out of rendering components. Preserve the current look, routes, and shopping flows while improving responsive behavior, accessibility, and checkout reliability.

## Contributor Guidance

Add a short **Architecture Direction** section to [AGENTS.md](AGENTS.md) when the roadmap is adopted. Keep its directory map accurate throughout the migration. Record the lasting rules: organize code by storefront feature, use MUI for new and migrated UI, keep business rules and side effects outside views, and migrate one working flow at a time. Link back to this roadmap.

## Target Architecture

- Use `src/app/` for providers, routing, the storefront shell, and composition across features. Use `src/features/` for feature-owned views, hooks, and business logic. Put reusable UI, theme, and API infrastructure in `src/shared/`. Create subfolders when a feature has enough code to need them.
- Views receive data, status, and callbacks through props. They own rendering and local UI interactions. Hooks coordinate Redux, RTK Query, and form state. Plain functions handle calculations, validation, and payload construction. App-level composition wires actions across features, such as adding a catalog product to the cart.
- Keep React Router, Redux Toolkit, RTK Query, and Formik/Yup. Preserve existing URLs, integration endpoints, and the `cartCount` local storage key and item shape.

## Migration Milestones

1. **Baseline and shell.** Record key desktop and mobile screens and run the production build. Record the existing lint baseline, including two checkout hook violations. Introduce a shared MUI theme and migrate the app layout, header, footer, and category navigation away from Bootstrap components and utility classes. Check keyboard navigation and responsive layout before moving on.
2. **Catalog.** Move category, listing, and product detail code into the catalog feature. Keep route parameters and RTK Query calls at the page or hook boundary. Pass product data and cart callbacks into MUI views. Verify category navigation, direct product links, loading and empty states, and add to cart.
3. **Cart and checkout data.** Use the existing RTK Query full-catalog endpoint to match cart items to products in a shared cart read hook. Derive quantities and totals once for both screens. Remove the cart’s direct product requests and checkout’s query hooks inside loops. Move storage writes out of reducers and retain saved carts. Keep unavailable items removable and prevent checkout while any item cannot be priced.
4. **Checkout and cleanup.** Move Formik orchestration, validation, warehouse lookup, and order submission out of the form views. Submit from current Redux cart state. Ignore stale warehouse results when the city changes and prevent duplicate submissions. Preserve the cart on failure. On success, clear it, confirm the order with MUI feedback, and return home. Remove the Bootstrap stylesheet and both Bootstrap dependencies once their usages are gone, then update the lockfile.

## Acceptance Checks

- Build after each milestone and keep each change independently reviewable. Resolve lint findings as their code is migrated. Finish with a passing `npm run lint` and `npm run build`.
- Check catalog and product routes, cart reload and quantity changes, missing products, and checkout validation, failure, retry, and success. Use mocked responses and sample form data for checkout checks. Compare desktop and mobile screens against the baseline and complete the main flows by keyboard.
- Confirm the final source and dependency manifests contain no Bootstrap references, cart and checkout agree on totals, and view components have no direct network or storage calls.
