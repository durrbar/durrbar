import useSWR from 'swr';
import { useMemo } from 'react';
// utils
import { fetcher, endpoints } from 'src/utils/axios';
// types
import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

const options = {
  revalidateIfStale: false,
  revalidateOnFocus: false
}

// ----------------------------------------------------------------------

export function useGetPosts(queryParams?: string) {
  // Construct the URL with query parameters
  const queryString = new URLSearchParams(queryParams).toString();
  const URL = endpoints.post.main.concat('?', queryString);

  const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, options);

  const memoizedValue = useMemo(
    () => ({
      posts: (data?.posts as IPostItemsPagination) || [],
      postsLoading: isLoading,
      postsError: error,
      postsValidating: isValidating,
      postsEmpty: !isLoading && !data?.posts?.data?.length,
    }),
    [data?.posts, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetPost(id: string, queryParams?: string) {
  // Construct the URL with query parameters
  const queryString = new URLSearchParams(queryParams).toString();
  const URL = endpoints.post.main.concat('/', id).concat('?', queryString);

  const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, options);

  const memoizedValue = useMemo(
    () => ({
      post: data?.post as IPostItem,
      postLoading: isLoading,
      postError: error,
      postValidating: isValidating,
    }),
    [data?.post, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetLatestPosts() {
  const URL = endpoints.post.latest;

  const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, options);

  const memoizedValue = useMemo(
    () => ({
      latestPosts: (data?.latest as IPostItem[]) || [],
      latestPostsLoading: isLoading,
      latestPostsError: error,
      latestPostsValidating: isValidating,
      latestPostsEmpty: !isLoading && !data?.latest.length,
    }),
    [data?.latest, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export function useGetFeaturedPosts() {
  const URL = endpoints.post.featureds;

  const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, options);

  const memoizedValue = useMemo(
    () => ({
      featuredPosts: (data?.featureds as IPostItem[]) || [],
      featuredPostsLoading: isLoading,
      featuredPostsError: error,
      featuredPostsValidating: isValidating,
      featuredPostsEmpty: !isLoading && !data?.featureds?.length,
    }),
    [data?.featureds, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

export function useSearchPosts(query: string) {
  const URL = query ? [endpoints.post.search, { params: { query } }] : '';

  const { data, isLoading, error, isValidating } = useSWR(URL, fetcher, {
    keepPreviousData: true,
  });

  const memoizedValue = useMemo(
    () => ({
      searchResults: (data?.results as IPostItem[]) || [],
      searchLoading: isLoading,
      searchError: error,
      searchValidating: isValidating,
      searchEmpty: !isLoading && !data?.results.length,
    }),
    [data?.results, error, isLoading, isValidating]
  );

  return memoizedValue;
}
