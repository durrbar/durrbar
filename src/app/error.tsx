'use client';

import { Button, Container } from '@mui/material';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

export default function Error({
  error,
  reset,
}: {
  error: Error & { message: string; digest?: string };
  reset: () => void;
}) {
  return (
    <Container sx={{ my: 10 }}>
      <EmptyContent
        filled
        title={JSON?.stringify(error)}
        action={
          <Button
            sx={{ mt: 3 }}
            onClick={reset}
            startIcon={<Iconify icon="eva:sync-fill" width={16} />}
          >
            Try again
          </Button>
        }
        sx={{
          py: 10,
          border: (theme) => `dashed 1px ${theme.vars.palette.error.main}`,
          color: (theme) => theme.vars.palette.primary.main,
        }}
      />
    </Container>
  );
}
