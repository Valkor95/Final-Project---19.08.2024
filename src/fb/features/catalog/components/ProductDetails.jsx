import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { Box, Button, CardMedia, Grid, Typography } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';

const ProductDetails = props => {
  const { product, onAddToCart } = props;
  const styles = productDetailsStyles();

  return (
    <Box sx={styles.container}>
      <Grid
        container
        spacing={2}
      >
        <Grid
          item
          xs={12}
          sm={6}
        >
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={styles.image}
          />
        </Grid>
        <Grid
          item
          xs={12}
          sm={6}
        >
          <Typography
            variant="h4"
            gutterBottom
          >
            {product.title}
          </Typography>
          <Typography
            variant="h6"
            color="textSecondary"
            gutterBottom
          >
            Price: ${product.price}
          </Typography>
          <Typography
            variant="h5"
            gutterBottom
          >
            Category: {product.category}
          </Typography>
          <Typography
            variant="body2"
            paragraph
          >
            {product.description}
          </Typography>
          <Box sx={styles.actions}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => onAddToCart(product.id)}
            >
              Add to Cart
            </Button>
            <Button
              component={Link}
              to={ROUTES.HOME}
              variant="contained"
              color="secondary"
            >
              Back to menu
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

const productDetailsStyles = () => ({
  container: { padding: 1 },
  image: {
    width: '80%',
    height: 'auto',
    maxHeight: { xs: 260, sm: 'none' },
    objectFit: 'contain',
    mx: 'auto',
  },
  actions: { display: 'flex', flexWrap: 'wrap', gap: 2 },
});

ProductDetails.propTypes = {
  onAddToCart: PropTypes.func.isRequired,
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductDetails;
