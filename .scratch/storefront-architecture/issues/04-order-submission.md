# Define order submission and cart clearing

Type: grilling
Status: open
Blocked by: 01, 02, 03

## Migration context

Milestone 4 places the order mutation in `src/fb/features/checkout/api/submitOrder.js` and wraps form orchestration in a checkout-owned hook. `src/fb/app/routes/CheckoutRoute.jsx` supplies a callback that reads the current cart snapshot at submission and handles confirmed success through cart actions and navigation. The checkout feature owns validation, payload construction and request outcomes. The confirmation callback carries the submitted entries so the app can coordinate cart changes. See the [architecture rules](../../../BULLETPROOF_REACT_RULES.md).

## Question

What must be true before checkout sends an order, and what should happen after each outcome? The current submit handler reads products from browser storage, clears the Redux cart when the request succeeds, and leaves request errors without visible feedback.

Use the decisions in [Agree on cart pricing and product availability](01-cart-pricing.md) and [Define when a warehouse selection is valid](03-delivery-selection.md) to establish order eligibility. Pass the resulting outcomes to [Choose how MUI displays checkout outcomes](../../mui-migration/issues/03-checkout-feedback.md).

Use a snapshot of the current Redux cart taken at submission as the roadmap's starting point. Agree on what counts as confirmation, how to guard repeated clicks, whether cart edits can happen while a request is pending, and which entries can be cleared if the cart changed in the meantime. Cover an explicit server rejection, a network failure where the outcome is unknown, a retry, and a confirmed success. Decide which checkout behavior tests should cross the same module seam as the screen, using controlled responses and sample data.

Evidence: [checkout submission](../../../src/componets/CheckoutList/CheckoutList.jsx#L53), [submit control](../../../src/componets/CheckoutList/child/CartSummary.jsx#L24), and [storefront roadmap](../../../ROADMAP.md).
