'use client';

import { MainLayout } from 'src/layouts/main';
import { AccountTemplate } from 'src/layouts/template/account';
import { EcommerceTemplate } from 'src/layouts/template/ecommerce';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <AuthGuard>
      <MainLayout>
        <EcommerceTemplate>
          <AccountTemplate>{children}</AccountTemplate>
        </EcommerceTemplate>
      </MainLayout>
    </AuthGuard>
  );
}
