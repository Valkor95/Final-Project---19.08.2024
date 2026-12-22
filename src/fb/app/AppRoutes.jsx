import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '@/fb/config/routes.js';

import CartRoute from './routes/CartRoute.jsx';
import CatalogRoute from './routes/CatalogRoute.jsx';
import CheckoutRoute from './routes/CheckoutRoute.jsx';
import ProductRoute from './routes/ProductRoute.jsx';

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path={ROUTES.HOME}
        element={<CatalogRoute />}
      />
      <Route
        path={`${ROUTES.CATEGORY}/:categoriesName`}
        element={<CatalogRoute />}
      />
      <Route
        path={ROUTES.CART}
        element={<CartRoute />}
      />
      <Route
        path={`${ROUTES.CARD}/:id`}
        element={<ProductRoute />}
      />
      <Route
        path={ROUTES.CHECKOUT}
        element={<CheckoutRoute />}
      />
    </Routes>
  );
};

export default AppRoutes;
