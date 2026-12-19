import { Box, Grid, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import { useGetProductsQuery } from '../../store/API/slices/fakeStoreApi.js';
import ProductItem from '../CartWindow/child/ProductItem.jsx';

const CartWindow = () => {
    const cartItems = useSelector((state) => state.cartCount.items);
    const { data: products = [], isLoading } = useGetProductsQuery(undefined, {
        skip: cartItems.length === 0,
    });

    if (cartItems.length === 0) {
        return (
            <Box sx={{ textAlign: 'center', marginTop: 2 }}>
                <Typography variant="h6">Корзина пуста!</Typography>
            </Box>
        );
    }

    if (isLoading) {
        return <Typography>Загрузка...</Typography>;
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={1}>
                {cartItems.map((cartItem) => {
                    const product = products.find(item => item.id === cartItem.id);

                    if (!product) {
                        return <Typography key={cartItem.id}>Товар не найден!</Typography>;
                    }

                    return (
                        <ProductItem key={cartItem.id} product={product} cartItem={cartItem} />
                    );
                })}
            </Grid>
        </Box>
    );
};

export default CartWindow;
