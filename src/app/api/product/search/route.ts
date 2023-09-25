import { NextResponse } from 'next/server';
import type { IProductItem } from 'src/types/product';
import { API, Storage } from 'aws-amplify';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';
import { getProduct } from 'src/graphql/queries';
 
export async function GET(req: Request) {

  const {searchParams} = new URL(req.url);
  
  const productId = searchParams.get("productId");
  
  const res: any = await API.graphql({
    query: getProduct,
    authMode: GRAPHQL_AUTH_MODE.API_KEY,
    variables: {
      id: productId
    }
  });

  const s3Images = await Promise.all(res.data.getProduct.images.map(async (img: string) => {
    const image = await Storage.get(img, {
      expires: 3600
    });

    return image;
  }));

  const s3CoverUrl = await Storage.get(res.data?.getProduct?.coverUrl, {
    expires: 3600
  });

  const product: IProductItem = {
    ...res.data.getProduct,
    s3Images,
    s3CoverUrl
  }
 
  return NextResponse.json({ product })
}