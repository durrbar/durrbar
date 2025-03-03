import type { IProductItem } from 'src/types/product';

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

import axios, { fetcher, endpoints } from 'src/utils/axios-old';

// ----------------------------------------------------------------------

type ProductsData = {
  products: IProductItem[];
};

export function useGetProducts() {
  const url = endpoints.product.root;

  const { data, isLoading, error, isValidating } = useSWR<ProductsData>(url, fetcher);

  const memoizedValue = useMemo(
    () => ({
      products: data?.products || [],
      productsLoading: isLoading,
      productsError: error,
      productsValidating: isValidating,
      productsEmpty: !isLoading && !data?.products.length,
    }),
    [data?.products, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type ProductData = {
  product: IProductItem;
};

export function useGetProduct(productId: string) {
  const url = endpoints.product.details(productId);

  const { data, isLoading, error, isValidating } = useSWR<ProductData>(url, fetcher);

  const memoizedValue = useMemo(
    () => ({
      product: data?.product,
      productLoading: isLoading,
      productError: error,
      productValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type SearchResultsData = {
  results: IProductItem[];
};

export function useSearchProducts(query: string) {
  const url = query ? [endpoints.product.search, { params: { query } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<SearchResultsData>(url, fetcher, {
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: data?.results || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !data?.results.length,
    }),
    [data?.results, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export async function createProduct(postData: IProductItem) {
  const URL = endpoints.product.dashboard.root;

  /**
   * Work on server
   */
  const response = await axios.post(URL, postData);

  /**
   * Work in local
   */
  mutate(
    URL,
    (currentData: any) => {
      const posts: IProductItem[] = [...currentData.posts, response?.data?.post];

      return {
        ...currentData,
        posts,
      };
    },
    false
  );
}

export async function updateProduct(postData: Partial<IProductItem> & { _method?: string }, id: string) {
  const URL = endpoints.product.dashboard.details(id);
  postData._method = 'patch';

  /**
   * Work on server
   */
  // const response =
  await axios.postForm(URL, postData);
  /**
   * Work in local
   */
  mutate(URL);
  // mutate(
  //   URL,
  //   (currentData: any) => {
  //     const posts: IProductItem[] = currentData.posts.map((post: IProductItem) => {

  //       // Update the post if it matches the updatedProduct
  //       return post.id === updatedProduct.id ? { ...updatedProduct } : post;
  //     });

  //     return {
  //       ...currentData,
  //       posts,
  //     };
  //   },
  //   false
  // );
}

export async function deleteProduct(postId: string) {
  const URL = endpoints.product.dashboard.details(postId);

  /**
   * Work on server
   */
  await axios.delete(URL);

  /**
   * Work in local
   */
  mutate(
    URL,
    (currentData: any) => {
      const posts: IProductItem[] = currentData.posts.filter((post: IProductItem) => post.id !== postId);

      return {
        ...currentData,
        posts,
      };
    },
    false
  );
}
