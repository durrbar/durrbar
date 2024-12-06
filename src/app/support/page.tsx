import { CONFIG } from 'src/config-global';

import SupportView from 'src/sections/support/view/support-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Support - ${CONFIG.site.name}` };

export default function SupportPage() {
  return <SupportView />;
}
