import type { ReadonlyURLSearchParams } from 'next/navigation';
import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

import { endpoints } from 'src/utils/axios-old';

import { getPosts, getLatestPosts, getFeaturedPosts } from 'src/actions/blog-ssr';

import { PostListHomeView } from 'src/sections/blog';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
  searchParams: ReadonlyURLSearchParams;
};

export const metadata = {
  title: 'Post: List',
};

export default async function PostListHomePage({ params, searchParams }: Props) {
  const queryString = new URLSearchParams(searchParams).toString();

  const URL = `${endpoints.post.list}?${queryString}`;

  const { posts }: { posts: IPostItemsPagination } = await getPosts(URL);

  const { latest }: { latest: IPostItem[] } = await getLatestPosts();

  const { featureds }: { featureds: IPostItem[] } = await getFeaturedPosts();

  return <PostListHomeView posts={posts} latestPosts={latest} featuredPosts={featureds} />;
}
