import { configureStore } from '@reduxjs/toolkit';

import { fakeStoreApi } from '@/fb/lib/fakeStoreApi.js';
import cartCount from '@/fb/features/cart/stores/cartCount.js';
import { persistCart } from '@/fb/features/cart/stores/cartPersistence.js';
import { selectCartItems } from '@/fb/features/cart/stores/cartSelectors.js';

export const store = configureStore({
  reducer: {
    cartCount,
    [fakeStoreApi.reducerPath]: fakeStoreApi.reducer,
  },

  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(fakeStoreApi.middleware),
});

store.subscribe(() => {
  persistCart(selectCartItems(store.getState()));
});
