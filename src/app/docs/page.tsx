// sections
import { Box, Card, CardHeader, Typography } from '@mui/material';
import { AboutView } from 'src/sections/root/view';
import { ContactView } from 'src/sections/root/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Docs',
};

export default function FaqsPage() {
  return <ContactView />;
}
