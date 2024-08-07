import type { IProductItem } from 'src/types/product';

import Autoplay from 'embla-carousel-autoplay';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import { useTheme } from '@mui/material/styles';

import { varAlpha, bgGradient } from 'src/theme/styles';

import { Carousel, useCarousel, CarouselDotButtons } from 'src/components/carousel';

import { EcommerceProductItemHero } from '../product/item';

// ----------------------------------------------------------------------

export function EcommerceLandingHero({ products }: { products: IProductItem[] }) {
  const theme = useTheme();

  const carousel = useCarousel(
    {
      loop: true,
      slidesToShow: 1,
      slidesToScroll: 1,
    },
    [Autoplay({ playOnInit: true, delay: 5000 })]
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
            imgUrl: '/assets/background/background-1.jpg',
          }),
          borderRadius: 3,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <Carousel carousel={carousel}>
          {products.map((product) => (
            <EcommerceProductItemHero
              key={product.id}
              product={{
                title: product.name,
                caption: product.subDescription,
                coverUrl: product.coverUrl,
                label: product?.newLabel?.content ?? product?.saleLabel?.content,
              }}
            />
          ))}
        </Carousel>

        <Stack alignItems="center" sx={{ my: 5, mt: -5 }}>
          <CarouselDotButtons
            variant="rounded"
            scrollSnaps={carousel.dots.scrollSnaps}
            selectedIndex={carousel.dots.selectedIndex}
            onClickDot={carousel.dots.onClickDot}
            fallbackCount={5}
            sx={{ color: 'primary.main', zIndex: 9 }}
          />
        </Stack>
      </Box>
    </Container>
  );
}
