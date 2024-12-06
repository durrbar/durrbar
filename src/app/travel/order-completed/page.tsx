import { CONFIG } from 'src/config-global';

import { TravelOrderCompletedView } from 'src/sections/_travel/view/travel-order-completed-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Order Completed | Travel - ${CONFIG.site.name}` };

export default function TravelOrderCompletedPage() {
  return <TravelOrderCompletedView />;
}
