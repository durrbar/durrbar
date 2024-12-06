import { CONFIG } from 'src/config-global';

import { NewPasswordView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `New Password - ${CONFIG.site.name}` };

export default function NewPasswordPage() {
  return <NewPasswordView />;
}
