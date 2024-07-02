import { CONFIG } from 'src/config-global';

import { TravelLandingView } from 'src/sections/_travel/view/travel-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Design Masterclass Course | Travel - ${CONFIG.site.name}` };

export default function TravelLandingPage() {
  return <TravelLandingView />;
}
