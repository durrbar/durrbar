import type { ReadonlyURLSearchParams } from 'next/navigation';

import { CONFIG } from 'src/config-global';

import { PostDetailsView } from 'src/sections/blog/view';

// ----------------------------------------------------------------------

type Props = {
  params: { title: string };
  searchParams: ReadonlyURLSearchParams;
};

export const metadata = { title: `Post details | Dashboard - ${CONFIG.site.name}` };

export default async function PostDetailsPage({ params, searchParams }: Props) {

  return <PostDetailsView params={params} searchParams={searchParams} />;
}
