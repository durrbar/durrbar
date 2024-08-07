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
import {
  Carousel,
  useCarousel,
  CarouselDotButtons,
  CarouselArrowFloatButtons,
} from 'src/components/carousel';

import { ZoomLatestPostItem } from './zoom-latest-post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItem[];
  loading?: boolean;
};

export function ZoomLatestPosts({ posts, loading }: Props) {
  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
    slidesToShow: mdUp ? 3 : 1,
    loop: true,
    slidesToScroll: 1,
    thumbs: {
      slidesToShow: 'auto',
    },
  });

  const viewAllBtn = (
    <Button
      component={RouterLink}
      href={paths.post.root}
      color="inherit"
      endIcon={<Iconify icon="carbon:chevron-right" />}
    >
      View All
    </Button>
  );

  return (
    <Box
      sx={{
        bgcolor: 'background.neutral',
      }}
    >
      <Container
        sx={{
          py: { xs: 8, md: 15 },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={{ xs: 'center', md: 'space-between' }}
        >
          <Typography variant="h3">Latest Posts</Typography>

          {mdUp && viewAllBtn}
        </Stack>

        <Box sx={{ position: 'relative' }}>
          <CarouselArrowFloatButtons
            {...carousel.arrows}
            options={carousel.options}
            slotProps={{
              prevBtn: {
                sx: {
                  left: { xs: 2 },
                },
              },
              nextBtn: {
                sx: {
                  right: { xs: 2 },
                },
              },
            }}
          />
          <Carousel carousel={carousel}>
            {posts?.map((post) => (
              <Box
                key={post.id}
                sx={{
                  px: 2,
                  py: { xs: 8, md: 10 },
                }}
              >
                <ZoomLatestPostItem post={post} />
              </Box>
            ))}
          </Carousel>

          <Stack alignItems="center">
            <CarouselDotButtons
              scrollSnaps={carousel.dots.scrollSnaps}
              selectedIndex={carousel.dots.selectedIndex}
              onClickDot={carousel.dots.onClickDot}
              // fallbackCount={4}
              sx={{
                color: 'primary.main',
              }}
            />
          </Stack>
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
