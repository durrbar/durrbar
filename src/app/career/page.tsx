import { CONFIG } from 'src/config-global';

import { CareerLandingView } from 'src/sections/_career/view/career-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Career - ${CONFIG.site.name}` };

export default function CareerLandingPage() {
  return <CareerLandingView />;
}
