'use client';

import { useRouter } from 'next/navigation';

import { paths } from 'src/routes/paths-old';

// ----------------------------------------------------------------------

export default function AccountPage() {
  const router = useRouter();

  router.push(paths.account.personal);
}
