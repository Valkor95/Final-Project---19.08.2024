import PropTypes from 'prop-types';

import { Grid, Paper, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

import ProductImage from '../../CartWindow/child/ProductImage.jsx';
import ProductPrice from '../../CartWindow/child/ProductPrice';
import ProductTitle from '../../CartWindow/child/ProductTitle';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const ProductList = ({ cartProducts, isLoading }) => {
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
            sx={{ marginBottom: 1 }}
          >
            <Grid
              container
              spacing={1}
              alignItems="center"
              justifyContent="space-evenly"
              sx={{ marginBottom: '10px' }}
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
