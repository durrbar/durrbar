import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';

import ElearningLandingView from 'src/sections/_elearning/view/elearning-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `E-learning - ${CONFIG.site.name}` };

export default async function ElearningLandingPage() {
  const { latestPosts } = await getLatestPosts();

  return <ElearningLandingView latestPosts={latestPosts} />;
}
