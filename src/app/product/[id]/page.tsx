// sections
import { ProductShopDetailsView } from 'src/sections/product/view';
//
import type { Metadata, ResolvingMetadata } from 'next';


import { API } from 'aws-amplify';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';

// ----------------------------------------------------------------------
export default function ProductShopDetailsPage({ params }: { params: { id: string } }) {
  const { id } = params;

  return <ProductShopDetailsView id={id as string} />;
}

const getName = /* GraphQL */ `
  query GetProduct($id: ID!) {
    getProduct(id: $id) {
      id
      name
    }
  }
`;

type Props = {
  params: { id: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  // read route params
  const id = params.id
  
  // fetch data
  const res: any = await API.graphql({
    query: getName,
    authMode: GRAPHQL_AUTH_MODE.API_KEY,
    variables: {
      id
    }
  });

  // optionally access and extend (rather than replace) parent metadata
  // const previousImages = (await parent).openGraph?.images || []

  return {
    title: `${res.data.getProduct.name} - Product Details`,
    // openGraph: {
      //   images: ['/some-specific-page-image.jpg', ...previousImages],
    // },
  }
}