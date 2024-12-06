import { CONFIG } from 'src/config-global';

import { RegisterView } from 'src/sections/auth';

// ----------------------------------------------------------------------

export const metadata = { title: `Register - ${CONFIG.site.name}` };

export default function RegisterPage() {
  return <RegisterView />;
}
