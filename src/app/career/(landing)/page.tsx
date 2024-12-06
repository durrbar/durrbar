import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';

import { CareerLandingView } from 'src/sections/_career/view/career-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Home | Career - ${CONFIG.site.name}` };

export default async function CareerLandingPage() {

  const { latest } = await getLatestPosts();

  return <CareerLandingView latestPosts={latest} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };