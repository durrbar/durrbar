import { getProducts } from 'src/actions/product-ssr';

import { HomeView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Durrbar - The Company of Solution',
};

export default async function HomePage() {
  const { products } = await getProducts();

  return <HomeView products={products} />;
}
