import { NextResponse } from 'next/server';
import type { IProductItem } from 'src/types/product';
import { API, Storage } from 'aws-amplify';
import { GRAPHQL_AUTH_MODE } from '@aws-amplify/auth';
import { listProducts } from 'src/graphql/queries';
 
export async function GET() {
    const res: any = await API.graphql({
        query: listProducts,
        authMode: GRAPHQL_AUTH_MODE.API_KEY
      });
    
      const resData = await Promise.all(res.data.listProducts.items.map(async (product: IProductItem) => {
        const s3CoverUrl = await Storage.get(product.coverUrl, {
          expires: 3600
        });
        product.s3CoverUrl = s3CoverUrl;
        return product;
      }));
    
    res.data.listProducts.items = resData;

    const products = res.data.listProducts;
 
  return NextResponse.json({ products })
}