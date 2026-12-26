import { useSelector } from 'react-redux';

import { Box, Stack, Typography } from '@mui/material';

import { useGetProductsQuery } from '@/fb/features/catalog/api/catalogApi.js';
import ProductItem from '@/componets/CartWindow/child/ProductItem.jsx';

const CartWindow = () => {
  const styles = cartWindowStyles();

  const cartItems = useSelector(state => state.cartCount.items);
  const { data: products = [], isLoading } = useGetProductsQuery(undefined, {
    skip: cartItems.length === 0,
  });

  if (cartItems.length === 0) {
    return (
      <Box sx={styles.empty}>
        <Typography variant="h6">Корзина пуста!</Typography>
      </Box>
    );
  }

  if (isLoading) {
    return <Typography>Загрузка...</Typography>;
  }

  return (
    <Box sx={styles.container}>
      <Stack>
        {cartItems.map(cartItem => {
          const product = products.find(item => item.id === cartItem.id);

          if (!product) {
            return <Typography key={cartItem.id}>Товар не найден!</Typography>;
          }

          return (
            <ProductItem
              key={cartItem.id}
              product={product}
              cartItem={cartItem}
            />
          );
        })}
      </Stack>
    </Box>
  );
};

const cartWindowStyles = () => ({
  empty: { textAlign: 'center', marginTop: 2 },
  container: { flexGrow: 1 },
});

export default CartWindow;
