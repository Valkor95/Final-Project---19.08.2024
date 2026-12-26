# MUI storefront layout

Status: complete (2026-12-22)

## Layout decision

The [layout][@/fb/app/layout/StorefrontLayout.jsx] uses one MUI Container and a responsive Stack.
All routes have the same reading order.

1. Header
2. Category navigation
3. Main content
4. Footer

The [theme][@/fb/lib/theme.js] specifies gray surfaces, the primary badge color, typography, and focus styles.
The search field in the header stays read-only until the search function is available.

The [category menu][@/fb/app/layout/CategoryMenu.jsx] controls its open state and requests categories when necessary.
The two layouts use the same [category links][@/fb/features/catalog/components/CategoryNavigation.jsx].

### Width of 900 px or more

Categories opens or closes a list in the left column.
After a selection, the list stays open so the customer can select a different category.

### Width below 900 px

An open inline list can move the products down.
A temporary drawer keeps the page position.
When the drawer is closed, the content has the full page width.

Enter or Space opens the drawer.
Escape, the close button, a click on the backdrop, or a category selection closes it.
When the drawer closes, focus returns to the control that opened it.

## Verification

Use the same cart and catalog to compare the layout with the [original screenshots and keyboard sequences](01-visual-baseline.md).

The Chromium checks at the two baseline widths included these items.

- Direct product links
- Categories control and Electronics selection
- Escape and focus restoration on mobile screens
- Product addition and quantity changes
- Navigation to checkout
- Tab sequence through the initial form

The checks excluded delivery and order submission.
Bootstrap stylesheets and packages stay until the [final cleanup](04-bootstrap-removal.md).

[@/fb/app/layout/StorefrontLayout.jsx]: ../../../src/fb/app/layout/StorefrontLayout.jsx
[@/fb/lib/theme.js]: ../../../src/fb/lib/theme.js
[@/fb/app/layout/CategoryMenu.jsx]: ../../../src/fb/app/layout/CategoryMenu.jsx
[@/fb/features/catalog/components/CategoryNavigation.jsx]: ../../../src/fb/features/catalog/components/CategoryNavigation.jsx
