'use client';

import Autoplay from 'embla-carousel-autoplay';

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
  CarouselArrowBasicButtons,
} from 'src/components/carousel';

import { ZoomPostSkeleton } from './zoom-post-skeleton';

// ----------------------------------------------------------------------

export function ZoomLatestPostsSkeleton() {
  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel(
    {
      slidesToShow: 3,
      slidesToScroll: 1,
      loop: true,
    },
    [Autoplay({ playOnInit: true, delay: 8000 })]
  );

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
          <CarouselDotButtons
            scrollSnaps={carousel.dots.scrollSnaps}
            selectedIndex={carousel.dots.selectedIndex}
            onClickDot={carousel.dots.onClickDot}
            sx={{ top: 16, left: 16, position: 'absolute', color: 'primary.light' }}
          />
          <CarouselArrowBasicButtons
            {...carousel.arrows}
            options={carousel.options}
            sx={{ top: 8, right: 8, position: 'absolute', color: 'common.white' }}
          />
          <Carousel carousel={carousel}>
            {[...Array(4)].map((_, index) => (
              <Box
                key={index}
                sx={{
                  px: 2,
                  py: { xs: 8, md: 10 },
                }}
              >
                <ZoomPostSkeleton />
              </Box>
            ))}
          </Carousel>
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
