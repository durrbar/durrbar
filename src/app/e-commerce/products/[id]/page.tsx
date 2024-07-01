import { getProduct } from 'src/actions/product-ssr';

import EcommerceProductView from 'src/sections/_ecommerce/view/ecommerce-product-view';

// ----------------------------------------------------------------------

type Props = {
  params: { id: string };
};

export const metadata = {
  title: 'E-commerce: Product: Details',
};

export default async function EcommerceProductPage({ params }: Props) {
  const { id } = params;

  const { product } = await getProduct(id);

  return <EcommerceProductView product={product} />;
}
