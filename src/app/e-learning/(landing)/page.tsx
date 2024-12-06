import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';

import ElearningLandingView from 'src/sections/_elearning/view/elearning-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Home | E-learning - ${CONFIG.site.name}` };

export default async function ElearningLandingPage() {
  const { latest } = await getLatestPosts();

  return <ElearningLandingView latestPosts={latest} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
