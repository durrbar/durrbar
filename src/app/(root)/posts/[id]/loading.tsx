'use client';

import { Grid, Stack, Divider, Skeleton, Container, Typography } from '@mui/material';

import { ZoomLatestPostsSkeleton } from 'src/sections/blog/zoom';
import { MinimalPostHeroSkeleton } from 'src/sections/blog/minimal';
import { PostAuthorSkeleton, PostDetailsSkeleton } from 'src/sections/blog/common';

export default function Loading() {
  return (
    <>
      <MinimalPostHeroSkeleton />

      <Container>
        <Skeleton variant="text" width={100} sx={{ my: 3 }} />
      </Container>

      <Divider sx={{ mb: { xs: 6, md: 10 } }} />

      <Container>
        <Grid container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            <Stack spacing={5}>
              <Typography variant="h5">
                <Skeleton variant="text" width={100} />
              </Typography>

              <PostDetailsSkeleton />

              <Divider />

              <PostAuthorSkeleton />
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <ZoomLatestPostsSkeleton />
    </>
  );
}
