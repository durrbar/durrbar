import { CONFIG } from 'src/config-global';

import { ContactView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Contact us - ${CONFIG.site.name}` };

export default function ContactPage() {
  return <ContactView />;
}
