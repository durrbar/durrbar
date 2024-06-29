'use client';

import { MainLayout } from 'src/layouts/main';
import { EcommerceLayout } from 'src/layouts/ecommerce';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <MainLayout>
        <EcommerceLayout>{children}</EcommerceLayout>
      </MainLayout>
    </AuthGuard>
  );
}
