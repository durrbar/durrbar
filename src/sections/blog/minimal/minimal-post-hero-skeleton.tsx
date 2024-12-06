'use client';

import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';

// ----------------------------------------------------------------------

export function MinimalPostHeroSkeleton() {
  return (
    <Container>
      <Grid container spacing={3}>
        <Grid xs={12} md={6}>
          <Stack
            spacing={3}
            alignItems={{
              xs: 'center',
              md: 'flex-start',
            }}
            sx={{
              color: 'common.white',
              textAlign: {
                xs: 'center',
                md: 'left',
              },
            }}
          >
            <Skeleton variant="text" width={100} />

            <Skeleton variant="text" width={300} />

            <Skeleton variant="text" width={100} />

            <Stack direction="row" spacing={1}>
              <Skeleton variant="circular" width={32} height={32} />
              <Skeleton variant="circular" width={32} height={32} />
              <Skeleton variant="circular" width={32} height={32} />
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
