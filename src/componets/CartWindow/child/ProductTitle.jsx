import PropTypes from 'prop-types';
import { Grid, Typography } from '@mui/material';

const ProductTitle = ({ title }) => {
    return (
        <Grid item xs={5}>
            <Typography variant="h6">{title}</Typography>
        </Grid>
    );
};

ProductTitle.propTypes = {
    title: PropTypes.string.isRequired,
};

export default ProductTitle;
