import type { IPostItem } from 'src/types/blog';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { fDate } from 'src/utils/format-time';

import { Image } from 'src/components/image';
import { TextMaxLine } from 'src/components/text-max-line';

import { PostTimeBlock } from './post-time-block';

// ----------------------------------------------------------------------

type Props = {
  post: IPostItem;
  onSiderbar?: boolean;
  link?: string;
};

export function PostItemMobile({
  post,
  onSiderbar,
  link = `${paths.post.details(post.id)}`,
}: Props) {
  return (
    <Stack
      spacing={2}
      direction="row"
      alignItems={{ xs: 'flex-start', md: 'unset' }}
      sx={{ width: 1 }}
    >
      <Image
        alt={post.title}
        src={post.cover.url}
        sx={{
          width: 80,
          height: 80,
          flexShrink: 0,
          borderRadius: 1.5,
        }}
      />

      <Stack spacing={onSiderbar ? 0.5 : 1}>
        <Link component={RouterLink} color="inherit" href={link}>
          <TextMaxLine variant={onSiderbar ? 'subtitle2' : 'h6'}>{post.title}</TextMaxLine>
        </Link>

        <PostTimeBlock
          createdAt={new Date(fDate(post.created_at) as string)}
          duration={post.duration}
        />
      </Stack>
    </Stack>
  );
}
