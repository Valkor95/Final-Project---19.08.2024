import PropTypes from 'prop-types';
import { Grid } from '@mui/material';

const ProductImage = ({ image, title }) => {
    return (
        <Grid item xs={1}>
            <img src={image} alt={title} style={{ maxWidth: '100%', height: 'auto' }} />
        </Grid>
    );
};

ProductImage.propTypes = {
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
};

export default ProductImage;
