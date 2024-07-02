import type { Metadata, ResolvingMetadata } from 'next';

import { CONFIG } from 'src/config-global';
import { getProduct } from 'src/actions/product-ssr';

import EcommerceProductView from 'src/sections/_ecommerce/view/ecommerce-product-view';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params: { id } }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { product } = await getProduct(id);

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || [];

  return {
    title: `${product.name} | Products | E-commerce - ${CONFIG.site.name}`,
    // openGraph: {
    //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  };
}

export default async function EcommerceProductPage({ params }: Props) {
  const { id } = params;

  const { product } = await getProduct(id);

  return <EcommerceProductView product={product} />;
}
