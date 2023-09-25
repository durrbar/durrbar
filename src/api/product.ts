import useSWR from 'swr';
import { useMemo } from 'react';
// utils
import { fetcher, endpoints } from 'src/utils/axios';
// types
import type { IProductItem, IProductReview } from 'src/types/product';
import { API, Storage } from 'aws-amplify';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';
import { createProduct } from 'src/graphql/mutations';
import { CreateProductInput, CreateProductMutation, ListProductsQuery, ListProductsQueryVariables } from 'src/API';
import { getProduct, listProducts } from 'src/graphql/queries';
import { IReviewItem, IReviewReplyComment } from 'src/types/review';

// ----------------------------------------------------------------------

export const listProductsWithImages = async (productsProps: ListProductsQueryVariables) => {

  const res: any = await API.graphql({
    query: listProducts,
    variables: productsProps,
    authMode: GRAPHQL_AUTH_MODE.API_KEY
  });
  console.log('pro', res)
  const resData = await Promise.all(res.data.listProducts.items.map(async (product: IProductItem) => {
    const s3CoverUrl = await Storage.get(product.coverUrl, {
      expires: 3600
    })
    product.s3CoverUrl = s3CoverUrl
    return product
  }))

  res.data.listProducts.items = resData;

  const data = {
    products: {
      ...res.data.listProducts
    }
  }

  return data;
};

export function useGetProducts(productsProps: ListProductsQueryVariables) {
  const URL = endpoints.product.list;

  const { data, isLoading, error, isValidating } = useSWR(productsProps, listProductsWithImages);

  const memoizedValue = useMemo(
    () => ({
      products: (data?.products?.items as IProductItem[]) || [],
      productsLoading: isLoading,
      productsError: error,
      productsValidating: isValidating,
      productsEmpty: !isLoading && !data?.products?.items?.length,
    }),
    [data?.products?.items, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export const getProductById = async (productId: string) => {

  const res: any = await API.graphql({
    query: getProduct,
    authMode: GRAPHQL_AUTH_MODE.API_KEY,
    variables: {
      id: productId
    }
  });

  const s3Images = await Promise.all(res.data.getProduct.images.map(async (img: string) => {
    const image = await Storage.get(img, {
      expires: 3600
    });

    return image;
  }));

  const s3CoverUrl = await Storage.get(res.data?.getProduct?.coverUrl, {
    expires: 3600
  });

  const reviews = await Promise.all(res.data.getProduct.reviews.items.map(async (review: IReviewItem) => {

    if (!(review?.attachments === undefined)) {
      const attachments: string[] | undefined = await Promise.all(review?.attachments.map(async (attachment: string) => {
        const getAttachment: string = await Storage.get(attachment, {
          expires: 3600
        });

        return getAttachment;
      }))

      review.attachments = attachments;
    }

    if (!(review?.user?.avatarUrl === null)) {
      const avatarS3Url = await Storage.get(review.user.avatarUrl, {
        expires: 3600
      });

      review.user.avatarS3Url = avatarS3Url;

      return review;
    }

    // if (!(review?.replyComments?.items === undefined)) {

    //   const replyComments = await Promise.all(review?.replyComments?.items.map(async (replyComment: IReviewReplyComment) => {

    //     if (!(replyComment?.user?.avatarUrl === null)) {

    //       const avatarS3Url = await Storage.get(review.user.avatarUrl, {
    //         expires: 3600
    //       });

    //       replyComment.user.avatarS3Url = avatarS3Url;

    //       return replyComment;
    //     }
    //   })) as IReviewReplyComment[];

    //   review.replyComments.items = replyComments;

    //   return review;
    // }

  }));

  // const memories = ['128gb', '256gb', '512gb', '1tb']

  const response = {
    product: {
      ...res.data.getProduct,
      s3Images,
      s3CoverUrl,
      // memories,
      reviews: {
        ...res.data.getProduct.reviews,
        items: reviews,
      },
    }
  }

  return res;
};

export function useGetProduct(productId: string) {
  const URL = productId ? [endpoints.product.details, { params: { productId } }] : null;

  const { data, isLoading, error, isValidating } = useSWR(productId, getProductById);

  console.log('data', data)

  const memoizedValue = useMemo(
    () => ({
      product: data?.product as IProductItem,
      productLoading: isLoading,
      productError: error,
      productValidating: isValidating,
    }),
    [data?.product, error, isLoading, isValidating]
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