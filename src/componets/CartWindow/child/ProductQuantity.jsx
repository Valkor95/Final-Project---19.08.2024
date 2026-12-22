import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Grid, IconButton, Typography } from '@mui/material';

import { cardHoverScale } from '@/fb/lib/cardStyles.js';

import { decrementQuantity, incrementQuantity } from '../../../store/slices/cartCount.js';

const ProductQuantity = ({ id, quantity }) => {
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
        <AddIcon sx={cardHoverScale} />
      </IconButton>
      <IconButton
        aria-label="Decrease quantity"
        onClick={() => dispatch(decrementQuantity({ id }))}
      >
        <RemoveIcon sx={cardHoverScale} />
      </IconButton>
    </Grid>
  );
};

ProductQuantity.propTypes = {
  id: PropTypes.number.isRequired,
  quantity: PropTypes.number.isRequired,
};

export default ProductQuantity;
