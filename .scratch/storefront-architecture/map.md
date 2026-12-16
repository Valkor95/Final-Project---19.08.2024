# Cart and checkout architecture

Label: wayfinder:map

## Destination

A refactor plan that gives saved carts, cart pricing, and checkout order submission clear owners. The plan defines how the storefront recovers from a missing price, a stale warehouse response, or a failed order request.

## Notes

- Start with the [architecture review report](/tmp/architecture-review-20261216T144237Z.html) and the [storefront roadmap](../../ROADMAP.md). Use `codebase-design` for module depth and test seams, and `grilling` and `domain-modeling` for behavior decisions.
- Plan against the existing routes, integrations, and `cartCount` storage key with its `{ id, quantity }` item shape. Use the current Redux cart for submission, as proposed in the roadmap.
- The report ranks order intake first for impact. A practical implementation sequence to evaluate is to consolidate cart reads before wiring the new checkout flow. Cart persistence can be refactored independently and should be in place before checking that a confirmed order clears the saved cart.
- The [MUI storefront migration map](../mui-migration/map.md) owns layout and presentation. This map owns the rules that determine what those screens display.

## Decisions so far

<!-- Add links to resolved tickets here. -->

## Not yet specified

- Whether the chosen seams expose any recurring test setup that warrants a shared harness once the workflow scenarios are agreed.

## Out of scope

- A repository-wide folder migration or a choice between the draft `src/features/` and `src/modules/` layouts.
- Replacing the current catalog, delivery, or order integrations and adding new shopping features.
