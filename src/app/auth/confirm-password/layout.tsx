'use client';

// auth
import { AuthGuard } from 'src/auth/guard';
// components
import CompactLayout from 'src/layouts/auth/modern-compact';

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
