import { useMemo } from 'react';
import { useSelector } from 'react-redux';

import { useGetProductsQuery } from '@/fb/features/catalog/api/catalogApi.js';
import { selectCartItems } from '@/fb/features/cart/stores/cartSelectors.js';
import { buildCartEntries, getCartSummary } from '@/fb/features/cart/utils/cartPricing.js';

const useCartDetails = () => {
  const cartItems = useSelector(selectCartItems);
  const {
    data: products = [],
    isFetching,
    isError,
  } = useGetProductsQuery(undefined, { skip: cartItems.length === 0 });

  const catalogStatus = isError ? 'error' : isFetching ? 'loading' : 'ready';
  const isLoading = cartItems.length > 0 && isFetching;

  return useMemo(() => {
    const entries = buildCartEntries(cartItems, products);
    return { ...getCartSummary(entries, { catalogStatus }), isLoading };
  }, [cartItems, products, catalogStatus, isLoading]);
};

export { useCartDetails };
