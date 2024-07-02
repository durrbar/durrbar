import { CONFIG } from 'src/config-global';

import { ConfirmPasswordView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `Confirm Password - ${CONFIG.site.name}` };

export default function VerifyPage() {
  return <ConfirmPasswordView />;
}
