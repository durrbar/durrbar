'use client';

import { notFound } from 'next/navigation';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useParams, useSearchParams } from 'src/routes/hooks';

import { endpoints } from 'src/utils/axios-old';

import { useGetComments } from 'src/actions/comment';
import { _tags, _mock, _categories } from 'src/_mock';
import { useGetPost, useGetLatestPosts } from 'src/actions/blog';

import { Markdown } from 'src/components/markdown';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { Advertisement } from 'src/sections/advertisement';
import { CommentForm, CommentList } from 'src/sections/comment';

import { TravelNewsletter } from '../../_travel/travel-newsletter';
import { ZoomLatestPosts, ZoomLatestPostsSkeleton } from '../zoom';
import { MinimalPostHero, MinimalPostHeroSkeleton } from '../minimal';
import {
  PostTags,
  PostAuthor,
  PostSidebar,
  PostSocialsShare,
  PostAuthorSkeleton,
  PostDetailsSkeleton,
} from '../common';

// ----------------------------------------------------------------------

export function PostDetailsHomeView() {
  const searchParams = useSearchParams();

  const { slug }: { slug: string } = useParams();

  const queryString = new URLSearchParams(searchParams).toString();

  const URL = endpoints.post.details(slug);

  const { post, postLoading } = useGetPost(URL);

  const postId = post?.id;

  const { comments, commentsLoading } = useGetComments('post', postId, queryString);

  const { latestPosts } = useGetLatestPosts();

  if (postLoading) {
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

  if (!postLoading && !post) {
    notFound();
  }

  return (
    <>
      <MinimalPostHero
        title={post?.title || ''}
        coverUrl={post?.coverUrl || ''}
        duration={post?.duration || ''}
        createdAt={post?.createdAt || ''}
      />

      <Container>
        <CustomBreadcrumbs
          sx={{ my: 3 }}
          links={[
            { name: 'Home', href: '/' },
            { name: 'Blog', href: paths.posts.root },
            { name: post?.title },
          ]}
        />
      </Container>

      <Divider sx={{ mb: { xs: 6, md: 10 } }} />

      <Container>
        <Grid disableEqualOverflow container spacing={{ md: 8 }}>
          <Grid xs={12} md={8}>
            {/* <Stack spacing={1}> */}
            <Typography variant="h5" sx={{ mb: 5 }}>
              {post?.description}
            </Typography>

            <Markdown children={post?.content} />

            {!!post?.tags?.length && <PostTags tags={post.tags} />}

            <PostSocialsShare />

            <Divider sx={{ mt: 10 }} />

            <PostAuthor author={post?.author} />

            <Stack sx={{ mx: 'auto' }} width={1}>
              <Divider />
              <Stack direction="row" sx={{ mb: 3, mt: 5 }}>
                <Typography variant="h4">Comments</Typography>

                <Typography variant="subtitle2" sx={{ color: 'text.disabled' }}>
                  ({comments?.meta?.total})
                </Typography>
              </Stack>
              <Stack spacing={5}>
                <CommentForm type="post" id={post?.id} />

                <Divider sx={{ opacity: post?.totalComments > 0 ? 1 : 0 }} />

                {post?.totalComments > 0 && (
                  <>
                    {!commentsLoading && comments && (
                      <CommentList comments={comments} type="post" id={post?.id} />
                    )}
                  </>
                )}
              </Stack>
            </Stack>
            {/* </Stack> */}
          </Grid>

          <Grid xs={12} md={4}>
            <PostSidebar
              tags={_tags}
              author={post?.author}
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

      {!!latestPosts && <ZoomLatestPosts posts={latestPosts?.slice(0, 4)} />}

      <TravelNewsletter />
    </>
  );
}
