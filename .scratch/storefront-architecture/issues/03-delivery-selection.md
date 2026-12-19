# Define when a warehouse selection is valid

Type: grilling
Status: open

## Migration context

Milestone 4 moves warehouse requests into `src/fb/features/checkout/api/getWarehouses.js`, request coordination into `src/fb/features/checkout/hooks/useWarehouses.js` and form rendering into `src/fb/features/checkout/components/`. Keep the existing integration contract and coordinate selection validity within checkout. See the [architecture rules](../../../BULLETPROOF_REACT_RULES.md).

## Question

Which fields does checkout require for pickup and Nova Poshta delivery, and when does a warehouse selection stop being valid? Today the contact form requests warehouses when the city changes, and the parent keeps delivery method and warehouse options separately from the form values.

Decide how the checkout module should handle a city change, switching back to pickup, an empty result, and a lookup failure. Consider a shopper who switches from Kyiv to Lviv before Kyiv's response arrives. Specify which options and selection remain usable and when to offer a retry. Agree on what warehouse information the order can carry within the existing payload contract.

Evidence: [city and warehouse lookup](../../../src/componets/CheckoutList/child/ContactInfoForm.jsx), [delivery form](../../../src/componets/CheckoutList/child/DeliveryMethodForm.jsx), and [checkout form state](../../../src/componets/CheckoutList/CheckoutList.jsx#L16).
