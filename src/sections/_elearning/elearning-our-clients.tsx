import type { IBrandProps } from 'src/types/zone/brand';

import Autoplay from 'embla-carousel-autoplay';

import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { SvgColor } from 'src/components/svg-color';
import { Carousel, useCarousel } from 'src/components/carousel';

// ----------------------------------------------------------------------

type Props = {
  brands: IBrandProps[];
};

export function ElearningOurClients({ brands }: Props) {
  const carousel = useCarousel(
    {
      slidesToShow: 6,
      slidesToScroll: 1,
    },
    [Autoplay({ playOnInit: false, delay: 5000 })]
  );

  return (
    <Container
      sx={{
        pt: 10,
        pb: { xs: 5, md: 10 },
      }}
    >
      <Stack
        spacing={3}
        sx={{
          textAlign: 'center',
          mb: { xs: 8, md: 10 },
        }}
      >
        <Typography variant="h2">We Work With</Typography>

        <Typography sx={{ color: 'text.secondary' }}>
          Quisque aliquet, libero consequat elementum convallis.
        </Typography>
      </Stack>

      <Carousel carousel={carousel}>
        {brands.map((brand) => (
          <SvgColor key={brand.id} src={brand.image} sx={{ width: 106, height: 32 }} />
        ))}
      </Carousel>
    </Container>
  );
}
