'use client';

import type { IPostItemsPagination } from 'src/types/blog';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { useSearchParams } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios-old';

import { _tags, _mock, _categories } from 'src/_mock';
import { useGetPosts, useGetLatestPosts, useGetFeaturedPosts } from 'src/actions/blog';

import { Advertisement } from 'src/sections/advertisement';

import { PostSidebar, PostSearchMobile } from '../common';
import { TravelNewsletter } from '../../_travel/travel-newsletter';
import { ZoomPosts, ZoomPostSkeleton, ZoomFeaturedPosts, ZoomTrendingTopics, ZoomFeaturedPostsSkeleton } from '../zoom';

// ----------------------------------------------------------------------

export function PostListHomeView() {
  const searchParams = useSearchParams();

  const queryString = new URLSearchParams(searchParams).toString();

  const URL = `${endpoints.post.root}?${queryString}`;

  const { posts, postsLoading } = useGetPosts(URL);

  const { latestPosts } = useGetLatestPosts();

  const { featuredPosts, featuredPostsLoading } = useGetFeaturedPosts();

  return (
    <>
      <PostSearchMobile />

      <Container
        sx={{
          mt: { xs: 4, md: 5 },
          mb: { md: 5 },
        }}
      >
        <Grid container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            {postsLoading ? (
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
            ) : (
              <ZoomPosts posts={posts as IPostItemsPagination} />
            )}
          </Grid>

          <Grid xs={12} md={4}>
            <PostSidebar
              tags={_tags}
              categories={_categories}
              recentPosts={latestPosts?.slice(0, 4)}
              slots={{
                bottomNode: (
                  <Advertisement
                    title="Advertisement"
                    description="Duis leo. Donec orci lectus, aliquam ut, faucibus non"
                    imageUrl={_mock.image.travel(9)}
                    action={
                      <Button variant="contained" color="primary">
                        Go now
                      </Button>
                    }
                  />
                ),
              }}
            />
          </Grid>
        </Grid>
      </Container>

      <ZoomTrendingTopics />

      {featuredPostsLoading ? (
        <ZoomFeaturedPostsSkeleton />
      ) : (
        <ZoomFeaturedPosts posts={featuredPosts} />
      )}

      <TravelNewsletter />
    </>
  );
}
