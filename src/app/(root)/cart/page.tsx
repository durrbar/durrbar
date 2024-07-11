import { CONFIG } from 'src/config-global';

import { CartView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Cart - ${CONFIG.site.name}` };

export default function CartPage() {
  return <CartView />;
}
