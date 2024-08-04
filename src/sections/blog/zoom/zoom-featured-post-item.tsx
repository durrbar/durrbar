import type { IPostItem } from 'src/types/blog';

import { m } from 'framer-motion';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { TextMaxLine } from 'src/components/text-max-line';
import { varHover, varTranHover } from 'src/components/animate';

import { PostTimeBlock } from '../common';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
  largePost?: boolean;
};

export function ZoomFeaturedPostItem({ post, largePost }: Props) {
  return (
    <Stack
      component={m.div}
      whileHover="hover"
      variants={varHover(1)}
      transition={varTranHover()}
      sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative' }}
    >
      <m.div variants={varHover(1.25)} transition={varTranHover()}>
        <Image
          src={post.coverUrl}
          alt={post.title}
          ratio="1/1"
          slotProps={{
            overlay: {
              background: (theme) =>
                `linear-gradient(to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0)} 0%, ${theme.vars.palette.common.black} 75%)`,
            },
          }}
        />
      </m.div>

      <Stack
        spacing={1}
        sx={{
          p: 3,
          bottom: 0,
          zIndex: 9,
          position: 'absolute',
          color: 'common.white',
          ...(largePost && {
            p: { xs: 3, md: 5 },
          }),
        }}
      >
        <PostTimeBlock
          createdAt={post.createdAt}
          duration={post.duration}
          sx={{ color: 'inherit', opacity: 0.72 }}
        />

        <Link component={RouterLink} href={paths.post.details(post.slug)} color="inherit">
          <TextMaxLine
            sx={{
              typography: 'h6',
              ...(largePost && {
                typography: { xs: 'h6', md: 'h4' },
              }),
            }}
          >
            {post.title}
          </TextMaxLine>
        </Link>

        {largePost && <TextMaxLine sx={{ opacity: 0.48 }}>{post.description}</TextMaxLine>}

        <Stack direction="row" alignItems="center" sx={{ typography: 'body2', pt: 1.5 }}>
          <Avatar
            src={post?.author?.avatarUrl}
            sx={{
              mr: 1,
              width: 32,
              height: 32,
              ...(largePost && {
                width: { xs: 32, md: 40 },
                height: { xs: 32, md: 40 },
              }),
            }}
          />
          {post.author.name}
        </Stack>
      </Stack>
    </Stack>
  );
}
