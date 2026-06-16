'use client';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { PostSearchMobile } from 'src/sections/blog/common';
import {
  ZoomPostSkeleton,
  ZoomTrendingTopics,
  ZoomFeaturedPostsSkeleton,
} from 'src/sections/blog/zoom';

// ----------------------------------------------------------------------

export default function PostsLoading() {
  return (
    <>
      <PostSearchMobile />

      <Container
        sx={{
          mt: { xs: 4, md: 10 },
        }}
      >
        <Grid container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            <Box
              sx={{
                columnGap: 4,
                display: 'grid',
                rowGap: { xs: 4, md: 5 },
                gridTemplateColumns: {
                  xs: 'repeat(1, 1fr)',
                  sm: 'repeat(2, 1fr)',
                },
                mb: 10,
              }}
            >
              {[...Array(6)].map((_, index) => (
                <ZoomPostSkeleton key={index} />
              ))}
            </Box>
          </Grid>

        </Grid>
      </Container>

      <ZoomTrendingTopics />

      <ZoomFeaturedPostsSkeleton />
    </>
  );
}
