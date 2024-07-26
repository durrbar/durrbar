import { CONFIG } from 'src/config-global';
import { getProducts } from 'src/actions/product-ssr';

import EcommerceProductsView from 'src/sections/_ecommerce/view/ecommerce-products-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Products | E-commerce - ${CONFIG.site.name}` };

export default async function EcommerceProductsPage() {
  const { products } = await getProducts();

  return <EcommerceProductsView products={products} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
