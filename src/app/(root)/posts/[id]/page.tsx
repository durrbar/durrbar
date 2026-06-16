import { CONFIG } from 'src/config-global';

import { PostDetailsHomeView } from 'src/sections/blog/view';

export const metadata = { title: `Post details - ${CONFIG.site.name}` };

// ----------------------------------------------------------------------

export default async function PostPage() {

  return <PostDetailsHomeView />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
