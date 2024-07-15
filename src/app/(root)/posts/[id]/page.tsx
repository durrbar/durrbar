import type { IPostItem } from 'src/types/blog';
import type { Metadata, ResolvingMetadata } from 'next';
import type { ICommentPagination } from 'src/types/comment';
import type { ReadonlyURLSearchParams } from 'next/navigation';

import { endpoints } from 'src/utils/axios-old';

import { CONFIG } from 'src/config-global';
import { getComments } from 'src/actions/comments-ssr';
import { getPost, getLatestPosts } from 'src/actions/blog-ssr';

import { PostDetailsHomeView } from 'src/sections/blog/view';

type Props = {
  params: { id: string };
  searchParams: ReadonlyURLSearchParams;
};

export async function generateMetadata(
  { params: { id }, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const URL = `${endpoints.post.details(id)}`;

  const { post } = await getPost(URL);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${post.title} - ${CONFIG.site.name}`,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

// ----------------------------------------------------------------------

export default async function PostPage({ params: { id }, searchParams }: Props) {
  const queryString = new URLSearchParams(searchParams).toString();

  const URL = `${endpoints.post.details(id)}`;

  const { post }: { post: IPostItem } = await getPost(URL);

  const { latest }: { latest: IPostItem[] } = await getLatestPosts();

  const { comments }: { comments: ICommentPagination } = await getComments(id, queryString);

  console.log('comments', comments)

  return <PostDetailsHomeView post={post} latestPosts={latest} comments={comments} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
