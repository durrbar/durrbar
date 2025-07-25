import { CONFIG } from 'src/config-global';
import { getProducts } from 'src/actions/product-ssr';

import EcommerceLandingView from 'src/sections/_ecommerce/view/ecommerce-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Home | E-commerce - ${CONFIG.site.name}` };

const iconPath = (name: string) => `${CONFIG.site.assetURL}/assets/icons/ecommerce/${name}`;

const CATEGORIES = [
  { label: 'Men clothes', icon: iconPath('ic-men-clothes.svg'), path: '#' },
  { label: 'Women clothes', icon: iconPath('ic-women-clothes.svg'), path: '#' },
  { label: 'Watches', icon: iconPath('ic-watches.svg'), path: '#' },
  { label: 'Home appliances', icon: iconPath('ic-home-appliances.svg'), path: '#' },
  { label: 'Sport & outdoor', icon: iconPath('ic-sport.svg'), path: '#' },
  { label: 'Books & stationery', icon: iconPath('ic-book.svg'), path: '#' },
  { label: 'Home & living', icon: iconPath('ic-home-living.svg'), path: '#' },
  { label: 'Health', icon: iconPath('ic-health.svg'), path: '#' },
  { label: 'Mobile', icon: iconPath('ic-mobile.svg'), path: '#' },
  { label: 'Laptop', icon: iconPath('ic-laptop.svg'), path: '#' },
  { label: 'Tablet', icon: iconPath('ic-tablet.svg'), path: '#' },
  { label: 'Headphones', icon: iconPath('ic-headphones.svg'), path: '#' },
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

  return <EcommerceLandingView products={products?.data} categories={CATEGORIES} brand={brand} />;
}

const dynamic = CONFIG.isStaticExport ? 'auto' : 'force-dynamic';

export { dynamic };
