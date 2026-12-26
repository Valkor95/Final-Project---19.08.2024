import { fakeStoreApi } from '@/fb/lib/fakeStoreApi.js';

const catalogApi = fakeStoreApi.injectEndpoints({
  endpoints: build => ({
    getCategories: build.query({
      query: () => '/products/categories',
    }),
    getProducts: build.query({
      query: () => '/products',
    }),
    getProductById: build.query({
      query: id => `/products/${id}`,
    }),
    getProductsByCategory: build.query({
      query: category => `/products/category/${category}`,
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useLazyGetCategoriesQuery,
  useLazyGetProductsQuery,
  useGetProductsQuery,
  useGetProductsByCategoryQuery,
  useLazyGetProductsByCategoryQuery,
  useGetProductByIdQuery,
} = catalogApi;
