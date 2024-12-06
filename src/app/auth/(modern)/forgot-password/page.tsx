import { CONFIG } from 'src/config-global';

import { ForgotPasswordView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `Forgot Password - ${CONFIG.site.name}` };

export default function ForgotPasswordPage() {
  return <ForgotPasswordView />;
}
