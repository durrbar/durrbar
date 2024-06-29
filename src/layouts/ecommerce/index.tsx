'use client';

import { Header } from './header';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export function EcommerceLayout({ children }: Props) {
  return (
    <>
      <Header />

      {children}
    </>
  );
}
