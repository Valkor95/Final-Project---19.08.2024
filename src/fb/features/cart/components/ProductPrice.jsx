import PropTypes from 'prop-types';

import { Grid, Typography } from '@mui/material';

const ProductPrice = props => {
  const { price, quantity } = props;

  return (
    <Grid
      item
      xs={4}
      lg={2}
    >
      <Typography>Цена: ${price * quantity}</Typography>
    </Grid>
  );
};

ProductPrice.propTypes = {
  price: PropTypes.number.isRequired,
  quantity: PropTypes.number.isRequired,
};

export default ProductPrice;
