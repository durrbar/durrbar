import type { IPostItem } from 'src/types/blog';

import { m } from 'framer-motion';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { varHover, varTranHover } from 'src/components/animate';

import { PostTimeBlock } from '../common';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
};

export function ZoomLatestPostItem({ post }: Props) {
  return (
    <Stack
      component={m.div}
      whileHover="hover"
      sx={{
        borderRadius: 2,
        overflow: 'hidden',
        position: 'relative',
        boxShadow: (theme) => theme.customShadows.z12,
      }}
    >
      <m.div variants={varHover(1.25)} transition={varTranHover()}>
        <Image
          src={post.coverUrl}
          alt={post.title}
          ratio="3/4"
          slotProps={{
            overlay: {
              background: (theme) =>
                `linear-gradient(to top, ${varAlpha(theme.vars.palette.common.blackChannel, 0)} 0%, ${theme.vars.palette.common.black} 75%)`,
            },
          }}
        />
      </m.div>

      <Stack
        justifyContent="space-between"
        sx={{
          p: 5,
          width: 1,
          height: 1,
          zIndex: 9,
          position: 'absolute',
          color: 'common.white',
        }}
      >
        <Stack spacing={2}>
          <PostTimeBlock
            createdAt={post.createdAt}
            duration={post.duration}
            sx={{ color: 'inherit', opacity: 0.72 }}
          />

          <Link
            component={RouterLink}
            href={paths.post.details(post.slug)}
            variant="h4"
            color="inherit"
            underline="none"
          >
            {post.title}
          </Link>
        </Stack>

        <Stack direction="row" alignItems="center" sx={{ typography: 'body2' }}>
          <Avatar src={post?.author?.avatarUrl} sx={{ mr: 1 }} />
          {post.author.name}
        </Stack>
      </Stack>
    </Stack>
  );
}
