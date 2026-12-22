# MUI storefront layout

Status: complete (2026-12-22)

## Layout decision

The [layout](../../../src/fb/app/layout/StorefrontLayout.jsx) uses one MUI Container and a responsive
Stack. Header, category navigation, main and footer keep the same reading order on every route.
The [theme](../../../src/fb/lib/theme.js) defines the gray surfaces, primary badge color, typography
and focus styling. The header keeps the search field read-only until search is implemented.

The [category menu](../../../src/fb/app/layout/CategoryMenu.jsx) owns its open state and requests
categories on demand. Both variants use the same [category links](../../../src/componets/Sidebar/Sidebar.jsx).

- At 900 px and above, Categories toggles a list in the left column. It stays open when a category
  is selected so the shopper can switch categories without reopening it.
- Below 900 px, an inline list would push products down when expanded. A temporary drawer keeps
  the page position and uses the full content width when closed. Enter or Space opens it. Escape,
  the close button, the backdrop or a selection closes it and restores focus to the trigger.

## Verification

Compare with the [original screenshots and keyboard paths](01-visual-baseline.md) using the same
cart and catalog. Chromium checks covered both baseline widths, direct product links, the category
trigger, Electronics selection, mobile Escape and focus restoration, adding a product, changing
quantity, entering checkout and tabbing through the initial form. Delivery and order submission
were excluded. Bootstrap stylesheets and packages remain for the [final cleanup](04-bootstrap-removal.md).
