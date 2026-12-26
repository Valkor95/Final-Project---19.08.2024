import PropTypes from 'prop-types';

import DeleteIcon from '@mui/icons-material/Delete';
import { IconButton, Paper, Typography } from '@mui/material';

import { cardHoverScale } from '@/fb/lib/cardStyles.js';

const CartUnavailableMessage = props => {
  const { onRemove } = props;
  const styles = cartUnavailableMessageStyles();

  return (
    <Paper sx={styles.item}>
      <Typography sx={styles.text}>Товар недоступен</Typography>
      <IconButton
        aria-label="Remove unavailable product"
        onClick={onRemove}
      >
        <DeleteIcon
          color="error"
          sx={styles.deleteIcon}
        />
      </IconButton>
    </Paper>
  );
};

const cartUnavailableMessageStyles = () => ({
  item: {
    backgroundColor: '#fff',
    padding: '8px',
    textAlign: 'center',
    color: 'text.secondary',
    marginBottom: '16px',
  },
  text: { display: 'inline' },
  deleteIcon: cardHoverScale,
});

CartUnavailableMessage.propTypes = {
  onRemove: PropTypes.func.isRequired,
};

export default CartUnavailableMessage;
