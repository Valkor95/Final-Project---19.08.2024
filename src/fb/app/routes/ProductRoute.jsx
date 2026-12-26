import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

import { useGetProductByIdQuery } from '@/fb/features/catalog/api/catalogApi.js';
import LoadingIndicator from '@/fb/features/catalog/components/LoadingIndicator.jsx';
import NoProductsMessage from '@/fb/features/catalog/components/NoProductsMessage.jsx';
import ProductDetails from '@/fb/features/catalog/components/ProductDetails.jsx';
import { addToCart } from '@/fb/features/cart/stores/cartCount.js';

const ProductRoute = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentData: product, isFetching, isError, refetch } = useGetProductByIdQuery(id);

  if (isFetching && !product) return <LoadingIndicator />;
  if (isError) return <NoProductsMessage onRetry={refetch} />;
  if (!product) return <NoProductsMessage />;

  return (
    <ProductDetails
      product={product}
      onAddToCart={productId => dispatch(addToCart({ id: productId }))}
    />
  );
};

export default ProductRoute;
