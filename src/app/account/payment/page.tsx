import { CONFIG } from 'src/config-global';

import AccountPaymentView from 'src/sections/_account/view/account-payment-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Payment | Account - ${CONFIG.site.name}` };

export default function AccountPaymentPage() {
  return <AccountPaymentView />;
}
