import { CONFIG } from 'src/config-global';

import { ProductDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Product details | Dashboard - ${CONFIG.site.name}` };

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const { id } = params;
  return <ProductDetailsView id={id as string} />;
}
