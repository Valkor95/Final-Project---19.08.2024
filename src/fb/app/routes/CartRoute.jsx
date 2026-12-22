import { useSelector } from 'react-redux';

import { Stack } from '@mui/material';

import CartWindow from '@/componets/CartWindow/CartWindow.jsx';
import ActionButtons from '@/componets/CartWindow/child/ActionButtons.jsx';

const CartRoute = () => {
  const cartItems = useSelector(state => state.cartCount.items);

  return (
    <Stack>
      <CartWindow />
      {cartItems.length > 0 && <ActionButtons />}
    </Stack>
  );
};

export default CartRoute;
