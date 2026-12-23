import PropTypes from 'prop-types';

import { Box, Grid } from '@mui/material';

const ProductImage = props => {
  const { image, title } = props;
  const styles = productImageStyles();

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
        sx={styles.image}
      />
    </Grid>
  );
};

const productImageStyles = () => ({
  image: { maxWidth: '100%', height: 'auto' },
});

ProductImage.propTypes = {
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
};

export default ProductImage;
