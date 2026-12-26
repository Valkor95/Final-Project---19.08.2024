const selectCartItems = state => state.cartCount.items;

const selectCartCount = state =>
  state.cartCount.items.reduce((total, item) => total + item.quantity, 0);

export { selectCartItems, selectCartCount };
