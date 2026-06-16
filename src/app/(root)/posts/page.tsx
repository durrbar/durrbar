import { CONFIG } from 'src/config-global';

import { PostListHomeView } from 'src/sections/blog';

// ----------------------------------------------------------------------

export const metadata = { title: `Post list - ${CONFIG.site.name}` };

export default async function PostListHomePage() {

  return <PostListHomeView />;
}
