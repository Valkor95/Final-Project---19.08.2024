import PropTypes from 'prop-types';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';

import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import { useMediaQuery } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';
import { cardHover } from '@/fb/lib/cardStyles.js';

import { addToCart } from '../../store/slices/cartCount.js';

const ProductCard = ({ product }) => {
  const isSmallScreen = useMediaQuery('(max-width:1400px)');
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart({ id: product.id }));
  };

  const truncateText = (text, wordLimit) => {
    const words = text.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...';
    }
    return text;
  };

  return (
    <Card sx={{ maxWidth: 345, ...cardHover, padding: '15px' }}>
      <CardMedia
        component="img"
        alt={product.title}
        image={product.image}
        title={product.title}
        sx={{ objectFit: 'contain', height: 'auto', maxHeight: 500 }}
      />
      <CardContent>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
        >
          {product.title}
        </Typography>

        {isSmallScreen ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: 2 }}>
            <Typography
              gutterBottom
              variant="h5"
              component="div"
            >
              {product.price}$
            </Typography>
          </Box>
        ) : (
          <Typography
            gutterBottom
            variant="h4"
            component="div"
          >
            {product.price}$
          </Typography>
        )}

        <Typography
          variant="body2"
          sx={{ color: 'text.secondary' }}
        >
          {truncateText(product.description, 10)}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          component={Link}
          to={`${ROUTES.CARD}/${product.id}`}
          size="small"
        >
          Detail
        </Button>
        <Button
          variant="contained"
          color="success"
          size="small"
          onClick={handleAddToCart}
        >
          Buy
        </Button>
      </CardActions>
    </Card>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  }).isRequired,
};

export default ProductCard;
