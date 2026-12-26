# MUI storefront migration within Bulletproof React

Label: wayfinder:map

## Target layout

Replace the remaining Bootstrap markup and styles with the MUI components that the storefront uses.
Follow the [architecture rules](../../BULLETPROOF_REACT_RULES.md) and the [roadmap](../../ROADMAP.md).

| Item | Location |
| --- | --- |
| App shell | `src/fb/app/layout/` |
| Common MUI configuration | `src/fb/lib/theme.js` |
| Common user interface components | `src/fb/components/` |
| Views for each feature | `src/fb/features/` |

## Migration

1. Record the baseline lint and build results.
2. In milestone 1, compare the shell with the [baseline](issues/01-visual-baseline.md).
3. Examine the [app layout][@/fb/app/layout/StorefrontLayout.jsx], [category menu][@/fb/app/layout/CategoryMenu.jsx], [header][@/fb/app/layout/Header.jsx], and [footer][@/fb/app/layout/Footer.jsx].
4. Milestone 2 moved [category navigation][@/fb/features/catalog/components/CategoryNavigation.jsx] and the product views to the catalog feature.
5. The category menu supplies the category list, query status, and callbacks to the navigation component.
6. Verify the catalog before you move the cart and checkout components in milestones 3 and 4.
7. Milestone 3 moved the cart components to `src/fb/features/cart/components/`.
8. At each implementation milestone, run lint and the build.

The app layout supplies shell data such as the cart badge count.
The app provider applies the theme.
In milestone 4, show a notification after a successful order. Keep it visible when the route changes.

## Checks and decisions

- Examine the home, category, product, cart, and checkout routes.
- Include direct product links, cart badge changes, quantity changes, narrow screens, and keyboard navigation.
- Before the final checkout message decision, refer to the [availability and order rules](../storefront-architecture/map.md).
- The open checkout questions do not prevent catalog verification.
- Use `grilling` and `domain-modeling` for decisions about behavior.
- To compare navigation options for different screen widths, use `prototype`.

## Decisions

The [MUI layout](issues/02-mui-shell.md) uses a category disclosure control on desktop screens.
Below 900 px, it uses a temporary drawer.

Keep the app layout in `src/fb/app/layout/`.
Keep feature views in their applicable features.
Put the theme and common controls in common root directories.
Remove Bootstrap in milestone 5.

## Open issues

- [03 Checkout feedback](issues/03-checkout-feedback.md) (milestone 4)
- [04 Bootstrap removal](issues/04-bootstrap-removal.md) (milestone 5)

## Open question

After removal of Bootstrap styles, which style changes outside the shell do the visual comparisons show?

## Exclusions

- Visual redesign
- Upgrade to a new major version of MUI
- Search, accounts, or new routes as part of the header replacement

[@/fb/app/layout/StorefrontLayout.jsx]: ../../src/fb/app/layout/StorefrontLayout.jsx
[@/fb/app/layout/CategoryMenu.jsx]: ../../src/fb/app/layout/CategoryMenu.jsx
[@/fb/app/layout/Header.jsx]: ../../src/fb/app/layout/Header.jsx
[@/fb/app/layout/Footer.jsx]: ../../src/fb/app/layout/Footer.jsx
[@/fb/features/catalog/components/CategoryNavigation.jsx]: ../../src/fb/features/catalog/components/CategoryNavigation.jsx
