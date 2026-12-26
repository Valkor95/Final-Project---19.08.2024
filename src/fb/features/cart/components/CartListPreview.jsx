import PropTypes from 'prop-types';

import { Paper, Typography } from '@mui/material';

import ProductImage from './ProductImage.jsx';
import ProductPrice from './ProductPrice.jsx';
import ProductTitle from './ProductTitle.jsx';

const CartListPreview = props => {
  const { lines, unavailableEntries, onRemove } = props;
  const styles = cartListPreviewStyles();

  return (
    <>
      {lines.map(line => (
        <Paper
          key={line.id}
          sx={styles.item}
        >
          <ProductImage
            image={line.product.image}
            title={line.product.title}
          />
          <ProductTitle title={line.product.title} />
          <Typography>Количество: {line.quantity}</Typography>
          <ProductPrice
            price={line.price}
            quantity={line.quantity}
          />
        </Paper>
      ))}
      {unavailableEntries.map(entry => (
        <Paper
          key={entry.id}
          sx={styles.item}
        >
          <Typography>Товар не найден</Typography>
          {onRemove && (
            <Typography
              component="button"
              type="button"
              onClick={() => onRemove(entry.id)}
              sx={styles.removeButton}
            >
              Удалить
            </Typography>
          )}
        </Paper>
      ))}
    </>
  );
};

const cartListPreviewStyles = () => ({
  item: {
    backgroundColor: '#fff',
    padding: '8px',
    textAlign: 'center',
    color: 'text.secondary',
    marginBottom: '8px',
  },
  removeButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'error.main',
    textDecoration: 'underline',
  },
});

CartListPreview.propTypes = {
  lines: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
      price: PropTypes.number.isRequired,
      product: PropTypes.shape({
        image: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
      }).isRequired,
    }),
  ).isRequired,
  unavailableEntries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
    }),
  ).isRequired,
  onRemove: PropTypes.func,
};

export default CartListPreview;
