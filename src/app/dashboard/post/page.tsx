import type { IPostItemsPagination } from 'src/types/blog';
import type { ReadonlyURLSearchParams } from 'next/navigation';

import { endpoints } from 'src/utils/axios-old';

import { getPosts } from 'src/actions/blog-ssr';

import { PostListView } from 'src/sections/blog/view';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
  searchParams: ReadonlyURLSearchParams;
};

export const metadata = {
  title: 'Dashboard: Post List',
};

export default async function PostListPage({ params, searchParams }: Props) {
  const queryString = new URLSearchParams(searchParams).toString();

  const URL = `${endpoints.post.dashboard}?${queryString}`;

  const { posts }: { posts: IPostItemsPagination } = await getPosts(URL);

  return <PostListView posts={posts} />;
}
