import type { ITestimonialProps } from 'src/types/zone/testimonial';

import { useEffect } from 'react';
import Autoplay from 'embla-carousel-autoplay';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Unstable_Grid2';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { Carousel, useCarousel, CarouselArrowBasicButtons } from 'src/components/carousel';

import { TestimonialItemContent, TestimonialItemThumbnail } from './testimonial-item';

// ----------------------------------------------------------------------

type Props = {
  testimonials: ITestimonialProps[];
};

export function ElearningTestimonial({ testimonials }: Props) {
  const carouselLarge = useCarousel({
    slidesToShow: 1,
    // draggable: false,
    slidesToScroll: 1,
    // adaptiveHeight: true,
  });

  const carouselThumb = useCarousel(
    {
      // autoplay: true,
      slidesToShow: 5,
      // centerMode: true,
      // swipeToSlide: true,
      // autoplaySpeed: 3000,
      // focusOnSelect: true,
      // centerPadding: '0px',
      // rtl: Boolean(theme.direction === 'rtl'),

      // responsive: [
      //   {
      //     breakpoint: theme.breakpoints.values.sm,
      //     settings: {
      //       slidesToShow: 3,
      //     },
      //   },
      // ],
    },
    [Autoplay({ playOnInit: false, delay: 3000 })]
  );

  useEffect(() => {
    // carouselLarge.onSetNav();
    // carouselThumb.onSetNav();
  }, [carouselLarge, carouselThumb]);

  return (
    <Box
      sx={{
        bgcolor: 'background.neutral',
        textAlign: 'center',
        overflow: 'hidden',
        py: { xs: 10, md: 15 },
      }}
    >
      <Container sx={{ position: 'relative' }}>
        <Grid container spacing={3} justifyContent="center">
          <Grid xs={12} md={6}>
            <Typography variant="h2" sx={{ mb: 5 }}>
              What Our Customer Say
            </Typography>

            <CarouselArrowBasicButtons {...carouselLarge.arrows} options={carouselLarge.options} />

            <Carousel
              // asNavFor={carouselThumb.nav}
              carousel={carouselLarge}
            >
              {testimonials.map((testimonial) => (
                <TestimonialItemContent key={testimonial.id} testimonial={testimonial} />
              ))}
            </Carousel>

            <Box sx={{ mb: 3, mx: 'auto', maxWidth: { xs: 360, sm: 420 } }}>
              <Carousel carousel={carouselThumb}>
                {testimonials.map((testimonial, index) => (
                  <TestimonialItemThumbnail
                    key={testimonial.id}
                    testimonial={testimonial}
                    // selected={carouselLarge.currentIndex === index}
                  />
                ))}
              </Carousel>
            </Box>

            {/* {testimonials.map(
              (testimonial, index) =>
                carouselLarge.currentIndex === index && (
                  <Stack key={testimonial.id} spacing={0.5}>
                    <Typography variant="h6">{testimonial.name}</Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {testimonial.role}
                    </Typography>
                  </Stack>
                )
            )} */}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
