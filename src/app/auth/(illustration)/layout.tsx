'use client';

// auth
import { GuestGuard } from 'src/auth/guard';
// components
import AuthIllustrationLayout from 'src/layouts/auth/illustration';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <GuestGuard>
      <AuthIllustrationLayout>{children}</AuthIllustrationLayout>
    </GuestGuard>
  );
}
