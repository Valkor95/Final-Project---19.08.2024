import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import { Button, Stack } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';
import { cardHoverScale } from '@/fb/lib/cardStyles.js';

const CartActions = props => {
  const { onClear } = props;
  const styles = cartActionsStyles();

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
        onClick={onClear}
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

const cartActionsStyles = () => ({
  actions: { mt: 2 },
  button: cardHoverScale,
});

CartActions.propTypes = {
  onClear: PropTypes.func.isRequired,
};

export default CartActions;
