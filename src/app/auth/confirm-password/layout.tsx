'use client';

import CompactLayout from 'src/layouts/auth/modern-compact';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <CompactLayout>{children}</CompactLayout>
    </AuthGuard>
  );
}
