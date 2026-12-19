import PropTypes from 'prop-types';
import { Grid, Typography } from '@mui/material';

const ProductPrice = ({ price, quantity }) => {
    return (
        <Grid item xs={2}>
            <Typography>Цена: ${price * quantity}</Typography>
        </Grid>
    );
};

ProductPrice.propTypes = {
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
};

export default ProductPrice;
