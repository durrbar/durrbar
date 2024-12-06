import { CONFIG } from 'src/config-global';

import { WishlistView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Wishlist - ${CONFIG.site.name}` };

export default function EcommerceWishlistPage() {
  return <WishlistView />;
}
