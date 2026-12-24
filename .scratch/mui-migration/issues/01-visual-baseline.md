# Storefront visual and keyboard baseline

Type: grilling

Status: complete (2026-12-22)

## Reproduce the comparison

1. At commit `41f8963`, run `npm run build`.
2. Run `npm run preview`.
3. Open the preview in a new browser profile.
4. In local storage for the preview origin, set `cartCount` to `[{"id":1,"quantity":2}]`.
5. Reload the page.

The expected badge count is 2.
The expected result in the cart and at checkout is two Fjallraven backpacks for a total of $219.9.

### Screenshot conditions

The screenshots show desktop and narrow CSS viewports in headless Chromium 159 at 1×.
The narrow viewport simulates only the screen size.

The product data came from a snapshot of the FakeStore `/products` response.
The categories were in alphabetical order.
The product detail and category responses came from the same snapshot.
Images came from FakeStore.
Live data can change.

| Screen | Route | 1440 × 900 | 390 × 844 | Narrow document width |
| --- | --- | --- | --- | --- |
| Catalog | `/` | [Desktop](../baseline/desktop-catalog.png) | [Mobile](../baseline/mobile-catalog.png) | 653 px |
| Categories open | `/` after clicking Categories | [Desktop](../baseline/desktop-navigation.png) | [Mobile](../baseline/mobile-navigation.png) | — |
| Electronics | `/category/electronics` | [Desktop](../baseline/desktop-category.png) | [Mobile](../baseline/mobile-category.png) | 653 px |
| Direct product link | `/card/1` | [Desktop](../baseline/desktop-product.png) | [Mobile](../baseline/mobile-product.png) | 553 px |
| Cart | `/cart` | [Desktop](../baseline/desktop-cart.png) | [Mobile](../baseline/mobile-cart.png) | 476 px |
| Checkout | `/checkout` | [Desktop](../baseline/desktop-checkout.png) | [Mobile](../baseline/mobile-checkout.png) | 487 px |

The first three rows show the initial viewport.
The other screenshots show the full page, including content to the right of the viewport.

All five routes fit the desktop width.
At 390 px, the sidebar lets customers see only a small part of the first product.
All five routes need horizontal scrolling at this width.

## Keyboard observations at both widths

1. Load each route again.
2. Press Tab to move through the header controls.
3. Continue with Tab through the page controls.

| Area | Focus sequence |
| --- | --- |
| Header | Logo → search → Guest → cart |
| Catalog after header | First product link → Detail → Buy |
| Product | Add to Cart → home link → Back to menu → footer link |
| Cart | Increase → decrease → delete → clear → checkout link → checkout button → footer |
| Initial checkout form | Surname → first name → patronymic → phone → city → delivery → payment → agreement → submit → footer |

### Header and categories

After entry of `bag`, the search field stays empty.
Guest links to the home page.

Tab skips Categories.
The control is a `div` that responds to a pointer click.
After a click opens the list, Enter on the Electronics link with focus opens `/category/electronics`.

### Cart and checkout

Enter on increase changes the quantity, badge count, and saved quantity from 2 to 3.
Space on decrease changes all three values back to 2.
Enter on the checkout link opens `/checkout`.

The screenshot procedure blocked warehouse requests and order submission.

## Criteria for the shell migration

- Keep the desktop header grouping, logo, gray background, blue quantity badge, and category navigation on the left.
- Keep the product information, actions, footer, URLs, and shopping workflows.
- The migration excludes the search function.
- Long titles and controls must fit without horizontal scrolling.
- Text can wrap, spacing can change, and navigation can move.
- On each route, customers must have access to Categories before the main content, including at 390 px.
- Customers must see which control has keyboard focus.
- The toggle must operate with the keyboard.
- Icon buttons must have accessible names.
- Each action must have one tab stop.

See the [MUI shell decision](02-mui-shell.md) for the narrow layout.
See the [roadmap](../../../ROADMAP.md#1-baseline-and-app-shell) for lint, build, and hook history.
