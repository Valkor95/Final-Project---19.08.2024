# Agree on cart pricing and product availability

Type: grilling
Status: resolved

## Migration context

In milestone 3, put the pure price calculation in `src/fb/features/cart/utils/`.
Put cart selectors in `src/fb/features/cart/stores/`.
The `src/fb/app/hooks/useCartDetails.js` hook uses these with the RTK Query request for the complete catalog from `src/fb/features/catalog/api/`.
The cart and checkout routes receive the same result.
Each route passes the data to its feature interface.

Currently, `CartWindow` and `CheckoutList` each call `useGetProductsQuery` outside loops.
Both skip the query when the cart is empty.
Each view matches cart entries to products separately.
Checkout counts all quantities but uses a price of zero for missing products when it calculates the total.

## Open questions

Specify the pricing result and the conditions for checkout.
Include catalog loading, request failure, and missing products.

Use a cart with two units of a product with a known price and one unit of an unavailable product.

- Which quantity and subtotal does each screen show?
- Can the customer remove the entry without a price?
- When must the app prevent checkout?

The roadmap proposes that customers can remove unavailable entries.
It also proposes that checkout stays blocked until all entries have prices.

Evidence: [cart display](../../../src/componets/CartWindow/CartWindow.jsx), [checkout totals](../../../src/componets/CheckoutList/CheckoutList.jsx#L35), [checkout product list](../../../src/componets/CheckoutList/child/ProductList.jsx), and [catalog queries](../../../src/fb/features/catalog/api/catalogApi.js).

## Resolution

- Customers can remove entries without a price.
- Checkout stays blocked until all entries have prices.
- Total counts only priced entries and is marked as partial.
- `CartList.jsx` and `CartListPreview.jsx` show unavailable entries separately.
- `getCartSummary` returns `hasAllPrices` and `catalogStatus` for the checkout block.
