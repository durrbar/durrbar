import { CONFIG } from 'src/config-global';

import { CompareView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Compare - ${CONFIG.site.name}` };

export default function ComparePage() {
  return <CompareView />;
}
