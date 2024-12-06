import { CONFIG } from 'src/config-global';

import { VerifyEmailView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `Verify Email - ${CONFIG.site.name}` };

export default function VerifyPage() {
  return <VerifyEmailView />;
}
