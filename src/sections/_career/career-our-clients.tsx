import type { IBrandProps } from 'src/types/zone/brand';

import Autoplay from 'embla-carousel-autoplay';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { Image } from 'src/components/image';
import { Carousel, useCarousel } from 'src/components/carousel';

// ----------------------------------------------------------------------

type Props = {
  brands: IBrandProps[];
};

export function CareerOurClients({ brands }: Props) {
  const carousel = useCarousel(
    {
      slidesToShow: 6,
      slidesToScroll: 1,
      loop: true,
    },
    [Autoplay({ playOnInit: false, delay: 2000 })]
  );

  return (
    <Container
      sx={{
        pt: { xs: 10, md: 15 },
        pb: { xs: 5, md: 10 },
      }}
    >
      <Stack
        spacing={3}
        sx={{
          mx: 'auto',
          maxWidth: 480,
          textAlign: 'center',
          mb: { xs: 8, md: 10 },
        }}
      >
        <Typography variant="h2">Our Clients</Typography>

        <Typography sx={{ color: 'text.secondary' }}>
          Curabitur a felis in nunc fringilla tristique. Fusce egestas elit eget lorem. Etiam vitae
          tortor.
        </Typography>
      </Stack>

      <Carousel carousel={carousel}>
        {brands.map((brand) => (
          <Box key={brand.id} sx={{ px: 1.5 }}>
            <Stack
              component={Paper}
              alignItems="center"
              justifyContent="center"
              variant="outlined"
              sx={{
                py: 3,
                borderRadius: 2,
                bgcolor: 'background.default',
              }}
            >
              <Image
                alt={brand.name}
                src={brand.image}
                sx={{
                  width: 106,
                  height: 32,
                  mx: 'auto',
                }}
              />
            </Stack>
          </Box>
        ))}
      </Carousel>
    </Container>
  );
}
