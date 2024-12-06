import type { IPostItem } from 'src/types/blog';

import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';

import MarketingLandingView from 'src/sections/_marketing/view/marketing-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Home | Marketing - ${CONFIG.site.name}` };

export default async function MarketingLandingPage() {

  const { latest }: { latest: IPostItem[] } = await getLatestPosts();

  return <MarketingLandingView latestPosts={latest.slice(0, 4)} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
