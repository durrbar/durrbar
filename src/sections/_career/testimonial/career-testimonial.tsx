import type { ITestimonialProps } from 'src/types/zone/testimonial';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';

import { useResponsive } from 'src/hooks/use-responsive';

import { Carousel, useCarousel, CarouselArrowBasicButtons } from 'src/components/carousel';

import { TestimonialItem } from './career-testimonial-item';

// ----------------------------------------------------------------------

type Props = {
  testimonials: ITestimonialProps[];
};

export function CareerTestimonial({ testimonials }: Props) {
  const mdUp = useResponsive('up', 'md');

  const carousel = useCarousel({
    slidesToShow: 1,
    slidesToScroll: 1,
  });

  return (
    <Box
      sx={{
        bgcolor: 'background.neutral',
        py: { xs: 10, md: 15 },
      }}
    >
      <Container>
        <Grid container spacing={3} justifyContent="center">
          <Grid xs={12} md={6}>
            <Typography variant="h2" sx={{ mb: 5, textAlign: 'center' }}>
              What Our Customer Say
            </Typography>

            <Carousel carousel={carousel}>
              {testimonials.map((testimonial) => (
                <TestimonialItem key={testimonial.id} testimonial={testimonial} />
              ))}
            </Carousel>
          </Grid>
        </Grid>

        {mdUp && (
          <Stack sx={{ justifyContent: 'center' }}>
            <CarouselArrowBasicButtons
              {...carousel.arrows}
              options={carousel.options}
              sx={{ mt: 10 }}
            />
          </Stack>
        )}
      </Container>
    </Box>
  );
}
