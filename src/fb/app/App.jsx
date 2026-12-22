import { useSelector } from 'react-redux';

import AppRoutes from './AppRoutes.jsx';
import CategoryMenu from './layout/CategoryMenu.jsx';
import StorefrontLayout from './layout/StorefrontLayout.jsx';

const App = () => {
  const cartCount = useSelector(
    state => state.cartCount.items?.reduce((total, item) => total + item.quantity, 0) ?? 0,
  );

  return (
    <StorefrontLayout
      cartCount={cartCount}
      navigation={<CategoryMenu />}
    >
      <AppRoutes />
    </StorefrontLayout>
  );
};

export default App;
