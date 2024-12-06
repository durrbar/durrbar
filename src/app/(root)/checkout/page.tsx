import { CONFIG } from 'src/config-global';

import { CheckoutView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Checkout - ${CONFIG.site.name}` };

export default function CheckoutPage() {
  return <CheckoutView />;
}
