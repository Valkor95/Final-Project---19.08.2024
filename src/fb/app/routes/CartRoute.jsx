import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

import { Stack } from '@mui/material';

import { useCartDetails } from '@/fb/app/hooks/useCartDetails.js';
import CartActions from '@/fb/features/cart/components/CartActions.jsx';
import CartList from '@/fb/features/cart/components/CartList.jsx';
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from '@/fb/features/cart/stores/cartCount.js';

const CartRoute = () => {
  const dispatch = useDispatch();
  const { lines, unavailableEntries, totalQuantity, isLoading } = useCartDetails();

  const handleIncrement = useCallback(id => dispatch(incrementQuantity({ id })), [dispatch]);
  const handleDecrement = useCallback(id => dispatch(decrementQuantity({ id })), [dispatch]);
  const handleRemove = useCallback(id => dispatch(removeFromCart({ id })), [dispatch]);
  const handleClear = useCallback(() => dispatch(clearCart()), [dispatch]);

  return (
    <Stack>
      <CartList
        lines={lines}
        unavailableEntries={unavailableEntries}
        isLoading={isLoading}
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onRemove={handleRemove}
      />
      {totalQuantity > 0 && <CartActions onClear={handleClear} />}
    </Stack>
  );
};

export default CartRoute;
