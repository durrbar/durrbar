import type { IPostItem } from 'src/types/blog';
import type { PaperProps } from '@mui/material/Paper';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { fDate } from 'src/utils/format-time';

import { maxLine } from 'src/theme/styles';

import { Image } from 'src/components/image';

// ----------------------------------------------------------------------

type Props = PaperProps & {
  post: IPostItem;
};

export function StandardPostItem({ post, sx, ...other }: Props) {
  return (
    <Paper
      variant="outlined"
      sx={{
        borderRadius: 2,
        overflow: 'hidden',
        bgcolor: 'transparent',
        ...sx,
      }}
      {...other}
    >
      <Image src={post.coverUrl} alt={post.title} ratio="1/1" />

      <Box display="flex" gap={3} sx={{ p: 3 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="subtitle2" component="span">
            {fDate(post.createdAt, 'MMM')}
          </Typography>
          <Divider sx={{ mt: 1, mb: 0.5 }} />
          <Typography variant="h3" component="span">
            {fDate(post.createdAt, 'DD')}
          </Typography>
        </Box>

        <Box gap={1} display="flex" flexDirection="column" flex="1 1 auto">
          <Link
            component={RouterLink}
            href={paths.posts.details(post.slug)}
            color="inherit"
            variant="h6"
            sx={(theme) => ({
              ...maxLine({ line: 2, persistent: theme.typography.h6 }),
            })}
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

          <Box gap={1.5} display="flex" alignItems="center" sx={{ pt: 1.5 }}>
            <Avatar src={post.author.avatarUrl} />
            <Box gap={0.5} display="flex" flexDirection="column">
              <Box component="span" sx={{ typography: 'body2' }}>
                {post.author.name}
              </Box>
              <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                {post.duration}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
}
