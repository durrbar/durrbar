'use client';

// components
import AuthIllustrationLayout from 'src/layouts/auth/illustration';

// auth
import { GuestGuard } from 'src/auth/guard';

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
