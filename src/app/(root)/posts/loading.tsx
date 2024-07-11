'use client';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { PostSearchMobile } from 'src/sections/blog/common';
import {
  ZoomPostSkeleton,
  ZoomTrendingTopics,
  ZoomFeaturedPostSkeleton,
} from 'src/sections/blog/zoom';

// ----------------------------------------------------------------------

export default function PostsLoading() {
  return (
    <>
      <PostSearchMobile />

      <Container
        sx={{
          pt: { xs: 0, md: 5 },
          pb: 10,
        }}
      >
        <Box
          sx={{
            gap: 3,
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              md: 'repeat(2, 1fr)',
            },
          }}
        >
          <ZoomFeaturedPostSkeleton largePost />

          <Box
            sx={{
              gap: 3,
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              },
            }}
          >
            {[...Array(4)].map((_, index) => (
              <ZoomFeaturedPostSkeleton key={index} />
            ))}
          </Box>
        </Box>
      </Container>

      <ZoomTrendingTopics />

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

          {/* <Grid xs={12} md={4}>
            <PostSidebar
              popularTags={_tags}
              categories={_categories}
              recentPosts={latestPosts?.slice(0, 4)}
              advertisement={{
                title: 'Advertisement',
                description: 'Duis leo. Donec orci lectus, aliquam ut, faucibus non',
                imageUrl: '/assets/images/travel/travel_10.jpg',
                path: '',
              }}
            />
          </Grid> */}
        </Grid>
      </Container>
    </>
  );
}
