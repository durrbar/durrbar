// sections
import { ProductEditView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard: Product Edit',
};

export default function ProductEditPage({ params }: { params: { id: string } }) {
  return <ProductEditView id={params.id} />;
}
