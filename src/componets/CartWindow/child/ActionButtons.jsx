import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import { Button, Stack } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';
import { cardHoverScale } from '@/fb/lib/cardStyles.js';

import { clearCart } from '../../../store/slices/cartCount.js';

const ActionButtons = () => {
  const styles = actionButtonsStyles();

  const dispatch = useDispatch();

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={styles.actions}
    >
      <Button
        sx={styles.button}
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
        sx={styles.button}
      >
        Оформить заказ
      </Button>
    </Stack>
  );
};

const actionButtonsStyles = () => ({
  actions: { mt: 2 },
  button: cardHoverScale,
});

export default ActionButtons;
