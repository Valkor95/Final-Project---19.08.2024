# MUI storefront migration

Label: wayfinder:map

## Destination

A reviewable plan to replace the remaining Bootstrap markup and styles with the MUI components already used in the storefront. The plan covers responsive layout, keyboard navigation, and how to verify the migration before removing Bootstrap.

## Notes

- The [storefront roadmap](../../ROADMAP.md) sets the direction. MUI is already installed. The migration inventory includes the [app layout](../../src/App.jsx), [base template](../../src/componets/BaseTemplate/BaseTemplate.jsx), [header](../../src/componets/Headers/HeaderHome/HeaderHome.jsx), and [footer](../../src/componets/Footers/Footer.jsx). The [category sidebar](../../src/componets/Sidebar/Sidebar.jsx) already uses MUI and needs a layout and keyboard pass.
- The proposed implementation sequence is to capture the baseline, introduce the shared theme and replace the shell, then make targeted adjustments to the existing catalog, cart, and checkout views. Remove Bootstrap once visual and functional checks pass.
- Check the existing home, category, product, cart, and checkout routes. Cover direct product links, cart badge and quantity changes, narrow screens, and keyboard navigation. During implementation, capture the initial lint and build results, then run both commands at each reviewable milestone.
- The [cart and checkout architecture map](../storefront-architecture/map.md) owns availability and order rules. Review its decisions before finalizing the checkout feedback. Shell work can proceed while those questions are open.
- Use `grilling` and `domain-modeling` for behavior decisions. Use `prototype` when comparing responsive navigation options.

## Decisions so far

<!-- Add links to resolved tickets here. -->

## Not yet specified

- Any styling changes outside the shell that a visual comparison reveals once the Bootstrap stylesheet is absent.

## Out of scope

- A visual redesign or a MUI major version upgrade.
- Implementing search, accounts, or new routes as part of replacing the header.
