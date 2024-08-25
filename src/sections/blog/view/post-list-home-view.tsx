'use client';

import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { _tags, _mock, _categories } from 'src/_mock';

import { Advertisement } from 'src/sections/advertisement';

import { PostSidebar, PostSearchMobile } from '../common';
import { TravelNewsletter } from '../../_travel/travel-newsletter';
import { ZoomPosts, ZoomFeaturedPosts, ZoomTrendingTopics } from '../zoom';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItemsPagination;
  latestPosts: IPostItem[];
  featuredPosts: IPostItem[];
};

export function PostListHomeView({ featuredPosts, latestPosts, posts }: Props) {
  return (
    <>
      <PostSearchMobile />

      <Container
        sx={{
          mt: { xs: 4, md: 5 },
          mb: { md: 5 }
        }}
      >
        <Grid container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            <ZoomPosts posts={posts} />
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

      <ZoomFeaturedPosts posts={featuredPosts} />

      <TravelNewsletter />
    </>
  );
}
