# Choose the MUI layout for the storefront

Type: prototype
Status: open
Blocked by: 01

## Migration context

Place the shell in `src/fb/app/layout/` and its global MUI theme in `src/fb/lib/theme.js`. Register the theme in `src/fb/app/AppProvider.jsx`. Let the app compose category navigation and cart count, initially through legacy adapters and then through the new catalog and cart features. Keep common controls in `src/fb/components/` when they have independent reuse. See the [architecture rules](../../../BULLETPROOF_REACT_RULES.md).

## Question

Which layout preserves the desktop shell and makes category navigation usable at narrow widths? Compare a collapsible section with a temporary drawer, using the same category links and a keyboard-operable trigger. Agree on the behavior for opening, closing, choosing a category, and restoring focus if the navigation opens in a drawer.

Use MUI `Container` for width, `Box` or `Stack` for responsive layout, and `Badge` for the cart count as candidates. Compare them against [Agree on the visual and keyboard baseline](01-visual-baseline.md). Identify which spacing and colors belong in the shared theme and keep one visible main content landmark. The outcome should give the eventual refactor a clear replacement for the nested layout and Bootstrap utility classes.

Evidence: [layout](../../../src/App.jsx), [base template](../../../src/componets/BaseTemplate/BaseTemplate.jsx), [header](../../../src/componets/Headers/HeaderHome/HeaderHome.jsx), [footer](../../../src/componets/Footers/Footer.jsx), and [categories](../../../src/componets/Sidebar/Sidebar.jsx).
