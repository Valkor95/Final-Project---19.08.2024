import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';

import DeleteIcon from '@mui/icons-material/Delete';
import { Grid, IconButton, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

import { cardHoverScale } from '@/fb/lib/cardStyles.js';

import { removeFromCart } from '../../../store/slices/cartCount.js';
import ProductImage from './ProductImage';
import ProductPrice from './ProductPrice';
import ProductQuantity from './ProductQuantity';
import ProductTitle from './ProductTitle';

// Стили для Item
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

const ProductItem = props => {
  const { product, cartItem } = props;
  const styles = productItemStyles();

  const dispatch = useDispatch();

  return (
    <Item sx={styles.item}>
      <Grid
        container
        spacing={1}
        alignItems="center"
        sx={styles.grid}
      >
        <ProductImage
          image={product.image}
          title={product.title}
        />
        <ProductTitle title={product.title} />
        <ProductQuantity
          id={cartItem.id}
          quantity={cartItem.quantity}
        />
        <ProductPrice
          price={product.price}
          quantity={cartItem.quantity}
        />
        <Grid
          item
          xs={2}
          lg={1}
        >
          <IconButton
            aria-label={`Remove ${product.title}`}
            onClick={() => dispatch(removeFromCart({ id: cartItem.id }))}
          >
            <DeleteIcon
              color="error"
              sx={styles.deleteIcon}
            />
          </IconButton>
        </Grid>
      </Grid>
    </Item>
  );
};

const productItemStyles = () => ({
  item: { marginBottom: 2 },
  grid: { marginBottom: '10px' },
  deleteIcon: cardHoverScale,
});

ProductItem.propTypes = {
  product: PropTypes.shape({
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
  cartItem: PropTypes.shape({
    id: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
  }).isRequired,
};

export default ProductItem;
