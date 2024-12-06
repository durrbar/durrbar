import { CONFIG } from 'src/config-global';

import AccountVouchersView from 'src/sections/_account/view/account-vouchers-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Vouchers | Account - ${CONFIG.site.name}` };

export default function AccountVouchersPage() {
  return <AccountVouchersView />;
}
