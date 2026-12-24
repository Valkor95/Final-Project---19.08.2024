# Agree on cart pricing and product availability

Type: grilling
Status: open

## Migration context

In milestone 3, put the pure price calculation in `src/fb/features/cart/utils/`.
Put cart selectors in `src/fb/features/cart/stores/`.
The `src/fb/app/hooks/useCartDetails.js` hook uses these with the RTK Query request for the complete catalog from `src/fb/features/catalog/api/`.
The cart and checkout routes receive the same result.
Each route passes the data to its feature interface.

In the implementation that this issue describes, the cart requests products in sequence.
It uses `cartItems.id` as an effect dependency, although `cartItems` is an array.
In that implementation, checkout calls product query hooks inside loops for the product list and the total calculation.

## Open questions

Specify the pricing result and the conditions for checkout.
Include catalog loading, request failure, and missing products.

Use a cart with two units of a product with a known price and one unit of an unavailable product.

- Which quantity and subtotal does each screen show?
- Can the customer remove the entry without a price?
- When must the app prevent checkout?

The roadmap proposes that customers can remove unavailable entries.
It also proposes that checkout stays blocked until all entries have prices.

Evidence: [cart display](../../../src/componets/CartWindow/CartWindow.jsx), [checkout totals](../../../src/componets/CheckoutList/CheckoutList.jsx#L23), [checkout product list](../../../src/componets/CheckoutList/child/ProductList.jsx#L18), and [catalog queries](../../../src/store/API/slices/fakeStoreApi.js).
