
import axios, { endpoints } from 'src/utils/axios-old';


// ----------------------------------------------------------------------

export async function getProducts() {
  const res = await axios.get(endpoints.product.root)
  return res.data;
}

// ----------------------------------------------------------------------

export async function getProduct(id: string) {
  const res = await axios.get(endpoints.product.details(id))
  return res.data;
}

// ----------------------------------------------------------------------

export async function getFeaturedProducts() {
  const URL = endpoints.product.featureds;

  const res = await axios.get(URL)

  return res.data
}
