import { CONFIG } from 'src/config-global';
import { getProducts } from 'src/actions/product-ssr';

import EcommerceLandingView from 'src/sections/_ecommerce/view/ecommerce-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `E-commerce - ${CONFIG.site.name}` };

const CATEGORIES = [
  {
    label: 'Men Clothes',
    icon: '/assets/icons/ecommerce/ic_men_clothes.svg',
    path: '#',
  },
  {
    label: 'Women Clothes',
    icon: '/assets/icons/ecommerce/ic_women_clothes.svg',
    path: '#',
  },
  {
    label: 'Watches',
    icon: '/assets/icons/ecommerce/ic_watches.svg',
    path: '#',
  },
  {
    label: 'Home Appliances',
    icon: '/assets/icons/ecommerce/ic_home_appliances.svg',
    path: '#',
  },
  {
    label: 'Sport & Outdoor',
    icon: '/assets/icons/ecommerce/ic_sport.svg',
    path: '#',
  },
  {
    label: 'Books & Stationery',
    icon: '/assets/icons/ecommerce/ic_book.svg',
    path: '#',
  },
  {
    label: 'Home & Living',
    icon: '/assets/icons/ecommerce/ic_home_living.svg',
    path: '#',
  },
  { label: 'Health', icon: '/assets/icons/ecommerce/ic_health.svg', path: '#' },
  { label: 'Mobile', icon: '/assets/icons/ecommerce/ic_mobile.svg', path: '#' },
  { label: 'Laptop', icon: '/assets/icons/ecommerce/ic_laptop.svg', path: '#' },
  { label: 'Tablet', icon: '/assets/icons/ecommerce/ic_tablet.svg', path: '#' },
  {
    label: 'Headphones',
    icon: '/assets/icons/ecommerce/ic_headphones.svg',
    path: '#',
  },
];

const brand = {
  logo: 'simple-icons:adidas',
  name: 'Adidas',
  description:
    ' While most people enjoy casino gambling, sports betting, lottery and bingo playing.',
  path: '#',
};

export default async function EcommerceLandingPage() {
  const { products } = await getProducts();

  return <EcommerceLandingView products={products} categories={CATEGORIES} brand={brand} />;
}
