// 'use client'
// utils
import axios, { endpoints } from 'src/utils/axios';
// sections
import { ProductShopDetailsView } from 'src/sections/product/view';
//
import { useParams } from 'src/routes/hooks';
import type { Metadata, ResolvingMetadata } from 'next';
import { API } from 'aws-amplify';
import { getProduct } from 'src/graphql/queries';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';

// ----------------------------------------------------------------------



export default function ProductShopDetailsPage({ params }: { params: { id: string } }) {
  // const params = useParams()
  const { id } = params;

  return <ProductShopDetailsView id={id as string} />;
}

type Props = {
  params: { id: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
// read route params
const id = params.id
 
// fetch data
// const product = await API.graphql({
//   query: getProduct,
//   authMode: GRAPHQL_AUTH_MODE.AMAZON_COGNITO_USER_POOLS,
//   variables: {
//     id: id
//   }
// });

// optionally access and extend (rather than replace) parent metadata
// const previousImages = (await parent).openGraph?.images || []

return {
  title: id,
  // openGraph: {
  //   images: ['/some-specific-page-image.jpg', ...previousImages],
  // },
}
}