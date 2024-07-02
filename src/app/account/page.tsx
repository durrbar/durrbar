import { redirect, RedirectType } from 'next/navigation';

import { paths } from 'src/routes/paths-old';

// ----------------------------------------------------------------------

export default function AccountPage() {
  redirect(paths.account.personal, RedirectType.replace);
}
