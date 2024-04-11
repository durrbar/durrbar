'use client';

import { usePathname, useRouter, useSearchParams } from 'src/routes/hooks';

import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';

import { _tags, _mock, _categories, _travelPosts, _marketingPosts } from 'src/_mock/zone';
import { useGetFeaturedPosts, useGetLatestPosts, useGetPosts } from 'src/api/blog';

import PostSidebar from '../blog/common/post-sidebar';
import ZoomFeaturedPosts from '../zoom/zoom-featured-posts';
import ZoomTrendingTopics from '../zoom/zoom-trending-topics';
import PostSearchMobile from '../blog/common/post-search-mobile';
import TravelNewsletter from '../../_travel/travel-newsletter';

import ZoomPosts from '../zoom/zoom-posts';

// ----------------------------------------------------------------------

export default function PostsView() {
  const searchParams = useSearchParams();

  const router = useRouter();

  const pathname = usePathname();

  const { latestPosts } = useGetLatestPosts();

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
              recentPosts={latestPosts?.slice(0, 4)}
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
