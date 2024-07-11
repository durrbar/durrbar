import { _invoices } from 'src/_mock';
import { CONFIG } from 'src/config-global';

import { InvoiceDetailsView } from 'src/sections/invoice/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Invoice details | Dashboard - ${CONFIG.site.name}` };

type Props = {
  params: { id: string };
};

export default function InvoiceDetailsPage({ params }: Props) {
  const { id } = params;

  const currentInvoice = _invoices.find((invoice) => invoice.id === id);
  return <InvoiceDetailsView invoice={currentInvoice} />;
}
