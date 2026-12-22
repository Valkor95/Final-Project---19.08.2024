# Storefront visual and keyboard baseline

Type: grilling

Status: complete (2026-12-22)

## Reproduce the comparison

At `41f8963`, run `npm run build` and `npm run preview`. Open the preview in a fresh browser profile.
Set the origin's `cartCount` local storage entry to `[{"id":1,"quantity":2}]` and reload.
The badge should show 2 and both cart and checkout should show the Fjallraven backpack at $219.9 for two.

These captures used headless Chromium 159 at 1× with desktop and narrow CSS viewports.
The narrow check simulates screen size only. Product reads used a snapshot of FakeStore's
`/products` response, with categories sorted alphabetically and detail and category responses
derived from the same data. Images loaded from FakeStore. Live data may change.

| Screen | Route | 1440 × 900 | 390 × 844 | Narrow document width |
| --- | --- | --- | --- | --- |
| Catalog | `/` | [Desktop](../baseline/desktop-catalog.png) | [Mobile](../baseline/mobile-catalog.png) | 653 px |
| Categories open | `/` after clicking Categories | [Desktop](../baseline/desktop-navigation.png) | [Mobile](../baseline/mobile-navigation.png) | — |
| Electronics | `/category/electronics` | [Desktop](../baseline/desktop-category.png) | [Mobile](../baseline/mobile-category.png) | 653 px |
| Direct product link | `/card/1` | [Desktop](../baseline/desktop-product.png) | [Mobile](../baseline/mobile-product.png) | 553 px |
| Cart | `/cart` | [Desktop](../baseline/desktop-cart.png) | [Mobile](../baseline/mobile-cart.png) | 476 px |
| Checkout | `/checkout` | [Desktop](../baseline/desktop-checkout.png) | [Mobile](../baseline/mobile-checkout.png) | 487 px |

The first three rows show the initial viewport. The remaining captures include the full page,
including content beyond the right edge. All five routes fit the desktop width. At 390 px the
sidebar leaves only a sliver of the first product visible and every route scrolls horizontally.

## Keyboard observations at both widths

Starting from a fresh load of each route, press Tab through the header and then the page controls.

- Header order is logo → search → Guest → cart. Typing `bag` leaves search empty. Guest links home.
- Tab skips Categories and lands on the first product link, followed by Detail and Buy.
  The trigger is a clickable div. After a pointer click opens the list, Enter on the focused
  Electronics link navigates to `/category/electronics`.
- Product order is Add to Cart → home link → Back to menu → footer link.
- Cart order is increase → decrease → delete → clear → checkout link → checkout button → footer.
  Enter on increase and Space on decrease change quantity, badge and saved quantity from 2 to 3
  and back to 2. Enter on the checkout link opens `/checkout`.
- Checkout order is surname → first name → patronymic → phone → city → delivery → payment →
  agreement → submit → footer. This covers the initial form. Warehouse requests and order
  submission were blocked during capture.

## Criteria for the shell migration

Preserve the desktop header grouping, logo, gray background, blue quantity badge, left category
navigation, product information, actions and footer. Keep the existing URLs and shopping flows.
Search functionality remains out of scope.

Allow wrapping, spacing changes and repositioning of navigation so long titles and controls fit
without horizontal scrolling. Keep Categories reachable from the shell on every route before
the main content, including at 390 px. Require visible keyboard focus, a keyboard-operable
toggle, accessible names for icon buttons and one tab stop per action. The
[MUI shell decision](02-mui-shell.md) covers the choice of narrow layout.

See the [roadmap](../../../ROADMAP.md#1-baseline-and-app-shell) for lint, build and hook history.
