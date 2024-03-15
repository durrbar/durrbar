'use client';
import { useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'src/routes/hooks';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { _tags, _mock, _categories, _travelPosts, _marketingPosts } from 'src/_mock/zone';
import { useGetFeaturedPosts, useGetPosts } from 'src/api/blog';

import TravelNewsletter from '../../_travel/travel-newsletter';
import PostSidebar from '../../blog/common/post-sidebar';
import PostSearchMobile from '../../blog/common/post-search-mobile';
import ZoomFeaturedPosts from '../../blog/zoom/zoom-featured-posts';
import ZoomTrendingTopics from '../../blog/zoom/zoom-trending-topics';

import ZoomPosts from '../../blog/zoom/zoom-posts';

// ----------------------------------------------------------------------

export default function PostsView() {
  const searchParams = useSearchParams();

  const router = useRouter();

  const pathname = usePathname();

  const { posts, postsLoading } = useGetPosts(searchParams.toString());

  const { featuredPosts, featuredPostsLoading } = useGetFeaturedPosts();

  const handleChangePage = (event: React.ChangeEvent<unknown>, newPage: number) => {
    router.push(`${pathname}?page=${newPage}`);
  };

  return (
    <>
      <PostSearchMobile />

      <ZoomFeaturedPosts posts={featuredPosts} loading={featuredPostsLoading} />

      <ZoomTrendingTopics />

      <Container
        sx={{
          mt: { xs: 4, md: 10 },
        }}
      >
        <Grid container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            <ZoomPosts posts={posts} loading={postsLoading} onChangePage={handleChangePage} />
          </Grid>

          <Grid xs={12} md={4}>
            <PostSidebar
              popularTags={_tags}
              categories={_categories}
              recentPosts={{ list: _travelPosts.slice(-4) }}
              advertisement={{
                title: 'Advertisement',
                description: 'Duis leo. Donec orci lectus, aliquam ut, faucibus non',
                imageUrl: _mock.image.travel(9),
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
