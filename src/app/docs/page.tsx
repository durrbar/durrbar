import { CONFIG } from 'src/config-global';

import { ContactView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Docs - ${CONFIG.site.name}` };

export default function FaqsPage() {
  return <ContactView />;
}
