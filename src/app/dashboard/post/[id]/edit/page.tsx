import { CONFIG } from 'src/config-global';

import { PostEditView } from 'src/sections/blog/view';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
};

export const metadata = { title: `Post edit | Dashboard - ${CONFIG.site.name}` };

export default async function PostEditPage({ params }: Props) {
  return <PostEditView params={params} />;
}
