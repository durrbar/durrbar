'use client';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

// ----------------------------------------------------------------------

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container sx={{ mt: 5, mb: 10 }}>
      <EmptyContent
        filled
        title="Product not found!"
        action={
          <Stack sx={{ mt: 3 }} justifyContent="space-between" direction="row" gap={2}>
            <Button
              component={RouterLink}
              href={paths.eCommerce.product.root}
              startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
            >
              Back to List
            </Button>

            <Button
              color="warning"
              onClick={reset}
              startIcon={<Iconify icon="eva:sync-fill" width={16} />}
            >
              Try again
            </Button>
          </Stack>
        }
        sx={{ py: 10 }}
      />
    </Container>
  );
}
