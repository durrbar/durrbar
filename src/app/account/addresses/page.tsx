import { CONFIG } from 'src/config-global';

import AccountAddressView from 'src/sections/_account/view/account-address-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Address | Account - ${CONFIG.site.name}` };

export default function AccountAddressPage() {
  return <AccountAddressView />;
}
