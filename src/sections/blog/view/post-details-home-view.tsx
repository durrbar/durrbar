'use client';

import type { IPostItem } from 'src/types/blog';
import type { ICommentPagination } from 'src/types/comment';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import { _tags, _mock, _categories } from 'src/_mock';

import { Markdown } from 'src/components/markdown';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { Advertisement } from 'src/sections/advertisement';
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
              <Typography variant="h5" sx={{ mb: 5 }}>{post?.description}</Typography>

              <Markdown children={post?.content} />

              {!!post?.tags?.length && <PostTags tags={post.tags} />}

              <PostSocialsShare />

              <Divider sx={{ mt: 10 }}  />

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
                  <CommentForm />

                  <Divider sx={{ opacity: post?.totalComments > 0 ? 1 : 0 }} />

                  {post?.totalComments > 0 && (
                    <>{comments && <CommentList comments={comments} />}</>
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
