import PropTypes from 'prop-types';

import { Box, Stack, Typography } from '@mui/material';

import CartItem from './CartItem.jsx';
import CartUnavailableMessage from './CartUnavailableMessage.jsx';

const CartList = props => {
  const { lines, unavailableEntries, isLoading, onIncrement, onDecrement, onRemove } = props;
  const styles = cartListStyles();

  if (isLoading) {
    return <Typography>Загрузка...</Typography>;
  }

  if (lines.length === 0 && unavailableEntries.length === 0) {
    return (
      <Box sx={styles.empty}>
        <Typography variant="h6">Корзина пуста!</Typography>
      </Box>
    );
  }

  return (
    <Box sx={styles.container}>
      <Stack>
        {lines.map(line => (
          <CartItem
            key={line.id}
            line={line}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onRemove={onRemove}
          />
        ))}
        {unavailableEntries.map(entry => (
          <CartUnavailableMessage
            key={entry.id}
            onRemove={() => onRemove(entry.id)}
          />
        ))}
      </Stack>
    </Box>
  );
};

const cartListStyles = () => ({
  empty: { textAlign: 'center', marginTop: 2 },
  container: { flexGrow: 1 },
});

CartList.propTypes = {
  lines: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
      price: PropTypes.number.isRequired,
    }),
  ).isRequired,
  unavailableEntries: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      quantity: PropTypes.number.isRequired,
    }),
  ).isRequired,
  isLoading: PropTypes.bool.isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export default CartList;
