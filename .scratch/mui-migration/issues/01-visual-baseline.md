# Agree on the visual and keyboard baseline

Type: grilling
Status: open

## Migration context

Milestone 1 of the [Bulletproof React roadmap](../../../ROADMAP.md) captures the current baseline before moving app composition and replacing the shell. The command baseline is recorded in the roadmap. Include catalog, cart and checkout screens so feature moves can be reviewed against the same baseline.

## Question

What counts as an acceptable match to the existing storefront, and which responsive or accessibility fixes may change it? The roadmap asks us to preserve the current look and shopping flows while improving small-screen behavior.

Agree on representative narrow and desktop viewport widths, the shell details to compare, and where category navigation should be reachable. Include a long category or product name, a nonzero cart badge, and keyboard paths from the header to the catalog and through checkout. Use the routes in the app to choose the screenshots and checks. Existing behavior, such as the header search field's lack of interaction, should be recorded so the migration can be assessed accurately.

Evidence: [app routes](../../../src/ROUTES/AppRoutes.jsx) and [storefront roadmap](../../../ROADMAP.md).
