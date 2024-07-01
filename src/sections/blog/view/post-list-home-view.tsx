'use client';

import type { IPostItem, IPostItemsPagination } from 'src/types/blog';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { _tags, _categories } from 'src/_mock/zone';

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

      <ZoomFeaturedPosts posts={featuredPosts} />

      <ZoomTrendingTopics />

      <Container
        sx={{
          mt: { xs: 4, md: 10 },
        }}
      >
        <Grid container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            <ZoomPosts posts={posts} />
          </Grid>

          <Grid xs={12} md={4}>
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
          </Grid>
        </Grid>
      </Container>

      <TravelNewsletter />
    </>
  );
}
