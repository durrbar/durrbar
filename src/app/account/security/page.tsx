import { CONFIG } from 'src/config-global';

import AccountSecurityView from 'src/sections/_account/view/account-security-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Security | Account - ${CONFIG.site.name}` };

export default function AccountSecurityPage() {
  return <AccountSecurityView />;
}
