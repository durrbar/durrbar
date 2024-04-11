'use client';

// components
import DocsLayout from 'src/layouts/docs/layout';

// ----------------------------------------------------------------------

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return <DocsLayout>{children}</DocsLayout>;
}
