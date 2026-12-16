# Agree on cart pricing and product availability

Type: grilling
Status: open

## Question

Which module should match cart entries to catalog products and decide when the cart is ready for checkout? Evaluate the roadmap's proposal to reuse the existing full-catalog RTK Query request. The cart currently makes sequential product requests and uses `cartItems.id` as an effect dependency even though `cartItems` is an array. Checkout calls product query hooks inside loops in both its list and total calculation.

Agree on behavior when the catalog is loading, the request fails, or a product is absent. Use this example to pin down the terms: a cart has two units of a priced product and one unit of an unavailable product. Decide what quantity and subtotal each screen shows, whether the unpriced entry stays removable, and when checkout is blocked. The roadmap proposes keeping unavailable entries removable and blocking checkout while any entry cannot be priced.

Evidence: [cart display](../../../src/componets/CartWindow/CartWindow.jsx), [checkout totals](../../../src/componets/CheckoutList/CheckoutList.jsx#L23), [checkout product list](../../../src/componets/CheckoutList/child/ProductList.jsx#L18), and [catalog queries](../../../src/store/API/slices/fakeStoreApi.js).
