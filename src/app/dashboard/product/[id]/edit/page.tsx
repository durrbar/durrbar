// sections
import { useParams } from 'src/routes/hooks';
import { ProductEditView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Dashboard: Product Edit',
};

export default function ProductEditPage() {
  const params = useParams()
  const { id } = params;
  return <ProductEditView id={id as string} />;
}
