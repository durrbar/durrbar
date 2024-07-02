import { CONFIG } from 'src/config-global';

import AccountWishlistView from 'src/sections/_account/view/account-wishlist-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Wishlist | Account - ${CONFIG.site.name}` };

export default function AccountWishlistPage() {
  return <AccountWishlistView />;
}
