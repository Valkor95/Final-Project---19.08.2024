import PropTypes from 'prop-types';

import { Grid, Paper, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import ProductImage from '@/fb/features/cart/components/ProductImage.jsx';
import ProductPrice from '@/fb/features/cart/components/ProductPrice.jsx';
import ProductTitle from '@/fb/features/cart/components/ProductTitle.jsx';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const ProductList = props => {
  const { cartProducts, isLoading } = props;
  const styles = productListStyles();

  return (
    <>
      {cartProducts.map(({ id, quantity, product }) => {
        if (isLoading) {
          return (
            <Typography
              key={id}
              role="status"
            >
              Loading...
            </Typography>
          );
        }

        if (!product) {
          return <Typography key={id}>Product not found</Typography>;
        }

        return (
          <Item
            key={id}
            sx={styles.item}
          >
            <Grid
              container
              spacing={1}
              alignItems="center"
              justifyContent="space-evenly"
              sx={styles.grid}
            >
              <ProductImage
                image={product.image}
                title={product.title}
              />
              <ProductTitle title={product.title} />
              <Typography>Количество: {quantity}</Typography>
              <ProductPrice
                price={product.price}
                quantity={quantity}
              />
            </Grid>
          </Item>
        );
      })}
    </>
  );
};

const productListStyles = () => ({
  item: { marginBottom: 1 },
  grid: { marginBottom: '10px' },
});

ProductList.propTypes = {
  cartProducts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
      product: PropTypes.shape({
        image: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
      }),
    }).isRequired,
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
};

export default ProductList;
