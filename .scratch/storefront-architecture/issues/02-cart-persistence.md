# Agree on saved cart recovery and write timing

Type: grilling
Status: open

## Question

Where should the cart restore saved entries and write them back after a Redux state change? The slice currently reads browser storage when it initializes and writes from each reducer. Evaluate restoring at store startup and using a store listener for writes so the reducers can be exercised without a browser.

Use the existing `cartCount` key and `{ id, quantity }` shape as compatibility constraints. Decide what happens when storage is unavailable, malformed, or contains a mix of valid and invalid entries. Agree on what the shopper sees if a quantity changes in memory but saving fails, and define observable checks for reload, decrementing the last unit, and clearing the cart.

Evidence: [cart state and storage](../../../src/store/slices/cartCount.js), [store setup](../../../src/store/index.js), and [storefront roadmap](../../../ROADMAP.md).
