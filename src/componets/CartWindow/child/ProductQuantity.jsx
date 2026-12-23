import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Grid, IconButton, Typography } from '@mui/material';

import { cardHoverScale } from '@/fb/lib/cardStyles.js';

import { decrementQuantity, incrementQuantity } from '../../../store/slices/cartCount.js';

const ProductQuantity = props => {
  const { id, quantity } = props;
  const styles = productQuantityStyles();

  const dispatch = useDispatch();

  return (
    <Grid
      item
      xs={6}
      lg={3}
    >
      <Typography>Количество: {quantity}</Typography>
      <IconButton
        aria-label="Increase quantity"
        onClick={() => dispatch(incrementQuantity({ id }))}
      >
        <AddIcon sx={styles.icon} />
      </IconButton>
      <IconButton
        aria-label="Decrease quantity"
        onClick={() => dispatch(decrementQuantity({ id }))}
      >
        <RemoveIcon sx={styles.icon} />
      </IconButton>
    </Grid>
  );
};

const productQuantityStyles = () => ({
  icon: cardHoverScale,
});

ProductQuantity.propTypes = {
  id: PropTypes.number.isRequired,
  quantity: PropTypes.number.isRequired,
};

export default ProductQuantity;
