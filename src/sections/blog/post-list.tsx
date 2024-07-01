import type { IPostItem } from 'src/types/blog';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Unstable_Grid2';

import { Iconify } from 'src/components/iconify';

import { PostItem } from './post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItem[];
  disabledIndex?: boolean;
};

export function PostList({ posts, disabledIndex }: Props) {
  return (
    <>
      <Grid container sx={{ mb: 8 }} spacing={3}>
        {posts.map((post, index) => (
          <Grid key={post.id} xs={12} sm={6} md={!disabledIndex && index === 0 ? 6 : 3}>
            <PostItem post={post} index={!disabledIndex ? index : undefined} />
          </Grid>
        ))}
      </Grid>

      {posts.length > 8 && (
        <Stack
          alignItems="center"
          sx={{
            mb: { xs: 10, md: 15 },
          }}
        >
          <Button
            size="large"
            variant="outlined"
            startIcon={<Iconify icon="svg-spinners:12-dots-scale-rotate" width={24} />}
          >
            Load More
          </Button>
        </Stack>
      )}
    </>
  );
}
