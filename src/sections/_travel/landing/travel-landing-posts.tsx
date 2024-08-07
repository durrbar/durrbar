import type { IPostItem } from 'src/types/blog';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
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

import { SimpleLandingPostItem } from 'src/sections/blog/carousel/simple-landing-post-item';
import { CarouselLandingPostItem } from 'src/sections/blog/carousel/carousel-landing-post-item';

// ----------------------------------------------------------------------

type Props = {
  latestPosts: IPostItem[]
}

export function TravelLandingPosts({ latestPosts }: Props) {
  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
    loop: true,
    slidesToShow: 1,
    slidesToScroll: 1,
  });

  return (
    <Box sx={{ bgcolor: 'grey.900' }}>
      {!mdUp && (
        <Typography variant="h2" sx={{ pt: 10, pb: 8, color: 'common.white', textAlign: 'center' }}>
          Latest Posts
        </Typography>
      )}

      <Box
        gap={{ xs: 8, md: 0 }}
        display="grid"
        gridTemplateColumns={{
          xs: 'repeat(1, 1fr)',
          md: 'repeat(2, 1fr)',
        }}
      >
        <Box sx={{ overflow: 'hidden', position: 'relative' }}>
          <CarouselArrowFloatButtons
            {...carousel.arrows}
            options={carousel.options}
            slotProps={{
              prevBtn: {
                sx: { borderRadius: 10, left: 20 },
              },
              nextBtn: {
                sx: { borderRadius: 10, right: 20 },
              },
            }}
          />
          <Carousel carousel={carousel}>
            {latestPosts &&
              latestPosts.map((post) => <CarouselLandingPostItem key={post.id} post={post} />)}
          </Carousel>

          <Stack alignItems="center" sx={{ my: 5, mt: -5 }}>
            <CarouselDotButtons
              scrollSnaps={carousel.dots.scrollSnaps}
              selectedIndex={carousel.dots.selectedIndex}
              onClickDot={carousel.dots.onClickDot}
              fallbackCount={5}
              sx={{
                color: 'primary.main',
                bottom: 60,
                position: 'absolute',
                justifyContent: 'center',
              }}
            />
          </Stack>
        </Box>

        <Box
          sx={{
            px: { xs: 2.5, sm: 5, md: 8, lg: 15 },
          }}
        >
          {mdUp && (
            <Typography variant="h2" sx={{ color: 'common.white', py: 10 }}>
              Latest Posts
            </Typography>
          )}

          <Stack spacing={3}>
            {latestPosts &&
              latestPosts
                .slice(0, 3)
                .map((post) => <SimpleLandingPostItem key={post.id} post={post} />)}
          </Stack>

          <Box
            sx={{
              mt: { xs: 8, md: 5 },
              mb: 10,
              textAlign: { xs: 'center', md: 'right' },
            }}
          >
            <Button
              color="primary"
              component={RouterLink}
              href={paths.post.root}
              endIcon={<Iconify icon="carbon:chevron-right" />}
            >
              View All
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
