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
    [Autoplay({ playOnInit: false, delay: 5000 })]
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
          // slotProps={{
          //   prevBtn: {
          //     sx: { bgcolor: 'primary.main', color: 'primary.contrastText' },
          //     svgIcon: (
          //       <path
          //         fill="currentColor"
          //         d="M20 11.25a.75.75 0 0 1 0 1.5h-9.25V18a.75.75 0 0 1-1.28.53l-6-6a.75.75 0 0 1 0-1.06l6-6a.75.75 0 0 1 1.28.53v5.25z"
          //       />
          //     ),
          //   },
          //   nextBtn: {
          //     sx: { bgcolor: 'primary.main', color: 'primary.contrastText' },
          //     svgIcon: (
          //       <path
          //         fill="currentColor"
          //         d="M4 11.25a.75.75 0 0 0 0 1.5h9.25V18a.75.75 0 0 0 1.28.53l6-6a.75.75 0 0 0 0-1.06l-6-6a.75.75 0 0 0-1.28.53v5.25z"
          //       />
          //     ),
          //   },
          // }}
        />
        <Grid container spacing={10} justifyContent="center">
          <Grid xs={12} md={8}>
            <Carousel carousel={carousel}>
              {testimonials.map((testimonial) => (
                <TestimonialItem key={testimonial.id} testimonial={testimonial} />
              ))}
            </Carousel>
            <CarouselDotButtons
              scrollSnaps={carousel.dots.scrollSnaps}
              selectedIndex={carousel.dots.selectedIndex}
              onClickDot={carousel.dots.onClickDot}
              fallbackCount={5}
              sx={{ color: 'primary.main', width: 1, position: 'absolute', mx: 'auto', bottom: 40 }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
