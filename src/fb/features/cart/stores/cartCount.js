import { createSlice } from '@reduxjs/toolkit';

import { restoreCartFromStorage } from './cartPersistence.js';

const cartCount = createSlice({
  name: 'cartCount',
  initialState: {
    items: restoreCartFromStorage(),
  },
  reducers: {
    addToCart: (state, action) => {
      const itemIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (itemIndex === -1) {
        state.items.push({ id: action.payload.id, quantity: 1 });
      } else {
        state.items[itemIndex].quantity += 1;
      }
    },
    incrementQuantity: (state, action) => {
      const itemIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (itemIndex !== -1) {
        state.items[itemIndex].quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const itemIndex = state.items.findIndex(item => item.id === action.payload.id);
      if (itemIndex === -1) return;

      if (state.items[itemIndex].quantity > 1) {
        state.items[itemIndex].quantity -= 1;
      } else {
        state.items.splice(itemIndex, 1);
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload.id);
    },
    clearCart: state => {
      state.items = [];
    },
  },
});

export const { addToCart, incrementQuantity, decrementQuantity, removeFromCart, clearCart } =
  cartCount.actions;

export default cartCount.reducer;
