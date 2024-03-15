import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import Iconify from 'src/components/iconify';
import { RouterLink } from 'src/routes/components';
import { IPostItem } from 'src/types/blog';
import { useResponsive } from 'src/hooks/use-responsive';

import PostItemMobile from '../common2/post-item-mobile';

import StandardPostItem from './standard-post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItem[];
  btnHref?: string;
  btnText?: string;
};

export default function StandardLatestPosts({
  posts,
  btnHref = `${paths.eLearning.posts}`,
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
    <Container
      sx={{
        py: { xs: 10, md: 15 },
      }}
    >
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
          display: 'grid',
          gap: { xs: 3, md: 4 },
          gridTemplateColumns: {
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          },
        }}
      >
        {posts?.map((post) =>
          mdUp ? (
            <StandardPostItem key={post.id} post={post} />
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
  );
}
