import { CONFIG } from 'src/config-global';

import { View403 } from 'src/sections/error';

// ----------------------------------------------------------------------

export const metadata = { title: `403 Forbidden - ${CONFIG.site.name}` };

export default function Page403() {
  return <View403 />;
}
