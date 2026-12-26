import PropTypes from 'prop-types';

import { Button, Typography } from '@mui/material';

const NoProductsMessage = props => {
  const { onRetry } = props;

  if (onRetry) {
    return (
      <div role="alert">
        <Typography>Could not load product data.</Typography>
        <Button onClick={onRetry}>Retry</Button>
      </div>
    );
  }

  return <Typography variant="h2">No products available.</Typography>;
};

NoProductsMessage.propTypes = {
  onRetry: PropTypes.func,
};

export default NoProductsMessage;
