const buildCartEntries = (cartItems, products) =>
  cartItems.map(({ id, quantity }) => {
    const product = products.find(item => item.id === id) ?? null;
    const price = product ? Number(product.price) : null;
    const hasPrice = price !== null && Number.isFinite(price) && price > 0;

    return {
      id,
      quantity,
      product,
      price: hasPrice ? price : null,
      subtotal: hasPrice ? price * quantity : null,
      isAvailable: product !== null && hasPrice,
    };
  });

const getCartSummary = (entries, { catalogStatus = 'ready' } = {}) => {
  const lines = entries.filter(entry => entry.isAvailable);
  const unavailableEntries = entries.filter(entry => !entry.isAvailable);
  const totalQuantity = entries.reduce((total, entry) => total + entry.quantity, 0);
  const totalAmount = entries.reduce(
    (total, entry) => (entry.subtotal !== null ? total + entry.subtotal : total),
    0,
  );
  const hasAllPrices = entries.length > 0 && entries.every(entry => entry.isAvailable);
  const isPricedPartial = entries.length > 0 && !hasAllPrices;

  return {
    lines,
    unavailableEntries,
    totalQuantity,
    totalAmount,
    hasAllPrices,
    isPricedPartial,
    catalogStatus,
  };
};

export { buildCartEntries, getCartSummary };
