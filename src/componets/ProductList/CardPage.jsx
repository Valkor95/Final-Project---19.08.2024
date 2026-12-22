import { useDispatch } from 'react-redux';
import { Link, useParams } from 'react-router-dom';

import { Box, Button, CardMedia, Grid, Typography } from '@mui/material';

import { ROUTES } from '@/fb/config/routes.js';

import { useGetProductByIdQuery } from '../../store/API/slices/fakeStoreApi.js';
import { addToCart } from '../../store/slices/cartCount.js';
import LoadingIndicator from './LoadingIndicator.jsx';
import NoProductsMessage from './NoProductsMesssage.jsx';

const CardPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: product, isLoading, isError } = useGetProductByIdQuery(id);

  const handleAddToCart = () => {
    dispatch(addToCart({ id: product.id }));
  };

  if (isLoading) return <LoadingIndicator />;
  if (isError) return <NoProductsMessage />;

  return (
    <Box sx={{ padding: 1 }}>
      <Grid
        container
        spacing={2}
      >
        <Grid
          item
          xs={12}
          sm={6}
        >
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{
              width: '80%',
              height: 'auto',
              maxHeight: { xs: 260, sm: 'none' },
              objectFit: 'contain',
              mx: 'auto',
            }}
          />
        </Grid>
        <Grid
          item
          xs={12}
          sm={6}
        >
          <Typography
            variant="h4"
            gutterBottom
          >
            {product.title}
          </Typography>
          <Typography
            variant="h6"
            color="textSecondary"
            gutterBottom
          >
            Price: ${product.price}
          </Typography>
          <Typography
            variant="h5"
            gutterBottom
          >
            Category: {product.category}
          </Typography>
          <Typography
            variant="body2"
            paragraph
          >
            {product.description}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>
            <Button
              component={Link}
              to={ROUTES.HOME}
              variant="contained"
              color="secondary"
              onClick={handleAddToCart}
            >
              Back to menu
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CardPage;
