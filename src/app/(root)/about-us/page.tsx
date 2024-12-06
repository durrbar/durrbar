import { CONFIG } from 'src/config-global';

import { AboutView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = { title: `About us - ${CONFIG.site.name}` };

export default function AboutPage() {
  return <AboutView />;
}
