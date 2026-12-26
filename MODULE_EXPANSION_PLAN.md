# Extending the Bulletproof React storefront

When you know the workflow for a new feature, add the feature to `src/fb/features/`.
The first three features are `catalog`, `cart`, and `checkout`.
For subsequent features, follow the [architecture rules](BULLETPROOF_REACT_RULES.md) and the [roadmap](ROADMAP.md).

Paths such as `features/`, `app/`, and `config/` are relative to `src/fb/`.

## How to add a feature

1. Specify the function of the feature.
2. Identify the data that the feature controls.
3. Specify the operations that callers need.
4. Make a directory for the feature.
5. In that directory, add `components/`, `api/`, `hooks/`, `stores/`, or `utils/` as necessary.
6. Keep all files for the feature together.
7. Follow the [component conventions](BULLETPROOF_REACT_RULES.md#5-react-mui-and-naming-conventions).
8. Destructure props inside the component.
9. Put MUI `sx` definitions in named style functions below the component.
10. Export the necessary operations and components from the files that define them.
11. Use these exports directly in an app route or provider.
12. Register the applicable reducers, query endpoints, and routes in the app.
13. Use the common interface components, configuration, and configured infrastructure from the root directories.
14. In `app/`, connect features with explicit callbacks, values, or React children.
15. Make sure that the new workflow operates correctly.
16. Follow the [import rules](BULLETPROOF_REACT_RULES.md#import-paths). Use `./` for local paths and `@/` for paths that would start with `../`.

## Example of an order history feature

If order history becomes a requirement, use this procedure.

1. Make the `features/orders/` directory.
2. Add the order queries, the history component, and its hooks to this directory.
3. Keep the order rules in `features/orders/`.
4. Add a route for the orders feature in `app/routes/`.
5. Add the route path to `config/routes.js`.

If the component needs catalog data for product information, the app route can get the data from the catalog feature.
The route can then pass the necessary values to the orders component.

You can use the same structure for accounts, wishlists, and seller workflows.
Staff and seller interfaces can start with separate groups of app routes.
If features need independent releases or deployments, examine the deployment boundaries again.

## Acceptance checks

- Make sure that the feature needs only its own directory and app composition.
- Make sure that no feature imports a different feature.
- Make sure that there are no dependency cycles.
- Make sure that common modules operate independently of business features.
- Make sure that catalog navigation, cart storage, totals, and checkout continue to operate correctly.
- Run lint and the build.
- Do the applicable desktop, mobile, and keyboard checks.
