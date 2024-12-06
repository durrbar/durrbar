import { CONFIG } from 'src/config-global';

import AccountPersonalView from 'src/sections/_account/view/account-personal-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Personal | Account - ${CONFIG.site.name}` };

export default function AccountPersonalPage() {
  return <AccountPersonalView />;
}
