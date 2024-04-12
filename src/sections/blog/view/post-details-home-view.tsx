'use client';

import { useCallback, useState } from 'react';
import { notFound } from 'next/navigation';

import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useParams } from 'src/routes/hooks';
import Iconify from 'src/components/iconify';
import Markdown from 'src/components/markdown';
import { RouterLink } from 'src/routes/components';
import EmptyContent from 'src/components/empty-content';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import { endpoints } from 'src/utils/axios';
import { _tags, _categories } from 'src/_mock/zone';
import { useGetComments, createComment, deleteComment } from 'src/api/comment';
import { useGetLatestPosts, useGetPost } from 'src/api/blog';

import { ICommentItem } from 'src/types/comment';

import { MinimalPostHero } from '../minimal';
import { ZoomLatestPosts } from '../zoom';
import { CommentForm, CommentList } from 'src/sections/comment';
import {
  PostAuthor,
  PostTags,
  PostSidebar,
  PostSocialsShare,
  PostDetailsSkeleton,
} from '../common';

import TravelNewsletter from '../../_travel/travel-newsletter';

// ----------------------------------------------------------------------

export default function PostView() {
  const params = useParams();

  const { id } = params;

  const URL = endpoints.post.details.concat('/', `${id}`);

  const CURL = URL.concat('/comments');

  const [commUrl, setComUrl] = useState(CURL);

  const { post, postLoading, postError } = useGetPost(URL);

  const { comments, commentsLoading, commentsError } = useGetComments(commUrl);

  const { latestPosts, latestPostsLoading } = useGetLatestPosts();

  const handleChangePage = useCallback(
    (event: React.ChangeEvent<unknown>, newPage: number) => {
      if (newPage === 1) {
        setComUrl(CURL);
      } else {
        setComUrl(CURL.concat('?page=', newPage.toString()));
      }
    },

    [CURL]
  );

  const handleCreateComment = useCallback(
    (data: Partial<ICommentItem>, commentId?: string) => {
      const url = commentId ? `${CURL}/${commentId}/replies` : CURL;
      createComment(url, CURL, data);
    },
    [CURL]
  );

  const handleDeleteComment = useCallback(
    (commentId: string) => {
      const url = `/api/v1/comments/${commentId}`;
      deleteComment(url, CURL);
    },
    [CURL]
  );

  const renderError = (
    <Container sx={{ my: 10 }}>
      <EmptyContent
        filled
        title={`${postError?.message}`}
        action={
          <Button
            component={RouterLink}
            href={paths.post.root}
            startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
            sx={{ mt: 3 }}
          >
            Back to List
          </Button>
        }
        sx={{ py: 10 }}
      />
    </Container>
  );

  if (postError) {
    if (postError?.status === 404) notFound();
    return renderError;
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
            <Stack spacing={5}>
              <Typography variant="h5">{post?.description}</Typography>

              {postLoading ? <PostDetailsSkeleton /> : <Markdown children={post?.content} />}

              {/* <Stack
                spacing={3}
                sx={{
                  py: 3,
                  borderTop: (theme) => `dashed 1px ${theme.palette.divider}`,
                  borderBottom: (theme) => `dashed 1px ${theme.palette.divider}`,
                }}
              > */}
              <PostTags tags={post?.tags} />

              <PostSocialsShare />
              {/* </Stack> */}

              <Divider />

              <PostAuthor author={post?.author} loading={postLoading} />

              {!postLoading && post?.total_comments && (
                <>
                  <Stack sx={{ mx: 'auto' }} width={1}>
                    <Divider />
                    <Stack direction="row" sx={{ mb: 3, mt: 5 }}>
                      <Typography variant="h4">Comments</Typography>

                      <Typography variant="subtitle2" sx={{ color: 'text.disabled' }}>
                        ({comments?.total})
                      </Typography>
                    </Stack>
                    <Stack spacing={5}>
                      <CommentForm onCreate={handleCreateComment} />

                      <Divider />
                      {!commentsLoading && !commentsError && !!comments && (
                        <CommentList
                          comments={comments}
                          onChangePage={handleChangePage}
                          onCreate={handleCreateComment}
                          onDelete={handleDeleteComment}
                        />
                      )}
                    </Stack>
                  </Stack>
                </>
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
                imageUrl: '/assets/images/travel/travel_3.jpg',
                path: '',
              }}
            />
          </Grid>
        </Grid>
      </Container>

      <ZoomLatestPosts posts={latestPosts?.slice(0, 4)} loading={latestPostsLoading} />

      <TravelNewsletter />
    </>
  );
}
