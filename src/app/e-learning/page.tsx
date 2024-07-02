import { CONFIG } from 'src/config-global';

import ElearningLandingView from 'src/sections/_elearning/view/elearning-landing-view';

// ----------------------------------------------------------------------

export const metadata = { title: `E-learning - ${CONFIG.site.name}` };

export default function ElearningLandingPage() {
  return <ElearningLandingView />;
}
