# Choose how MUI displays checkout outcomes

Type: grilling
Status: open

## Migration context

Milestone 4 moves form messages and order submission status to `src/fb/features/checkout/`.
The route in `src/fb/app/routes/CheckoutRoute.jsx` controls cart data and order confirmation.
App notifications stay on the screen when the route changes.
Checkout receives data and callbacks through its interface.
See the [architecture rules](../../../BULLETPROOF_REACT_RULES.md).

## Open questions

How should the existing MUI checkout form show each of these conditions?

- An unavailable cart entry
- A warehouse lookup problem
- A pending order
- A failed order
- A confirmed order

Which messages belong next to a field or button?
How should the success message stay on the screen after the customer returns to the home page?
Which actions can the customer try again?
Which controls should keep focus?
Which updates should the interface announce?

One option is an inline `Alert` for errors that need action.
For success, one option is a `Snackbar` at the app level.
Before you close this issue, apply the [order submission and cart clearing decision](../../storefront-architecture/issues/04-order-submission.md).

Evidence: [checkout form](../../../src/componets/CheckoutList/CheckoutList.jsx), [cart summary](../../../src/componets/CheckoutList/child/CartSummary.jsx), and [storefront roadmap](../../../ROADMAP.md).
