import type { IPostItem } from 'src/types/blog';
import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Avatar from '@mui/material/Avatar';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fDate } from 'src/utils/format-time';

import { maxLine } from 'src/theme/styles';

import { Image } from 'src/components/image';

import { PostTimeBlock } from '../common';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  post: IPostItem;
};

export function MinimalPostItem({ post, sx, ...other }: Props) {
  return (
    <Box sx={sx} {...other}>
      <Image src={post.coverUrl} alt={post.title} ratio="1/1" sx={{ borderRadius: 2 }} />

      <Box sx={{ my: 2.5 }}>
        <PostTimeBlock createdAt={fDate(post.createdAt)} duration={post.duration} sx={{ mb: 1 }} />

        <Link
          component={RouterLink}
          href={paths.posts.details(post.slug)}
          color="inherit"
          variant="h5"
          sx={(theme) => ({
            ...maxLine({ line: 2, persistent: theme.typography.h5 }),
          })}
        >
          {post.title}
        </Link>
      </Box>

      <Box gap={1.5} display="flex" alignItems="center" sx={{ typography: 'body2' }}>
        <Avatar src={post.author.avatarUrl} />
        {post.author.name}
      </Box>
    </Box>
  );
}
