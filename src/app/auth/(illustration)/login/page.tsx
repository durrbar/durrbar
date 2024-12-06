import { CONFIG } from 'src/config-global';

import { LoginView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `Login - ${CONFIG.site.name}` };

export default function LoginPage() {
  return <LoginView />;
}
