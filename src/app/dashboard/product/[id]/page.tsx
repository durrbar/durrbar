// sections
import { ProductDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard: Product Details',
};

export default function ProductDetailsPage({ params }: { params: { id: string } }) {  
  const { id } = params;
  return <ProductDetailsView id={id as string} />;
}
