import PropTypes from 'prop-types';

import { Box, Grid } from '@mui/material';

const ProductImage = ({ image, title }) => {
  return (
    <Grid
      item
      xs={3}
      md={2}
      lg={1}
    >
      <Box
        component="img"
        src={image}
        alt={title}
        sx={{ maxWidth: '100%', height: 'auto' }}
      />
    </Grid>
  );
};

ProductImage.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export default ProductImage;
