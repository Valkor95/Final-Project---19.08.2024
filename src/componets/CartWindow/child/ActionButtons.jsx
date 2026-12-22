import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import { Button, Stack } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';
import { cardHoverScale } from '@/fb/lib/cardStyles.js';

import { clearCart } from '../../../store/slices/cartCount.js';

const ActionButtons = () => {
  const dispatch = useDispatch();

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ mt: 2 }}
    >
      <Button
        sx={cardHoverScale}
        variant="contained"
        color="secondary"
        onClick={() => dispatch(clearCart())}
      >
        Очистить корзину
      </Button>
      <Button
        component={Link}
        to={ROUTES.CHECKOUT}
        variant="contained"
        color="success"
        endIcon={<ShoppingCartCheckoutIcon />}
        sx={cardHoverScale}
      >
        Оформить заказ
      </Button>
    </Stack>
  );
};

export default ActionButtons;
