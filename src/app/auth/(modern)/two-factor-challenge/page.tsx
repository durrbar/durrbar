import { CONFIG } from 'src/config-global';

import { LoginMFAVerifyView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `Two Factor Challenge - ${CONFIG.site.name}` };

export default function VerifyPage() {
  return <LoginMFAVerifyView />;
}
