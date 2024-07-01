import type { IPostItem } from 'src/types/blog';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { fDate } from 'src/utils/format-time';

import { Image } from 'src/components/image';
import { TextMaxLine } from 'src/components/text-max-line';

import { PostTimeBlock } from '../common/post-time-block';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
};

export function MinimalLatestPostItem({ post }: Props) {
  return (
    <Stack spacing={2.5}>
      <Image src={post.cover.url} alt={post.title} ratio="1/1" sx={{ borderRadius: 2 }} />

      <Stack spacing={1}>
        <PostTimeBlock
          createdAt={new Date(fDate(post.created_at) as string)}
          duration={post.duration}
        />

        <Link component={RouterLink} href={paths.post.details(post.slug)} color="inherit">
          <TextMaxLine variant="h6" persistent>
            {post.title}
          </TextMaxLine>
        </Link>
      </Stack>

      <Stack spacing={1} direction="row" alignItems="center">
        <Avatar src={post.author.photo_url} alt={post.author.name} sx={{ width: 32, height: 32 }} />
        <Typography variant="body2">{post.author.name}</Typography>
      </Stack>
    </Stack>
  );
}
