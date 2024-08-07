import type { IProductItem } from 'src/types/product';

import { _products } from 'src/_mock';

// ----------------------------------------------------------------------

export async function getProducts() {
  return { products: _products };
}

// ----------------------------------------------------------------------

export async function getProduct(id: string) {
  return { product: _products.find((product) => product.id === id) as IProductItem };
}
