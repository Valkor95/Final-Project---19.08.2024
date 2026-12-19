import PropTypes from 'prop-types';
import { Grid } from "@mui/material";
import ProductCard from './ProductCard.jsx';

const ProductGrid = ({ products }) => (
    <Grid container spacing={2} sx={{ padding: 2 }}>
        {products.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
                <ProductCard product={product} />
            </Grid>
        ))}
    </Grid>
);

ProductGrid.propTypes = {
    products: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number.isRequired,
        image: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
    }).isRequired).isRequired,
};

export default ProductGrid;
