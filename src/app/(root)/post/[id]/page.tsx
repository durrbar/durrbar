import type { IPostItem } from 'src/types/blog';
import type { Metadata, ResolvingMetadata } from 'next';

import { getPost } from 'src/actions/blog-ssr';

import { PostDetailsHomeView } from 'src/sections/blog/view';

type Props = {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

export async function generateMetadata(
  { params: { id }, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { post } = await getPost(id);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: post.title,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

// ----------------------------------------------------------------------

export default async function PostPage({ params: { id }, searchParams }: Props) {
  const { post }: { post: IPostItem } = await getPost(id);

  return <PostDetailsHomeView post={post} />;
}
