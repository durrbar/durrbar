import { CONFIG } from 'src/config-global';

import { TravelCheckoutView } from 'src/sections/_travel/view/travel-checkout-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Checkout | Travel - ${CONFIG.site.name}` };

export default function TravelCheckoutPage() {
  return <TravelCheckoutView />;
}
