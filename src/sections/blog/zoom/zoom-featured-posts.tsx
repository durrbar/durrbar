import type { IPostItem } from 'src/types/blog';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { ZoomFeaturedPostItem } from './zoom-featured-post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItem[];
};

export function ZoomFeaturedPosts({ posts }: Props) {
  return (
    <Container
      sx={{
        pt: { xs: 5, md: 5 },
        pb: 10,
      }}
    >
      <Box
        sx={{
          gap: 3,
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            md: 'repeat(2, 1fr)',
          },
        }}
      >
        <ZoomFeaturedPostItem post={posts[0]} largePost />

        <Box
          sx={{
            gap: 3,
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
            },
          }}
        >
          {posts.slice(-4).map((post) => (
            <ZoomFeaturedPostItem key={post.id} post={post} />
          ))}
        </Box>
      </Box>
    </Container>
  );
}
