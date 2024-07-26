import { CONFIG } from 'src/config-global';
import { getLatestPosts } from 'src/actions/blog-ssr';
import { getProducts } from 'src/actions/product-ssr';

import { HomeView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Durrbar - The Company of Solution',
};

export default async function HomePage() {
  const { products } = await getProducts();
  const { latest } = await getLatestPosts();

  return <HomeView latestPosts={latest.slice(0, 4)} products={products} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
