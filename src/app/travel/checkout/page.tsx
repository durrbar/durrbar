import { CONFIG } from 'src/config-global';
import { getTours } from 'src/actions/tour-ssr';

import { TravelCheckoutView } from 'src/sections/_travel/view/travel-checkout-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Checkout | Travel - ${CONFIG.site.name}` };

export default async function TravelCheckoutPage() {
  const tours = await getTours();
  return <TravelCheckoutView tour={tours[0]} />;
}
