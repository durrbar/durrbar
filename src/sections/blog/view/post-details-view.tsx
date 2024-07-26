'use client';

import type { ReadonlyURLSearchParams } from 'next/navigation';

import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';
import AvatarGroup, { avatarGroupClasses } from '@mui/material/AvatarGroup';

import { paths } from 'src/routes/paths-old';

import { endpoints } from 'src/utils/axios-old';
import { fShortenNumber } from 'src/utils/format-number';

import { useGetPost } from 'src/actions/blog';
import { POST_PUBLISH_OPTIONS } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';
import { Markdown } from 'src/components/markdown';

import { PostTags } from '../common/post-tags';
import { PostDetailsHero } from '../post-details-hero';
import { PostDetailsToolbar } from '../post-details-toolbar';

// ----------------------------------------------------------------------

type Props = {
  params: { title: string };
  searchParams: ReadonlyURLSearchParams;
};

export function PostDetailsView({ params: { title }, searchParams }: Props) {

  const { post, postLoading } = useGetPost(endpoints.post.dashboard.details(title))

  const [publish, setPublish] = useState('');

  const handleChangePublish = useCallback((newValue: string) => {
    setPublish(newValue);
  }, []);

  useEffect(() => {
    if (post) {
      setPublish(post?.publish);
    }
  }, [post]);

  const isPost = post && !postLoading;

  return (
    <DashboardContent>
      <>
        <PostDetailsToolbar
          backLink={paths.dashboard.post.root}
          editLink={paths.dashboard.post.edit(`${post?.title}`)}
          liveLink={paths.post.details(`${post?.title}`)}
          publish={publish || ''}
          onChangePublish={handleChangePublish}
          publishOptions={POST_PUBLISH_OPTIONS}
        />

        {isPost && <PostDetailsHero title={post?.title} coverUrl={post?.coverUrl} />}

        <Stack
          sx={{
            maxWidth: 720,
            mx: 'auto',
            mt: { xs: 5, md: 10 },
          }}
        >
          <Typography variant="subtitle1" sx={{ mb: 5 }}>
            {isPost && post.description}
          </Typography>

          {isPost && <Markdown children={post.content} />}

          <Stack
            spacing={3}
            sx={{
              py: 3,
              borderTop: (theme) => `dashed 1px ${theme.palette.divider}`,
              borderBottom: (theme) => `dashed 1px ${theme.palette.divider}`,
            }}
          >
            <Stack direction="row" flexWrap="wrap" spacing={1}>
              {isPost && <PostTags tags={post?.tags} />}
            </Stack>

            <Stack direction="row" alignItems="center">
              {isPost && <FormControlLabel
                control={
                  <Checkbox
                    defaultChecked
                    size="small"
                    color="error"
                    icon={<Iconify icon="solar:heart-bold" />}
                    checkedIcon={<Iconify icon="solar:heart-bold" />}
                  />
                }
                label={fShortenNumber(post.totalFavorites)}
                sx={{ mr: 1 }}
              />}

              <AvatarGroup
                sx={{
                  [`& .${avatarGroupClasses.avatar}`]: {
                    width: 32,
                    height: 32,
                  },
                }}
              >
                {/* {post.favoritePerson.map((person) => (
                <Avatar key={person.name} alt={person.name} src={person.photo_url} />
              ))} */}
              </AvatarGroup>
            </Stack>
          </Stack>

          <Stack direction="row" sx={{ mb: 3, mt: 5 }}>
            <Typography variant="h4">Comments</Typography>

            <Typography variant="subtitle2" sx={{ color: 'text.disabled' }}>
              {isPost && post?.totalComments}
            </Typography>
          </Stack>

          <Divider sx={{ mt: 5, mb: 2 }} />
        </Stack>
      </>
    </DashboardContent>
  );
}
