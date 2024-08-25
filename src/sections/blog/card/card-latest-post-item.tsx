import type { IPostItem } from 'src/types/blog';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { maxLine, varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';

import { PostTimeBlock } from '../common';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
  order?: number;
  largePost?: boolean;
};

export function CardLatestPostItem({ post, order, largePost }: Props) {
  return (
    <Stack
      spacing={2}
      sx={{
        ...(largePost && {
          borderRadius: 2,
          overflow: 'hidden',
          position: 'relative',
        }),
      }}
    >
      <Image
        src={post.coverUrl}
        alt={post.title}
        ratio={(largePost && '3/4') || (order && '4/3') || '1/1'}
        slotProps={{
          overlay: {
            background: (theme) =>
              largePost
                ? `linear-gradient(to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0)} 0%, ${theme.vars.palette.common.black
                } 100%)`
                : '',
          },
        }}
        sx={{ borderRadius: 2 }}
      />

      <Stack
        spacing={largePost ? 2 : 1}
        sx={{
          ...(largePost && {
            p: 5,
            bottom: 0,
            zIndex: 9,
            position: 'absolute',
            color: 'common.white',
          }),
        }}
      >
        <PostTimeBlock
          createdAt={post.createdAt}
          duration={post.duration}
          sx={{
            ...(largePost && {
              opacity: 0.72,
              color: 'inherit',
            }),
          }}
        />

        <Link
          component={RouterLink}
          href={paths.posts.details(post.slug)}
          color="inherit"
          variant={largePost ? 'h4' : 'h6'}
          sx={{ ...maxLine({ line: 2 }) }}
        >
          {post.title}
        </Link>

        {largePost && <Typography sx={{ opacity: 0.48 }}>{post.description}</Typography>}
      </Stack>
    </Stack>
  );
}
