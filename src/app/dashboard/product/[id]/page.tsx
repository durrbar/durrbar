// sections
import { ProductDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard: Product Details',
};

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  return <ProductDetailsView id={params.id} />;
}
