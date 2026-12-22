# Agree on saved cart recovery and write timing

Type: grilling
Status: open

## Question

Milestone 3 colocates the cart slice, selectors and persistence adapter in `src/fb/features/cart/stores/`. `src/fb/app/store.js` restores the saved entries at initialization and registers the cart-owned listener for writes after relevant Redux changes. The current slice reads browser storage when it initializes and writes from each reducer. Define recovery and write timing for the new pure reducer and persistence adapter.

Use the existing `cartCount` key and `{ id, quantity }` shape as compatibility constraints. Decide what happens when storage is unavailable, malformed, or contains a mix of valid and invalid entries. Agree on what the shopper sees if a quantity changes in memory but saving fails, and define observable checks for reload, decrementing the last unit, and clearing the cart.

Evidence: [cart state and storage](../../../src/store/slices/cartCount.js), [store setup](../../../src/fb/app/store.js), and [storefront roadmap](../../../ROADMAP.md).
