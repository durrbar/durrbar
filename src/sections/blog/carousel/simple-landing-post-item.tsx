import type { IPostItem } from 'src/types/blog';
import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fDate } from 'src/utils/format-time';

import { maxLine } from 'src/theme/styles';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  post: IPostItem;
};

export function SimpleLandingPostItem({ post, sx, ...other }: Props) {
  return (
    <Box display="flex" flexDirection="column" sx={sx} {...other}>
      <Typography variant="caption" sx={{ color: 'primary.main' }}>
        {fDate(post.createdAt)}
      </Typography>

      <Link
        component={RouterLink}
        href={paths.posts.details(post.slug)}
        variant="h5"
        sx={{ mt: 1, mb: 2, color: 'common.white' }}
      >
        {post.title}
      </Link>

      <Typography
        variant="body2"
        sx={(theme) => ({
          ...maxLine({ line: 2, persistent: theme.typography.body2 }),
          color: 'text.secondary',
        })}
      >
        {post.description}
      </Typography>
    </Box>
  );
}
