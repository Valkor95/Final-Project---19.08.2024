# Define when a warehouse selection is valid

Type: grilling
Status: open

## Migration context

In milestone 4, move each function to its specified location.

| Function | Location |
| --- | --- |
| Warehouse requests | `src/fb/features/checkout/api/getWarehouses.js` |
| Request control | `src/fb/features/checkout/hooks/useWarehouses.js` |
| Form display | `src/fb/features/checkout/components/` |

Keep the existing integration contract.
Control selection validity in checkout.
See the [architecture rules](../../../BULLETPROOF_REACT_RULES.md).

When the city changes, the current contact form requests warehouses.
The parent component keeps the delivery method and warehouse options separate from the form values.

## Open questions

- Which fields are necessary for pickup?
- Which fields are necessary for Nova Poshta delivery?
- When does a warehouse selection become invalid?
- What must checkout do when the city changes or the customer selects pickup again?
- What must checkout do if the lookup returns no results or fails?
- When can the customer try again?
- Which warehouse data can the order include in accordance with the existing payload contract?

In this example, a customer changes the city from Kyiv to Lviv before the response for Kyiv arrives.
Which options and selection can the customer use after this change?

Evidence: [city and warehouse lookup](../../../src/componets/CheckoutList/child/ContactInfoForm.jsx), [delivery form](../../../src/componets/CheckoutList/child/DeliveryMethodForm.jsx), and [checkout form state](../../../src/componets/CheckoutList/CheckoutList.jsx#L16).
