import { CONFIG } from 'src/config-global';

import UserEditView from 'src/sections/user/view/user-edit-view';

// ----------------------------------------------------------------------

export const metadata = { title: `User edit | Dashboard - ${CONFIG.site.name}` };

export default function UserEditPage() {
  return <UserEditView />;
}
