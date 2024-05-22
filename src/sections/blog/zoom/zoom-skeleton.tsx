import { Box, Button, Container, Skeleton, Stack, Typography, useTheme } from '@mui/material';

import { paths } from 'src/routes/paths';
import Iconify from 'src/components/iconify';
import { RouterLink } from 'src/routes/components';
import TextMaxLine from 'src/components/text-max-line';
import { useResponsive } from 'src/hooks/use-responsive';
import Carousel, { useCarousel, CarouselDots, CarouselArrows } from 'src/components/carousel';

// ----------------------------------------------------------------------
export function ZoomLatestPostsSkeleton() {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
    slidesToShow: 3,
    slidesToScroll: 1,
    ...CarouselDots(),
    responsive: [
      {
        breakpoint: theme.breakpoints.values.md,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: theme.breakpoints.values.sm,
        settings: { slidesToShow: 1 },
      },
    ],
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
          <CarouselArrows
            onNext={carousel.onNext}
            onPrev={carousel.onPrev}
            leftButtonProps={{ sx: { left: { xs: 0, md: -40 } } }}
            rightButtonProps={{ sx: { right: { xs: 0, md: -40 } } }}
          >
            <Carousel ref={carousel.carouselRef} {...carousel.carouselSettings}>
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
          </CarouselArrows>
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

export function ZoomPostSkeleton() {
  return (
    <Stack sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
      <Skeleton variant="rounded" width={'100%'} height={520} />

      <Stack
        justifyContent="space-between"
        sx={{
          p: 5,
          height: 1,
          zIndex: 9,
          position: 'absolute',
          color: 'common.white',
        }}
      >
        <Stack spacing={2}>
          <Skeleton variant="text" width="40%" height={20} />

          <TextMaxLine variant="h4">
            <Skeleton />
          </TextMaxLine>
        </Stack>

        <Stack direction="row" alignItems="center" sx={{ typography: 'body2' }}>
          <Skeleton
            variant="circular"
            sx={{
              mr: 1,
              width: 40,
              height: 40,
            }}
          />
          <Skeleton variant="text" width="6rem" height={20} />
        </Stack>
      </Stack>
    </Stack>
  );
}

type FeaturedPostProps = {
  largePost?: boolean;
};

export function ZoomFeaturedPostSkeleton({ largePost }: FeaturedPostProps) {
  return (
    <Stack sx={{ borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
      <Skeleton variant="rounded" width={'100%'} height={largePost ? 520 : 250} />

      <Stack
        spacing={1}
        sx={{
          p: 3,
          bottom: 0,
          zIndex: 9,
          width: 1,
          position: 'absolute',
          color: 'common.white',
          ...(largePost && {
            p: { xs: 3, md: 5 },
          }),
        }}
      >
        <Skeleton variant="text" width="40%" height={20} />

        <Skeleton
          variant="text"
          sx={{
            typography: 'h6',
            ...(largePost && {
              typography: { xs: 'h6', md: 'h4' },
            }),
          }}
        />

        {largePost && (
          <>
            <Skeleton variant="text" width="100%" height={25} />
            <Skeleton variant="text" width="40%" height={25} />
          </>
        )}

        <Stack direction="row" alignItems="center" sx={{ typography: 'body2', pt: 1.5 }}>
          <Skeleton
            variant="circular"
            sx={{
              mr: 1,
              width: 32,
              height: 32,
              ...(largePost && {
                width: { xs: 32, md: 40 },
                height: { xs: 32, md: 40 },
              }),
            }}
          />
          <Skeleton variant="text" width="6rem" height={20} />
        </Stack>
      </Stack>
    </Stack>
  );
}
