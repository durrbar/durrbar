import { _invoices } from 'src/_mock';
import { CONFIG } from 'src/config-global';

import { InvoiceEditView } from 'src/sections/invoice/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Invoice edit | Dashboard - ${CONFIG.site.name}` };

type Props = {
  params: { id: string };
};

export default function InvoiceEditPage({ params }: Props) {
  const { id } = params;

  const currentInvoice = _invoices.find((invoice) => invoice.id === id);
  return <InvoiceEditView invoice={currentInvoice} />;
}
