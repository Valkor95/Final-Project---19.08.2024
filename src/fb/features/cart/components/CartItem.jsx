import PropTypes from 'prop-types';

import DeleteIcon from '@mui/icons-material/Delete';
import { Grid, IconButton, Paper } from '@mui/material';

import { cardHoverScale } from '@/fb/lib/cardStyles.js';
import ProductImage from './ProductImage.jsx';
import ProductPrice from './ProductPrice.jsx';
import ProductTitle from './ProductTitle.jsx';
import CartQuantity from './CartQuantity.jsx';

const CartItem = props => {
  const { line, onIncrement, onDecrement, onRemove } = props;
  const styles = cartItemStyles();

  return (
    <Paper sx={styles.item}>
      <Grid
        container
        spacing={1}
        alignItems="center"
        sx={styles.grid}
      >
        <ProductImage
          image={line.product.image}
          title={line.product.title}
        />
        <ProductTitle title={line.product.title} />
        <CartQuantity
          id={line.id}
          quantity={line.quantity}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
        <ProductPrice
          price={line.price}
          quantity={line.quantity}
        />
        <Grid
          item
          xs={2}
          lg={1}
        >
          <IconButton
            aria-label={`Remove ${line.product.title}`}
            onClick={() => onRemove(line.id)}
          >
            <DeleteIcon
              color="error"
              sx={styles.deleteIcon}
            />
          </IconButton>
        </Grid>
      </Grid>
    </Paper>
  );
};

const cartItemStyles = () => ({
  item: {
    backgroundColor: '#fff',
    padding: '8px',
    textAlign: 'center',
    color: 'text.secondary',
    marginBottom: '16px',
  },
  grid: { marginBottom: '10px' },
  deleteIcon: cardHoverScale,
});

CartItem.propTypes = {
  line: PropTypes.shape({
    id: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
    price: PropTypes.number.isRequired,
    product: PropTypes.shape({
      image: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    }).isRequired,
  }).isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default CartItem;
