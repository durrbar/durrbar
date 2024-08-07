'use client';

import type { IPostItem } from 'src/types/blog';
import type { ICommentPagination } from 'src/types/comment';

import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths-old';

import { _tags, _categories } from 'src/_mock';

import { Markdown } from 'src/components/markdown';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { CommentForm, CommentList } from 'src/sections/comment';

import { ZoomLatestPosts } from '../zoom';
import { MinimalPostHero } from '../minimal';
import { TravelNewsletter } from '../../_travel/travel-newsletter';
import { PostTags, PostAuthor, PostSidebar, PostSocialsShare } from '../common';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
  latestPosts: IPostItem[];
  comments: ICommentPagination;
};

export function PostDetailsHomeView({ post, comments, latestPosts }: Props) {
  return (
    <>
      <MinimalPostHero post={post} />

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
            <Stack spacing={5}>
              <Typography variant="h5">{post?.description}</Typography>

              <Markdown children={post?.content} />

              {/* <Stack
                spacing={3}
                sx={{
                  py: 3,
                  borderTop: (theme) => `dashed 1px ${theme.vars.palette.divider}`,
                  borderBottom: (theme) => `dashed 1px ${theme.vars.palette.divider}`,
                }}
              > */}
              <PostTags tags={post?.tags} />

              <PostSocialsShare />
              {/* </Stack> */}

              <Divider />

              <PostAuthor author={post?.author} />

              {post?.totalComments && (
                <Stack sx={{ mx: 'auto' }} width={1}>
                  <Divider />
                  <Stack direction="row" sx={{ mb: 3, mt: 5 }}>
                    <Typography variant="h4">Comments</Typography>

                    <Typography variant="subtitle2" sx={{ color: 'text.disabled' }}>
                      ({comments?.meta?.total})
                    </Typography>
                  </Stack>
                  <Stack spacing={5}>
                    <CommentForm />

                    <Divider />
                    {!!comments && <CommentList comments={comments} />}
                  </Stack>
                </Stack>
              )}
            </Stack>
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
                imageUrl: '/assets/images/travel/travel-3.webp',
                path: '',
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
