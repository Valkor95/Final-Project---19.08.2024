# Agree on saved cart recovery and write timing

Type: grilling
Status: resolved

## Migration context

In milestone 3, put the cart slice, selectors, and persistence adapter in `src/fb/features/cart/stores/`.
At initialization, `src/fb/app/store.js` restores saved entries and registers the cart listener.
The listener saves entries after applicable Redux changes.

The current slice reads browser storage at initialization.
Each reducer writes to storage.

## Open questions

Specify the recovery rules and write timing for the new pure reducer and persistence adapter.
Keep the `cartCount` key and the `{ id, quantity }` entry format.

- What happens if storage is unavailable?
- What happens if the data format is incorrect?
- What happens if storage contains valid and invalid entries?
- What does the customer see if a quantity changes in memory but the save operation fails?

Specify observable results for each check.

- Reload the page.
- Decrease the quantity by one when only one unit remains.
- Clear the cart.

Evidence: [cart state and storage](../../../src/store/slices/cartCount.js), [store setup](../../../src/fb/app/store.js), and [storefront roadmap](../../../ROADMAP.md).

## Resolution

- Silent fallback: restore returns an empty cart on corrupt or unavailable data.
- Save failures are logged to the console; the in-memory cart keeps working until reload.
- `cartCount` key and `{ id, quantity }` format kept.
- Persistence listener registered in `app/store.js` after `configureStore`.
- Reducers are pure; persistence happens only in the listener.
