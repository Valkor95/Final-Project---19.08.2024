const STORAGE_KEY = 'cartCount';

const isEntryValid = entry =>
  typeof entry === 'object' &&
  entry !== null &&
  typeof entry.id === 'number' &&
  typeof entry.quantity === 'number' &&
  Number.isFinite(entry.quantity) &&
  entry.quantity >= 1;

const restoreCartFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isEntryValid).map(({ id, quantity }) => ({ id, quantity }));
  } catch (error) {
    console.error('Cannot restore the cart from localStorage:', error);
    return [];
  }
};

const persistCart = items => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (error) {
    console.error('Cannot save the cart to localStorage:', error);
    return false;
  }
};

export { STORAGE_KEY, isEntryValid, restoreCartFromStorage, persistCart };
