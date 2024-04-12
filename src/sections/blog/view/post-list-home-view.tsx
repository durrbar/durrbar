'use client';

import { useCallback } from 'react';

import { usePathname, useRouter, useSearchParams } from 'src/routes/hooks';
import { formUrlQuery, removeKeysFromQuery } from 'src/utils/query-string';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { _tags, _categories } from 'src/_mock/zone';
import { useGetFeaturedPosts, useGetLatestPosts, useGetPosts } from 'src/api/blog';

import { PostSearchMobile } from '../common';
import PostSidebar from '../common/post-sidebar';
import { ZoomFeaturedPosts, ZoomTrendingTopics, ZoomPosts } from '../zoom';
import TravelNewsletter from '../../_travel/travel-newsletter';

import { endpoints } from 'src/utils/axios';

// ----------------------------------------------------------------------

export default function PostsView() {
  const searchParams = useSearchParams();

  const router = useRouter();

  const pathname = usePathname();

  const { latestPosts } = useGetLatestPosts();

  // Construct the URL with query parameters
  const queryString = new URLSearchParams(searchParams).toString();

  const URL = endpoints.post.list.concat('?', queryString);

  const { posts, postsLoading } = useGetPosts(URL);

  const { featuredPosts, featuredPostsLoading } = useGetFeaturedPosts();

  const handleChangePage = useCallback(
    (event: React.ChangeEvent<unknown>, newPage: number) => {
      if (newPage === 1) {
        const newUrl = removeKeysFromQuery({
          params: searchParams.toString(),
          keysToRemove: ['page'],
        });

        router.push(newUrl, { scroll: false });
      } else {
        const newUrl = formUrlQuery({
          params: searchParams.toString(),
          key: 'page',
          value: newPage as unknown as string,
        });

        router.push(newUrl, { scroll: false });
      }
    },
    [router, searchParams]
  );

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
