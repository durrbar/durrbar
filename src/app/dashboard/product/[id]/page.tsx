'use client'
// sections
import { useParams } from 'src/routes/hooks';
import { ProductDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard: Product Details',
};

export default function ProductDetailsPage() {  
  const params = useParams()
  const { id } = params;
  return <ProductDetailsView id={id as string} />;
}
