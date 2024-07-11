import type { IPostItem } from 'src/types/blog';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths-old';
import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import { Iconify } from 'src/components/iconify';

import { PostItemMobile } from '../common/post-item-mobile';
import { MinimalLatestPostItem as PostItem } from './minimal-latest-post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItem[];
  btnHref?: string;
  btnText?: string;
};

export function MinimalLatestPosts({
  posts,
  btnHref = `${paths.post.root}`,
  btnText = 'View All',
}: Props) {
  const mdUp = useResponsive('up', 'md');

  const viewAllBtn = (
    <Button
      component={RouterLink}
      href={btnHref}
      color="inherit"
      endIcon={<Iconify icon="carbon:chevron-right" />}
    >
      {btnText}
    </Button>
  );

  return (
    <Box
      sx={{
        bgcolor: 'background.neutral',
        py: { xs: 10, md: 15 },
      }}
    >
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={{ xs: 'center', md: 'space-between' }}
          sx={{
            mb: { xs: 8, md: 10 },
          }}
        >
          <Typography variant="h3">{btnText}</Typography>

          {mdUp && viewAllBtn}
        </Stack>

        <Box
          sx={{
            gap: 3,
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(1, 1fr)',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
          }}
        >
          {posts.map((post) =>
            mdUp ? (
              <PostItem key={post.id} post={post} />
            ) : (
              <PostItemMobile key={post.id} post={post} />
            )
          )}
        </Box>

        {!mdUp && (
          <Stack alignItems="center" sx={{ mt: 8 }}>
            {viewAllBtn}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
