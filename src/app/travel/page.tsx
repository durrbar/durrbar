import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';

import { TravelLandingView } from 'src/sections/_travel/view/travel-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Design Masterclass Course | Travel - ${CONFIG.site.name}` };

export default async function TravelLandingPage() {

  const { latest } = await getLatestPosts();
  return <TravelLandingView latestPosts={latest} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
