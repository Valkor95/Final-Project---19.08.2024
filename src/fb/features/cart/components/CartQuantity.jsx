import PropTypes from 'prop-types';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Grid, IconButton, Typography } from '@mui/material';

import { cardHoverScale } from '@/fb/lib/cardStyles.js';

const CartQuantity = props => {
  const { id, quantity, onIncrement, onDecrement } = props;
  const styles = cartQuantityStyles();

  return (
    <Grid
      item
      xs={6}
      lg={3}
    >
      <Typography>Количество: {quantity}</Typography>
      <IconButton
        aria-label="Increase quantity"
        onClick={() => onIncrement(id)}
      >
        <AddIcon sx={styles.icon} />
      </IconButton>
      <IconButton
        aria-label="Decrease quantity"
        onClick={() => onDecrement(id)}
      >
        <RemoveIcon sx={styles.icon} />
      </IconButton>
    </Grid>
  );
};

const cartQuantityStyles = () => ({
  icon: cardHoverScale,
});

CartQuantity.propTypes = {
  id: PropTypes.number.isRequired,
  quantity: PropTypes.number.isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
};

export default CartQuantity;
