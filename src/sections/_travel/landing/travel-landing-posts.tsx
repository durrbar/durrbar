import type { IPostItem } from 'src/types/blog';
import type { BoxProps } from '@mui/material/Box';

import { Fragment } from 'react';
import Fade from 'embla-carousel-fade';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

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

export function TravelLandingPosts({ latestPosts, sx, ...other }: Props & BoxProps) {
  const carousel = useCarousel(
    {
      loop: true,
      duration: 40,
    },
    [Fade()]
  );

  return (
    <Box component="section" sx={{ bgcolor: 'common.black', ...sx }} {...other}>
      <Typography
        variant="h2"
        sx={{
          mb: 5,
          mt: 10,
          textAlign: 'center',
          color: 'common.white',
          display: { md: 'none' },
        }}
      >
        Latest posts
      </Typography>

      <Box
        display="grid"
        gap={{ xs: 5, md: 0 }}
        gridTemplateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)' }}
      >
        <Box sx={{ position: 'relative' }}>
          <CarouselArrowFloatButtons
            {...carousel.arrows}
            options={carousel.options}
            slotProps={{
              prevBtn: { sx: { left: 12 } },
              nextBtn: { sx: { right: 12 } },
            }}
            sx={{ bgcolor: 'transparent', borderRadius: '50%' }}
          />

          <Carousel carousel={carousel}>
            {latestPosts.map((post) => (
              <CarouselLandingPostItem key={post.id} post={post} />
            ))}
          </Carousel>

          <CarouselDotButtons
            scrollSnaps={carousel.dots.scrollSnaps}
            selectedIndex={carousel.dots.selectedIndex}
            onClickDot={carousel.dots.onClickDot}
            sx={{
              left: '50%',
              position: 'absolute',
              color: 'primary.main',
              bottom: { xs: 64, md: 80 },
              transform: 'translateX(-50%)',
            }}
          />
        </Box>

        <Box sx={{ px: { xs: 2.5, sm: 5, md: 8, lg: 15 } }}>
          <Typography
            variant="h2"
            sx={{
              my: 10,
              color: 'common.white',
              display: { xs: 'none', md: 'block' },
            }}
          >
            Latest posts
          </Typography>

          <Stack spacing={3}>
            {latestPosts.map((post) => (
              <Fragment key={post.id}>
                <SimpleLandingPostItem post={post} />
                <Divider sx={{ borderStyle: 'dashed' }} />
              </Fragment>
            ))}
          </Stack>

          <Box
            sx={{
              mt: 5,
              mb: 10,
              textAlign: { xs: 'center', md: 'right' },
            }}
          >
            <Button
              color="primary"
              component={RouterLink}
              href={paths.posts.root}
              endIcon={<Iconify icon="solar:alt-arrow-right-outline" />}
            >
              View all
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
