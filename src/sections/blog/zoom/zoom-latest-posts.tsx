import type { IPostItem } from 'src/types/blog';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useResponsive } from 'src/hooks/use-responsive';

import { Iconify } from 'src/components/iconify';
import { Carousel, useCarousel, CarouselArrowBasicButtons } from 'src/components/carousel';

import { ZoomPostSkeleton } from './zoom-post-skeleton';
import { ZoomLatestPostItem } from './zoom-latest-post-item';

// ----------------------------------------------------------------------

type Props = {
  posts: IPostItem[];
  loading?: boolean;
};

export function ZoomLatestPosts({ posts, loading }: Props) {
  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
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
          <CarouselArrowBasicButtons
            {...carousel.arrows}
            // options={carousel.options}
            totalSlides={carousel.dots.dotCount}
            selectedIndex={carousel.dots.selectedIndex + 1}
            sx={{ right: 16, bottom: 16, position: 'absolute' }}
          >
            <Carousel carousel={carousel}>
              {loading
                ? [...Array(4)].map((_, index) => (
                    <Box
                      key={index}
                      sx={{
                        px: 2,
                        py: { xs: 8, md: 10 },
                      }}
                    >
                      <ZoomPostSkeleton />
                    </Box>
                  ))
                : posts?.map((post) => (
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
          </CarouselArrowBasicButtons>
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
