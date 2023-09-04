import useSWR from 'swr';
import { useMemo } from 'react';
// utils
import { fetcher, endpoints } from 'src/utils/axios';
// types
import type { IProductItem } from 'src/types/product';
import { API, Storage } from 'aws-amplify';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';
import { createProduct } from 'src/graphql/mutations';
import { CreateProductInput, CreateProductMutation } from 'src/API';
import { getProduct, listProducts } from 'src/graphql/queries';

// ----------------------------------------------------------------------

export function useGetProducts() { 
  const URL = endpoints.product.list;

  const { data, isLoading, error, isValidating } = useSWR(URL, allProduct);

  const memoizedValue = useMemo(
    () => ({
      products: (data?.data?.listProducts?.items as IProductItem[]) || [],
      productsLoading: isLoading,
      productsError: error,
      productsValidating: isValidating,
      productsEmpty: !isLoading && !data?.data?.listProducts?.items.length,
    }),
    [data?.data?.listProducts?.items, error, isLoading, isValidating]
  );

  return memoizedValue;
}

export const allProduct = async () => {
  // const [url, config] = Array.isArray(args) ? args : [args];

  const res: any = await API.graphql({
    query: listProducts,
    authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS
  });

  return res;
};

export const oneProduct = async (productId: string) => {
  // const [url, config] = Array.isArray(args) ? args : [args];

  // console.log('productId', productId)

  const res: any = await API.graphql({
    query: getProduct,
    authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
    variables: {
      id: productId
    }
  });

  return res;
};

// ----------------------------------------------------------------------

async function fetchimg(imgId: string) {
  const data = await Storage.get(imgId)
  return data;
}

export function useImage(imgId: string) {
  const { data, error } = useSWR(imgId, fetchimg)
  const img = data;
  return img;
}

export function useGetProduct(productId: string) {
  const URL = productId ? [endpoints.product.details, { params: { productId } }] : null;

  const { data, isLoading, error, isValidating } = useSWR(productId, oneProduct);

  // console.log('oneP', data.data)

  // const updateData = {
  //   ...data,
  //   data: {
  //     ...data.data,
  //     getProduct: {
  //       ...data.data.getProduct,
  //       images: {
  //         ...data.data.getProduct.images.map(async(img: string) => useImage(img)) as unknown as string[]
  //       }
  //     }
  //   }
  // }

  // console.log('updateData', updateData)

  const memoizedValue = useMemo(
    () => ({
      product: data?.data?.getProduct as IProductItem,
      productLoading: isLoading,
      productError: error,
      productValidating: isValidating,
    }),
    [data?.data?.getProduct, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchProducts(query: string) {
  const URL = query ? [endpoints.product.search, { params: { query } }] : null;

  const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, {
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: (data?.results as IProductItem[]) || [],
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

export async function useCreateProduct(productData: IProductItem) {
  const { 
    sku,
    name,
    code,
    price,
    taxes,
    tags,
    gender,
    sizes,
    publish,
    coverUrl,
    images,
    colors,
    quantity,
    category,
    available,
    totalSold,
    description,
    totalRatings,
    totalReviews,
    inventoryType,
    subDescription,
    priceSale,
    saleLabel,
    newLabel } = productData;

  const createInput: CreateProductInput = {
    sku,
    name,
    code,
    price: price as unknown as string,
    taxes: taxes as unknown as string,
    tags,
    gender,
    sizes,
    publish,
    coverUrl,
    images,
    colors,
    quantity,
    category,
    available,
    totalSold,
    description,
    totalRatings,
    totalReviews,
    inventoryType,
    subDescription,
    priceSale,
    saleLabel,
    newLabel
  }
  const response = await API.graphql({
    authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
    query: createProduct,
    variables: {
      input: createInput
    }
  }) as { data: CreateProductMutation, error: any[] };

  return response;
}