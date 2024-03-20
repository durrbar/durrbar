'use client';

import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useParams, usePathname, useRouter, useSearchParams } from 'src/routes/hooks';
import Markdown from 'src/components/markdown';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import { _tags, _categories } from 'src/_mock/zone';
import { useGetLatestPosts, useGetPost } from 'src/api/blog';

import PostTags from '../blog/common/post-tags';
import PostAuthor from '../blog/common/post-author';
import PostSidebar from '../blog/common/post-sidebar';
import TravelNewsletter from '../../_travel/travel-newsletter';
import MinimalPostHero from '../blog/minimal/minimal-post-hero';
import PostSocialsShare from '../blog/common/post-socials-share';
import CommentList from 'src/sections/comment/comment-list';
import ZoomLatestPosts from '../zoom/zoom-latest-posts';
import { PostDetailsSkeleton } from '../blog/common/post-skeleton';
import { notFound } from 'next/navigation';

// ----------------------------------------------------------------------

export default function PostView() {
  const params = useParams();

  const { id } = params;

  const searchParams = useSearchParams();

  const router = useRouter();

  const pathname = usePathname();

  const { post, postLoading, postError } = useGetPost(`${id}`, searchParams.toString());

  const { latestPosts } = useGetLatestPosts();

  const handleChangePage = (event: React.ChangeEvent<unknown>, newPage: number) => {
    router.push(`${pathname}?page=${newPage}`);
  };

  if (postError) {
    if (postError?.status === 404) notFound();
    console.log(postError);
  }

  return (
    <>
      <MinimalPostHero post={post} loading={postLoading} />

      <Container>
        <CustomBreadcrumbs
          sx={{ my: 3 }}
          links={[
            { name: 'Home', href: '/' },
            { name: 'Blog', href: paths.post.root },
            { name: post?.title },
          ]}
        />
      </Container>

      <Divider sx={{ mb: { xs: 6, md: 10 } }} />

      <Container>
        <Grid container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            <Typography variant="h5" sx={{ mb: 5 }}>
              {post?.description}
            </Typography>

            {postLoading ? <PostDetailsSkeleton /> : <Markdown children={post?.content} />}

            <PostTags tags={post?.tags} />

            <PostSocialsShare />

            <Divider sx={{ mt: 8 }} />

            <PostAuthor author={post?.author} loading={postLoading} />

            {!postLoading && post?.comments?.data?.length > 0 && (
              <>
                <Divider sx={{ mb: 2 }} />
                <Stack sx={{ mx: 'auto' }}>
                  <CommentList comments={post?.comments} onChangePage={handleChangePage} />
                </Stack>
              </>
            )}
          </Grid>

          <Grid xs={12} md={4}>
            <PostSidebar
              popularTags={_tags}
              author={post?.author}
              categories={_categories}
              recentPosts={latestPosts?.slice(0, 4)}
              advertisement={{
                title: 'Advertisement',
                description: 'Duis leo. Donec orci lectus, aliquam ut, faucibus non',
                imageUrl: '/assets/images/travel/travel_3.jpg',
                path: '',
              }}
            />
          </Grid>
        </Grid>
      </Container>

      <ZoomLatestPosts posts={latestPosts?.slice(0, 4)} />

      <TravelNewsletter />
    </>
  );
}
