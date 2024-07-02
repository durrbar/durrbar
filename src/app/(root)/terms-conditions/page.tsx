import { CONFIG } from 'src/config-global';

import { ContactView } from 'src/sections/root/view';

export const metadata = { title: `Terms & Conditions - ${CONFIG.site.name}` };

export default function PostListHomePage() {
  return <ContactView />;
}
