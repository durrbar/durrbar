
// types
import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

// utils
import axios, { fetcher, endpoints } from 'src/utils/axios-old';

const options = {
  revalidateIfStale: false,
  revalidateOnFocus: false
}

// ----------------------------------------------------------------------

export function useGetPosts(URL: string) {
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

export function useGetPost(URL: string) {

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

export async function createPost(postData: IPostItem) {
  const URL = endpoints.post.dashboard;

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
      const posts: IPostItem[] = [...currentData.posts, response?.data?.post];

      return {
        ...currentData,
        posts,
      };
    },
    false
  );
}

export async function updatePost(postData: Partial<IPostItem>, id: string) {
  const URL = endpoints.post.dashboard;

  /**
   * Work on server
   */
  // const response = 
  await axios.put(URL.concat('/', id), postData);
  /**
   * Work in local
   */
  mutate(URL.concat('/', id));
  // mutate(
  //   URL,
  //   (currentData: any) => {
  //     const posts: IPostItem[] = currentData.posts.map((post: IPostItem) => {

  //       // Update the post if it matches the updatedPost
  //       return post.id === updatedPost.id ? { ...updatedPost } : post;
  //     });

  //     return {
  //       ...currentData,
  //       posts,
  //     };
  //   },
  //   false
  // );
}

export async function deletePost(postId: string) {
  const URL = endpoints.post.dashboard;

  /**
   * Work on server
   */
  await axios.delete(URL.concat('/', postId));

  /**
   * Work in local
   */
  mutate(
    URL,
    (currentData: any) => {
      const posts: IPostItem[] = currentData.posts.filter(
        (post: IPostItem) => post.id !== postId
      );

      return {
        ...currentData,
        posts,
      };
    },
    false
  );
}