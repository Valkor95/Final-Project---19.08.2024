import { useSelector } from 'react-redux';

import { selectCartCount } from '@/fb/features/cart/stores/cartSelectors.js';
import AppRoutes from './AppRoutes.jsx';
import CategoryMenu from './layout/CategoryMenu.jsx';
import StorefrontLayout from './layout/StorefrontLayout.jsx';

const App = () => {
  const cartCount = useSelector(selectCartCount);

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
