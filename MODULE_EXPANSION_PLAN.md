# Plan for an extensible modular storefront

## Direction

Keep one React app and organize it by product capability. Treat `catalog`, `cart`, and `checkout` as the first modules. Future capabilities such as accounts, wishlists, or order history can join the same structure when they have a real workflow to own.

## Architecture rules

- Use `src/app/` for routing, providers, store setup, and workflows that connect modules. Use `src/modules/` for business capabilities and `src/shared/` for reusable MUI components, theming, and generic infrastructure.
- Start each module with a flat folder and an explicit `index.js` for exports used by the app. Add `ui/`, `model/`, or `api/` as the module grows. Keep React views focused on rendering and events. Put business rules, requests, and persistence in the modules that own them.
- Compose modules at the route boundary through their public exports. For example, the checkout route can read cart lines and totals from the cart module and pass them to checkout. Cart owns its state and calculations. Checkout owns form validation and submission. Module internals and business rules stay outside `shared`.

## Roadmap changes

- Update [ROADMAP.md](ROADMAP.md) to describe an open-ended module structure and replace the proposed `src/features/` path with `src/modules/`. Keep the existing MUI migration sequence and the commitments to preserve routes, saved carts, and shopping flows.
- Create future modules when their workflows are defined. If staff or seller workflows materialize, start with a distinct route area in the same app. Revisit the app boundary if those workflows need independent deployment or their own release cycle.

## Acceptance checks

- Use a hypothetical `orders` module to check that a new route can be registered through the app without changing catalog or cart internals or putting order logic in `shared`.
- During the first migration, run lint and build, then verify catalog navigation, cart persistence and totals, and checkout success, failure, and retry. Check the main flows on desktop, mobile, and keyboard.
