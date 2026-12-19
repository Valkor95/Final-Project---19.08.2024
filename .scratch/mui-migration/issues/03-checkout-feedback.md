# Choose how MUI displays checkout outcomes

Type: grilling
Status: open

## Migration context

Milestone 4 moves form messages and order submission status into `src/fb/features/checkout/`. The `src/fb/app/routes/CheckoutRoute.jsx` coordinates cart data and order confirmation, and app-level feedback persists when the route changes. Checkout receives data and callbacks through its interface. See the [architecture rules](../../../BULLETPROOF_REACT_RULES.md).

## Question

How should the existing MUI checkout form show an unavailable cart entry, a warehouse lookup problem, a pending order, a failed order and a confirmed success? Decide which messages belong next to a field or button and how a success notification remains visible after returning home.

Consider inline `Alert` for an error that requires action and an app-level `Snackbar` for success. Agree on what the shopper can retry and what should keep focus or announce an update. Use the cross-map decision in [Define order submission and cart clearing](../../storefront-architecture/issues/04-order-submission.md) before resolving this ticket.

Evidence: [checkout form](../../../src/componets/CheckoutList/CheckoutList.jsx), [cart summary](../../../src/componets/CheckoutList/child/CartSummary.jsx), and [storefront roadmap](../../../ROADMAP.md).
