# MUI storefront migration within Bulletproof React

Label: wayfinder:map

## Destination

Replace remaining Bootstrap markup and styles with the MUI components already used in the storefront. Place the app shell in `src/fb/app/layout/`, shared MUI configuration in `src/fb/lib/theme.js`, common reusable UI in `src/fb/components/`, and capability-specific views in `src/fb/features/`. Follow the [architecture rules](../../BULLETPROOF_REACT_RULES.md) and [roadmap](../../ROADMAP.md).

## Notes

- Capture the visual baseline and migrate the shell in milestone 1. The existing source includes the [app layout](../../src/App.jsx), [base template](../../src/componets/BaseTemplate/BaseTemplate.jsx), [header](../../src/componets/Headers/HeaderHome/HeaderHome.jsx) and [footer](../../src/componets/Footers/Footer.jsx). The [category sidebar](../../src/componets/Sidebar/Sidebar.jsx) already uses MUI and will move into the catalog feature in milestone 2. Compose it in the app layout with explicit inputs and callbacks.
- Move feature-specific catalog, cart and checkout components during their corresponding milestones. The app layout supplies shell-level data such as the cart badge count. The app provider applies the theme, and checkout reports successful submission through app-level feedback that survives navigation.
- Check the existing home, category, product, cart and checkout routes. Cover direct product links, cart badge and quantity changes, narrow screens and keyboard navigation. Record baseline lint and build results and run both commands at each implementation milestone.
- Use the [cart and checkout architecture map](../storefront-architecture/map.md) for availability and order rules before finalizing checkout feedback. Shell work can proceed while those questions are open.
- Use `grilling` and `domain-modeling` for behavior decisions. Use `prototype` when comparing responsive navigation options.

## Decisions so far

- Place app-specific layout in `src/fb/app/layout/` and feature-owned views in their respective features. Theme and generally reusable controls live in common root directories. Retire Bootstrap in milestone 5.

## Open issues

- [01 Visual and keyboard baseline](issues/01-visual-baseline.md) (milestone 1)
- [02 MUI layout](issues/02-mui-shell.md) (milestone 1)
- [03 Checkout feedback](issues/03-checkout-feedback.md) (milestone 4)
- [04 Bootstrap removal](issues/04-bootstrap-removal.md) (milestone 5)

## Not yet specified

- Styling changes outside the shell that visual comparisons reveal after Bootstrap styles are absent.

## Out of scope

- A visual redesign or MUI major version upgrade.
- Implementing search, accounts or new routes as part of replacing the header.
