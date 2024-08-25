import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';
import { getFeaturedProducts } from 'src/actions/product-ssr';

import { HomeView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Durrbar - The Company of Solution',
};

export default async function HomePage() {
  const { featureds } = await getFeaturedProducts();
  const { latest } = await getLatestPosts();

  return <HomeView latestPosts={latest.slice(0, 4)} products={featureds} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
