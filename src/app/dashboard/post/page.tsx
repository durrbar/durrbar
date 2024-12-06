

import { CONFIG } from 'src/config-global';

import { PostListView } from 'src/sections/blog/view';

// ----------------------------------------------------------------------



export const metadata = { title: `Post list | Dashboard - ${CONFIG.site.name}` };

export default async function PostListPage() {

  return <PostListView />;
}
