// "use client"

// utils
import axios, { endpoints } from 'src/utils/axios';
// sections
import { ProductShopDetailsView } from 'src/sections/product/view';
//
import { useParams } from 'src/routes/hooks'

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Product: Details',
};

export default function ProductShopDetailsPage() {
  const params = useParams()
  const { id } = params;

  return <ProductShopDetailsView id={id as string} />;
}

// export async function generateStaticParams() {
//   const res = await axios.get(endpoints.product.list);

//   return res.data.products.map((product: { id: string }) => ({
//     id: product.id,
//   }));
// }
