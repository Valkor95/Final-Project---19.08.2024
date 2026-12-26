import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

import { useGetProductsByCategoryQuery, useGetProductsQuery } from '@/fb/features/catalog/api/catalogApi.js';
import LoadingIndicator from '@/fb/features/catalog/components/LoadingIndicator.jsx';
import NoProductsMessage from '@/fb/features/catalog/components/NoProductsMessage.jsx';
import ProductGrid from '@/fb/features/catalog/components/ProductGrid.jsx';
import { addToCart } from '@/fb/features/cart/stores/cartCount.js';

const CatalogRoute = () => {
  const { categoriesName } = useParams();
  const dispatch = useDispatch();
  const allProducts = useGetProductsQuery(undefined, { skip: Boolean(categoriesName) });
  const categoryProducts = useGetProductsByCategoryQuery(categoriesName, { skip: !categoriesName });
  const { currentData: products, isFetching, isError, refetch } = categoriesName ? categoryProducts : allProducts;

  if (isFetching && !products) return <LoadingIndicator />;
  if (isError) return <NoProductsMessage onRetry={refetch} />;
  if (!products?.length) return <NoProductsMessage />;

  return (
    <ProductGrid
      products={products}
      onAddToCart={id => dispatch(addToCart({ id }))}
    />
  );
};

export default CatalogRoute;
