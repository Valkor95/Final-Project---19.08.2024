import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

import { useCartDetails } from '@/fb/app/hooks/useCartDetails.js';
import { removeFromCart } from '@/fb/features/cart/stores/cartCount.js';
import CheckoutList from '@/componets/CheckoutList/CheckoutList.jsx';

const CheckoutRoute = () => {
  const dispatch = useDispatch();
  const { lines, unavailableEntries, hasAllPrices, catalogStatus } = useCartDetails();

  const handleRemoveUnavailable = useCallback(
    id => dispatch(removeFromCart({ id })),
    [dispatch],
  );

  return (
    <CheckoutList
      cartLines={lines}
      unavailableEntries={unavailableEntries}
      catalogStatus={catalogStatus}
      canCheckout={hasAllPrices && catalogStatus === 'ready'}
      onRemoveUnavailable={handleRemoveUnavailable}
    />
  );
};

export default CheckoutRoute;
