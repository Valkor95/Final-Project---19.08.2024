# Bulletproof React storefront architecture

Label: wayfinder:map

## Target architecture

Keep the catalog, cart, and checkout features independent.
Connect them in the app.
Use common infrastructure with a shared configuration.
Use one cart price calculation.
Make sure that order submission is reliable.

The [architecture rules](../../BULLETPROOF_REACT_RULES.md) specify import direction and module responsibilities.
The [roadmap](../../ROADMAP.md) specifies the milestone sequence and the destination of each existing source file.

## Milestones

1. The app shell and route setup are complete.
2. The catalog API and components are in place. Complete the [catalog checks](../../ROADMAP.md#2-catalog).
3. Implement cart state, persistence, and a common pricing result from catalog data that the app supplies.
4. Use this result at checkout and control requests in one location.
5. Remove temporary legacy paths and examine imports.

## Planning rules

- Keep the existing routes and integrations.
- Keep the `cartCount` storage key and the `{ id, quantity }` item format.
- At order submission, use the current Redux cart.
- Use an app callback for confirmation and navigation.
- Use small feature interfaces that app routes and tests can use.
- Use `codebase-design` for module design.
- For open questions about behavior, use `grilling` and `domain-modeling`.

The [MUI storefront migration map](../mui-migration/map.md) specifies layout and presentation.
The issues below specify the data and results that the screens show.

## Decisions

- Use `src/fb/app/`, `src/fb/features/`, and the common root directories specified in the architecture rules.
- Connect the catalog, cart, and checkout features through app routes and hooks.
- Import definitions directly from their files. Follow the [import rules](../../BULLETPROOF_REACT_RULES.md#import-paths).
- Do not import one feature into a different feature.
- Keep React Router, Redux Toolkit, RTK Query, Formik, and Yup during migration.
- Configure the FakeStore RTK Query base once in `src/fb/lib/`.
- Declare endpoints in the applicable features.

## Open issues

- [01 Cart pricing and product availability](issues/01-cart-pricing.md) (milestone 3)
- [02 Saved cart recovery and write timing](issues/02-cart-persistence.md) (milestone 3)
- [03 Warehouse selection](issues/03-delivery-selection.md) (milestone 4)
- [04 Order submission and cart clearing](issues/04-order-submission.md) (milestone 4)

## Open questions

- What must the availability and pricing result contain?
- How must the app recover saved cart data?
- When is a warehouse selection valid?
- When must the app clear cart entries?
- After agreement on workflow scenarios, does repeated test setup justify common fixtures or a test harness?

## Exclusions

Keep the existing catalog, delivery, and order integrations.
It also excludes new shopping features.
