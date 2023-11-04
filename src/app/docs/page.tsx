// sections
import { Box, Card, CardHeader, Typography } from '@mui/material';
import { AboutView } from 'src/sections/about/view';
import { ContactView } from 'src/sections/contact/view';

// ----------------------------------------------------------------------

export const metadata = {
  title: 'Docs',
};

export default function FaqsPage() {
  return <ContactView />;
}
