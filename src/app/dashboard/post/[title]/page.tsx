import type { IPostItem } from 'src/types/blog';
import type { ReadonlyURLSearchParams } from 'next/navigation';

import { endpoints } from 'src/utils/axios-old';

import { CONFIG } from 'src/config-global';
import { getPost } from 'src/actions/blog-ssr';

import { PostDetailsView } from 'src/sections/blog/view';

// ----------------------------------------------------------------------

type Props = {
  params: { title: string };
  searchParams: ReadonlyURLSearchParams;
};

export const metadata = { title: `Post details | Dashboard - ${CONFIG.site.name}` };

export default async function PostDetailsPage({ params: { title }, searchParams }: Props) {
  const URL = `${endpoints.post.details}/${title}`;

  const { post }: { post: IPostItem } = await getPost(URL);

  return <PostDetailsView post={post} />;
}
