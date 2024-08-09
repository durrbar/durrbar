'use client';

import { Stack, Button, Container } from '@mui/material';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container sx={{ my: 10 }}>
      <EmptyContent
        filled
        title={JSON.stringify(error)}
        action={
          <Stack sx={{ mt: 3 }} justifyContent="space-between" direction="row" gap={2}>
            <Button
              component={RouterLink}
              href={paths.post.root}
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
        sx={{
          py: 10,
          border: (theme) => `dashed 1px ${theme.vars.palette.error.main}`,
          color: (theme) => theme.vars.palette.primary.main,
        }}
      />
    </Container>
  );
}
