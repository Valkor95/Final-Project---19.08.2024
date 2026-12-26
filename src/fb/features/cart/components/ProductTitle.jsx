import PropTypes from 'prop-types';

import { Grid, Typography } from '@mui/material';

const ProductTitle = props => {
  const { title } = props;

  return (
    <Grid
      item
      xs={9}
      md={10}
      lg={5}
    >
      <Typography variant="h6">{title}</Typography>
    </Grid>
  );
};

ProductTitle.propTypes = {
  title: PropTypes.string.isRequired,
};

export default ProductTitle;
