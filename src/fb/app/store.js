import { fakeStoreApi } from '@/store/API/slices/fakeStoreApi.js';
import cartCount from '@/store/slices/cartCount.js';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    cartCount,
    [fakeStoreApi.reducerPath]: fakeStoreApi.reducer,
  },

  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(fakeStoreApi.middleware),
});
