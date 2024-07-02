import { CONFIG } from 'src/config-global';

import MarketingLandingView from 'src/sections/_marketing/view/marketing-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Marketing - ${CONFIG.site.name}` };

export default function MarketingLandingPage() {
  return <MarketingLandingView />;
}
