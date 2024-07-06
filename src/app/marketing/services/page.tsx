import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';

import MarketingServicesView from 'src/sections/_marketing/view/marketing-services-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Services | Marketing - ${CONFIG.site.name}` };

export default async function MarketingServicesPage() {

  const { latest } = await getLatestPosts();

  return <MarketingServicesView latestPosts={latest} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
