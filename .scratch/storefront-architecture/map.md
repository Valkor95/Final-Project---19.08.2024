# Bulletproof React storefront architecture

Label: wayfinder:map

## Destination

Implement independent catalog, cart and checkout features with app-level composition, shared configured infrastructure, one cart pricing calculation and reliable order submission. The [architecture rules](../../BULLETPROOF_REACT_RULES.md) define import direction and ownership. The [roadmap](../../ROADMAP.md) defines milestone order and maps every existing source file to its destination.

## Notes

- Milestones 1 and 2 establish app composition and the catalog feature. Milestone 3 establishes cart state, persistence and a common pricing result based on catalog data supplied by the app. Milestone 4 uses that result in checkout and centralizes request orchestration. Milestone 5 removes temporary legacy paths and verifies imports.
- Plan against the existing routes, integrations and `cartCount` storage key with `{ id, quantity }` items. Use the current Redux cart at order submission, with an app-owned callback for confirmation and navigation.
- The feature interfaces should be small and usable by app routes and tests. Use `codebase-design` for module design and `grilling` and `domain-modeling` for unresolved behavior decisions.
- The [MUI storefront migration map](../mui-migration/map.md) owns layout and presentation decisions. The tickets below establish the data and outcomes those screens display.

## Decisions so far

- Adopt `src/fb/app/`, `src/fb/features/` and common root directories as specified in the architecture rules. Compose catalog, cart and checkout through app routes and hooks, with direct file imports and no feature-to-feature imports.
- Keep React Router, Redux Toolkit, RTK Query and Formik/Yup for the migration. Configure the FakeStore RTK Query base once in `src/fb/lib/` and declare endpoints within their owning features.

## Open issues

- [01 Cart pricing and product availability](issues/01-cart-pricing.md) (milestone 3)
- [02 Saved cart recovery and write timing](issues/02-cart-persistence.md) (milestone 3)
- [03 Warehouse selection](issues/03-delivery-selection.md) (milestone 4)
- [04 Order submission and cart clearing](issues/04-order-submission.md) (milestone 4)

## Not yet specified

- The exact availability and pricing result contract, persistence recovery rules, warehouse validity and cart clearing behavior covered in the issues above.
- Whether repeated test setup warrants shared fixtures or a test harness once workflow scenarios are agreed.

## Out of scope

- Replacing current catalog, delivery or order integrations, and implementing new shopping features.
