import Autoplay from 'embla-carousel-autoplay';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';

import { _productsCarousel } from 'src/_mock/zone';
import { varAlpha, bgGradient } from 'src/theme/styles';

import { Carousel, useCarousel, CarouselDotButtons } from 'src/components/carousel';

import { EcommerceProductItemHero } from '../product/item';

// ----------------------------------------------------------------------

export function EcommerceLandingHero() {
  const theme = useTheme();

  const carousel = useCarousel(
    {
      // fade: true,
      // speed: 100,
      // autoplay: true,
      loop: true,
      slidesToShow: 1,
      slidesToScroll: 1,
      // autoplaySpeed: 3000,
    },
    [Autoplay({ playOnInit: false, delay: 5000 })]
  );

  return (
    <Container
      sx={{
        pt: { xs: 5, md: 8 },
      }}
    >
      <Box
        sx={{
          ...bgGradient({
            color: `0deg, ${varAlpha(theme.vars.palette.background.defaultChannel, 0.9)}, ${varAlpha(theme.vars.palette.background.defaultChannel, 0.9)}`,
            imgUrl: '/assets/background/overlay_1.jpg',
          }),
          borderRadius: 3,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <Carousel carousel={carousel}>
          {_productsCarousel.map((product) => (
            <EcommerceProductItemHero key={product.id} product={product} />
          ))}
        </Carousel>
        <CarouselDotButtons
          variant="rounded"
          scrollSnaps={carousel.dots.scrollSnaps}
          selectedIndex={carousel.dots.selectedIndex}
          onClickDot={carousel.dots.onClickDot}
          fallbackCount={5}
          sx={{ color: 'primary.main', position: 'absolute', zIndex: 9, bottom: 50, left: '45%' }}
        />
      </Box>
    </Container>
  );
}
