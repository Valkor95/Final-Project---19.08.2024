import PropTypes from 'prop-types';

import { Grid } from '@mui/material';

import ProductCard from './ProductCard.jsx';

const ProductGrid = props => {
  const { products, onAddToCart } = props;
  const styles = productGridStyles();

  return (
    <Grid
      container
      spacing={2}
      sx={styles.grid}
    >
      {products.map(product => (
        <Grid
          item
          key={product.id}
          xs={12}
          sm={6}
          md={4}
          lg={3}
        >
          <ProductCard
            product={product}
            onAddToCart={onAddToCart}
          />
        </Grid>
      ))}
    </Grid>
  );
};

const productGridStyles = () => ({
  grid: { padding: 2 },
});

ProductGrid.propTypes = {
  onAddToCart: PropTypes.func.isRequired,
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      image: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
    }).isRequired,
  ).isRequired,
};

export default ProductGrid;
