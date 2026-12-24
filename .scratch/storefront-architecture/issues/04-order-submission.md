# Define order submission and cart clearing

Type: grilling
Status: open
Blocked by: 01, 02, 03

## Migration context

In milestone 4, put the order mutation in `src/fb/features/checkout/api/submitOrder.js`.
Use a checkout hook to control the form.
The checkout feature validates data, prepares the payload, and handles request results.

The route in `src/fb/app/routes/CheckoutRoute.jsx` supplies a callback that reads the current cart snapshot at submission.
After confirmation, the callback controls cart actions and navigation.
It carries the submitted entries so the app can apply cart changes.

The current submit handler reads products from browser storage.
If the request succeeds, it clears the Redux cart.
If the request fails, the customer sees no error message.
See the [architecture rules](../../../BULLETPROOF_REACT_RULES.md).

## Open questions

Use the [cart pricing](01-cart-pricing.md) and [warehouse selection](03-delivery-selection.md) decisions to specify the conditions for order submission.
Start with the roadmap proposal to take a snapshot of the current Redux cart at submission.

- Which conditions must checkout satisfy before it sends an order?
- What constitutes order confirmation?
- How can checkout prevent repeated clicks from causing more submissions?
- Can the customer change the cart while the request is pending?
- If the cart changes during the request, which entries can the app clear?
- What must happen after a server rejection, a network failure with an unknown outcome, a retry, or confirmed success?
- Which checkout tests should use the same module interface as the screen?

Use controlled responses and sample data for these tests.
Supply the decisions about each result to the [MUI checkout feedback issue](../../mui-migration/issues/03-checkout-feedback.md).

Evidence: [checkout submission](../../../src/componets/CheckoutList/CheckoutList.jsx#L53), [submit control](../../../src/componets/CheckoutList/child/CartSummary.jsx#L24), and [storefront roadmap](../../../ROADMAP.md).
