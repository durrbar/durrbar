import type { ITestimonialProps } from 'src/types/zone/testimonial';

import Autoplay from 'embla-carousel-autoplay';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import {
  Carousel,
  useCarousel,
  CarouselDotButtons,
  CarouselArrowFloatButtons,
} from 'src/components/carousel';

import { TestimonialItem } from './marketing-testimonial-item';

// ----------------------------------------------------------------------

type Props = {
  testimonials: ITestimonialProps[];
};

export function MarketingTestimonial({ testimonials }: Props) {
  const carousel = useCarousel(
    {
      loop: true,
      slidesToShow: 1,
      slidesToScroll: 1,
    },
    [Autoplay({ playOnInit: true, delay: 5000 })]
  );

  return (
    <Box sx={{ bgcolor: 'background.neutral', overflow: 'hidden' }}>
      <Container
        sx={{
          position: 'relative',
          py: { xs: 10, md: 15 },
        }}
      >
        <Stack spacing={2} sx={{ textAlign: 'center', mb: { xs: 8, md: 10 } }}>
          <Typography variant="overline" sx={{ color: 'text.disabled' }}>
            Testimonials
          </Typography>

          <Typography variant="h2">Who Love Our Work</Typography>
        </Stack>

        <CarouselArrowFloatButtons
          {...carousel.arrows}
          options={carousel.options}
          slotProps={{
            prevBtn: {
              sx: { bgcolor: 'text.secondary', color: 'inherit', borderRadius: 10 },
            },
            nextBtn: {
              sx: { bgcolor: 'text.secondary', color: 'inherit', borderRadius: 10 },
            },
          }}
        />
        <Grid container spacing={10} justifyContent="center">
          <Grid xs={12} md={8}>
            <Carousel carousel={carousel}>
              {testimonials.map((testimonial) => (
                <TestimonialItem key={testimonial.id} testimonial={testimonial} />
              ))}
            </Carousel>

            <Stack alignItems="center" sx={{ mt: 10, position: 'relative' }}>
              <CarouselDotButtons
                scrollSnaps={carousel.dots.scrollSnaps}
                selectedIndex={carousel.dots.selectedIndex}
                onClickDot={carousel.dots.onClickDot}
                fallbackCount={5}
                sx={{
                  color: 'primary.main',
                }}
              />
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
