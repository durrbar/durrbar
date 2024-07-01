import { getProducts } from 'src/actions/product-ssr';

import EcommerceProductsView from 'src/sections/_ecommerce/view/ecommerce-products-view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'E-commerce: Products',
};

export default async function EcommerceProductsPage() {
  const { products } = await getProducts();

  return <EcommerceProductsView products={products} />;
}
