import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

import axios, { fetcher, endpoints } from 'src/utils/axios-old';

// ----------------------------------------------------------------------

type PostsData = {
  posts: IPostItemsPagination;
};

export function useGetPosts(URL: string) {
  const { data, isLoading, error, isValidating } = useSWR<PostsData>(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      posts: data?.posts,
      postsLoading: isLoading,
      postsError: error,
      postsValidating: isValidating,
      postsEmpty: !isLoading && !data?.posts.data.length,
    }),
    [data?.posts, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type PostData = {
  post: IPostItem;
};

export function useGetPost(URL: string) {
  const { data, isLoading, error, isValidating } = useSWR<PostData>(URL, fetcher);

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

type LatestPostsData = {
  latest: IPostItem[];
};

export function useGetLatestPosts() {
  const URL = endpoints.post.latest;

  const { data, isLoading, error, isValidating } = useSWR<LatestPostsData>(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      latestPosts: data?.latest || [],
      latestPostsLoading: isLoading,
      latestPostsError: error,
      latestPostsValidating: isValidating,
      latestPostsEmpty: !isLoading && !data?.latest?.length,
    }),
    [data?.latest, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type FeaturedPostsData = {
  featureds: IPostItem[];
};

export function useGetFeaturedPosts() {
  const URL = endpoints.post.featureds;

  const { data, isLoading, error, isValidating } = useSWR<FeaturedPostsData>(URL, fetcher);

  const memoizedValue = useMemo(
    () => ({
      featuredPosts: data?.featureds || [],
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

type SearchResultsData = {
  results: IPostItem[];
};

export function useSearchPosts(query: string) {
  const URL = query ? [endpoints.post.search, { params: { query } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<SearchResultsData>(URL, fetcher, {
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

export async function createPost(postData: IPostItem) {
  const URL = endpoints.post.dashboard.root;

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

export async function updatePost(postData: Partial<IPostItem> & { _method?: string }, id: string) {
  const URL = endpoints.post.dashboard.details(id);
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
  const URL = endpoints.post.dashboard.details(postId);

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
      const posts: IPostItem[] = currentData.posts.filter((post: IPostItem) => post.id !== postId);

      return {
        ...currentData,
        posts,
      };
    },
    false
  );
}
