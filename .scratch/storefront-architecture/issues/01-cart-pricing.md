# Agree on cart pricing and product availability

Type: grilling
Status: open

## Question

Milestone 3 places the pure pricing calculation in `src/fb/features/cart/utils/` and cart selectors in `src/fb/features/cart/stores/`. `src/fb/app/hooks/useCartDetails.js` composes those with the full-catalog RTK Query request from `src/fb/features/catalog/api/`. Both app routes receive the same result and pass data to their respective feature interfaces. Define the pricing result and checkout eligibility contract for this composition. The cart currently makes sequential product requests and uses `cartItems.id` as an effect dependency even though `cartItems` is an array. Checkout calls product query hooks inside loops in both its list and total calculation.

Agree on behavior when the catalog is loading, the request fails, or a product is absent. Use this example to pin down the terms: a cart has two units of a priced product and one unit of an unavailable product. Decide what quantity and subtotal each screen shows, whether the unpriced entry stays removable, and when checkout is blocked. The roadmap proposes keeping unavailable entries removable and blocking checkout while any entry cannot be priced.

Evidence: [cart display](../../../src/componets/CartWindow/CartWindow.jsx), [checkout totals](../../../src/componets/CheckoutList/CheckoutList.jsx#L23), [checkout product list](../../../src/componets/CheckoutList/child/ProductList.jsx#L18), and [catalog queries](../../../src/store/API/slices/fakeStoreApi.js).
