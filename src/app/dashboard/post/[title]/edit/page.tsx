import type { ReadonlyURLSearchParams } from 'next/navigation';

import { CONFIG } from 'src/config-global';

import { PostEditView } from 'src/sections/blog/view';

// ----------------------------------------------------------------------

type Props = {
  params: { title: string };
  searchParams: ReadonlyURLSearchParams;
};

export const metadata = { title: `Post edit | Dashboard - ${CONFIG.site.name}` };

export default async function PostEditPage({ params, searchParams }: Props) {
  return <PostEditView params={params} searchParams={searchParams} />;
}
