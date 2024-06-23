'use client';

import { useRouter } from 'next/navigation';

// router
import { paths } from 'src/routes/paths';

// ----------------------------------------------------------------------

export default function AccountPage() {
  const router = useRouter();

  router.push(paths.account.personal);
}
