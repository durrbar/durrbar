import type { ReadonlyURLSearchParams } from 'next/navigation';
import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

import { endpoints } from 'src/utils/axios-old';

import { CONFIG } from 'src/config-global';
import { getPosts, getLatestPosts, getFeaturedPosts } from 'src/actions/blog-ssr';

import { PostListHomeView } from 'src/sections/blog';

// ----------------------------------------------------------------------

type Props = {
  searchParams: ReadonlyURLSearchParams;
};

export const metadata = { title: `Post list - ${CONFIG.site.name}` };

export default async function PostListHomePage({ searchParams }: Props) {
  const queryString = new URLSearchParams(searchParams).toString();

  const URL = `${endpoints.post.list}?${queryString}`;

  const { posts }: { posts: IPostItemsPagination } = await getPosts(URL);

  const { latest }: { latest: IPostItem[] } = await getLatestPosts();

  const { featureds }: { featureds: IPostItem[] } = await getFeaturedPosts();

  return <PostListHomeView posts={posts} latestPosts={latest} featuredPosts={featureds} />;
}
