import type { IPostItem } from 'src/types/blog';

import { useMemo } from 'react';
import useSWR, { mutate } from 'swr';

import axios, { fetcher, endpoints } from 'src/utils/axios-old';

// ----------------------------------------------------------------------

type PostsData = {
  posts: IPostItem[];
};

export function useGetPosts() {
  const url = endpoints.post.list;

  const { data, isLoading, error, isValidating } = useSWR<PostsData>(url, fetcher);

  const memoizedValue = useMemo(
    () => ({
      posts: data?.posts || [],
      postsLoading: isLoading,
      postsError: error,
      postsValidating: isValidating,
      postsEmpty: !isLoading && !data?.posts.length,
    }),
    [data?.posts, error, isLoading, isValidating]
  );

  return memoizedValue;
}

// ----------------------------------------------------------------------

type PostData = {
  post: IPostItem;
};

export function useGetPost(title: string) {
  const url = title ? [endpoints.post.details, { params: { title } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<PostData>(url, fetcher);

  const memoizedValue = useMemo(
    () => ({
      post: data?.post,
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
  latestPosts: IPostItem[];
};

export function useGetLatestPosts(title: string) {
  const url = title ? [endpoints.post.latest, { params: { title } }] : '';

  const { data, isLoading, error, isValidating } = useSWR<LatestPostsData>(url, fetcher);

  const memoizedValue = useMemo(
    () => ({
      latestPosts: data?.latestPosts || [],
      latestPostsLoading: isLoading,
      latestPostsError: error,
      latestPostsValidating: isValidating,
      latestPostsEmpty: !isLoading && !data?.latestPosts.length,
    }),
    [data?.latestPosts, error, isLoading, isValidating]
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
      searchResults: (data?.results) || [],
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
