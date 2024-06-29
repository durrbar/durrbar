import type { IPostItem } from 'src/types/blog';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';

import { ZoomFeaturedPostItem } from './zoom-featured-post-item';
import { ZoomFeaturedPostSkeleton } from './zoom-featured-post-skeleton';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItem[];
  loading?: boolean;
};

export function ZoomFeaturedPosts({ posts, loading = true }: Props) {
  const featuredPost = posts && posts?.length > 0 ? posts[0] : null;
  const postsData = posts;

  return (
    <Container
      sx={{
        pt: { xs: 0, md: 5 },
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
        {!loading && featuredPost ? (
          <ZoomFeaturedPostItem post={featuredPost} largePost />
        ) : (
          <ZoomFeaturedPostSkeleton largePost />
        )}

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
          {!loading
            ? postsData.slice(-4).map((post) => <ZoomFeaturedPostItem key={post.id} post={post} />)
            : [...Array(4)].map((_, index) => <ZoomFeaturedPostSkeleton key={index} />)}
        </Box>
      </Box>
    </Container>
  );
}
