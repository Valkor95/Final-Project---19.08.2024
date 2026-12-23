# Extending the Bulletproof React storefront

Add product capabilities to `src/fb/features/` as their workflows become concrete. The first three features are `catalog`, `cart` and `checkout`. Follow the [architecture rules](BULLETPROOF_REACT_RULES.md) and the [roadmap](ROADMAP.md) when introducing more.

Paths such as `features/`, `app/` and `config/` below are relative to `src/fb/`.

## Adding a feature

1. Define the capability, the data it owns, and the operations callers need.
2. Create the feature directory and add `components/`, `api/`, `hooks/`, `stores/` or `utils/` as the implementation requires. Keep feature-specific files together.
3. Export the necessary operations and components from their defining files. Use them directly from an app route or provider.
4. Register any reducers, query endpoints and routes through app composition. Reuse common UI, configuration and configured infrastructure through root directories.
5. Compose integrations with other capabilities in `app/` using explicit callbacks, values or children. Verify the new flow and audit its imports.
6. Follow the [component conventions](BULLETPROOF_REACT_RULES.md#5-react-mui-and-naming-conventions): destructure props inside the component and use named style functions below the component for its MUI `sx` definitions.

## Example of future expansion

If order history becomes a real requirement, introduce `features/orders/` with order queries, a history component and the hooks that support it. Add a route under `app/routes/` that uses the orders feature. Add a route path in `config/routes.js`. If displaying product information requires catalog data, the app route can read the catalog feature and pass the needed values to the orders component. Order rules remain in `features/orders/`.

Accounts, wishlists and seller workflows can follow the same pattern. Staff or seller experiences can start as a distinct set of app routes. Reassess deployment boundaries if independent release cycles or deployment requirements arise.

## Acceptance checks

- A new feature can be added through its own directory and app composition, with no feature-to-feature imports or dependency cycles.
- Common modules remain usable independently of business features.
- Existing catalog navigation, cart persistence, totals and checkout flows continue to work. Run lint, build and the relevant desktop, mobile and keyboard checks.
