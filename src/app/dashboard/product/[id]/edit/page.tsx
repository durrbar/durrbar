import { CONFIG } from 'src/config-global';

import { ProductEditView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Product edit | Dashboard - ${CONFIG.site.name}` };

export default function ProductEditPage({ params }: { params: { id: string } }) {
  const { id } = params;
  return <ProductEditView id={id as string} />;
}
