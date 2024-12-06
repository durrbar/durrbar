'use client';

// components
import { DashboardLayout } from 'src/layouts/dashboard';

// auth
import { AuthGuard, RoleBasedGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  const role = 'admin';
  return (
    <AuthGuard>
      <RoleBasedGuard currentRole={role} acceptRoles={[role]}>
        <DashboardLayout>{children}</DashboardLayout>
      </RoleBasedGuard>
    </AuthGuard>
  );
}
