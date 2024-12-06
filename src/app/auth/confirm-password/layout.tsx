'use client';

import { AuthCenteredLayout } from 'src/layouts/auth/centered';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <AuthCenteredLayout>{children}</AuthCenteredLayout>
    </AuthGuard>
  );
}
