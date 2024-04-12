import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import Iconify from 'src/components/iconify';
import { IBlogPostProps } from 'src/types/zone/blog';
import { RouterLink } from 'src/routes/components';
import { useResponsive } from 'src/hooks/use-responsive';
import Carousel, { useCarousel, CarouselDots, CarouselArrows } from 'src/components/carousel';

import SimpleLandingPostItem from 'src/sections/blog/carousel/simple-landing-post-item';
import CarouselLandingPostItem from 'src/sections/blog/carousel/carousel-landing-post-item';

import { useGetLatestPosts } from 'src/api/blog';
// ----------------------------------------------------------------------

export default function TravelLandingPosts() {
  const { latestPosts, latestPostsLoading, latestPostsEmpty } = useGetLatestPosts();
  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
    slidesToShow: 1,
    slidesToScroll: 1,
    ...CarouselDots({
      width: 1,
      bottom: 80,
      position: 'absolute',
    }),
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
          <CarouselArrows
            onNext={carousel.onNext}
            onPrev={carousel.onPrev}
            leftButtonProps={{ sx: { color: 'common.white' } }}
            rightButtonProps={{ sx: { color: 'common.white' } }}
          >
            <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
              {!latestPostsLoading &&
                !latestPostsEmpty &&
                latestPosts.map((post) => <CarouselLandingPostItem key={post.id} post={post} />)}
            </Carousel>
          </CarouselArrows>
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
            {!latestPostsLoading &&
              !latestPostsEmpty &&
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
