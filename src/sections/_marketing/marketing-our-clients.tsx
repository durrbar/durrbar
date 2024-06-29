import type { IBrandProps } from 'src/types/zone/brand';

import AutoScroll from 'embla-carousel-auto-scroll';

import Container from '@mui/material/Container';

import { SvgColor } from 'src/components/svg-color';
import { Carousel, useCarousel } from 'src/components/carousel';

// ----------------------------------------------------------------------

type Props = {
  brands: IBrandProps[];
};

export function MarketingOurClients({ brands }: Props) {
  const carousel = useCarousel(
    {
      slidesToShow: 6,
      slidesToScroll: 1,
      loop: true,
    },
    [AutoScroll({ playOnInit: true, speed: 5000 })]
  );

  return (
    <Container
      sx={{
        pt: { xs: 5, md: 10 },
      }}
    >
      <Carousel carousel={carousel}>
        {brands.map((brand) => (
          <SvgColor
            key={brand.id}
            src={brand.image}
            sx={{
              width: 106,
              height: 32,
              color: 'text.disabled',
            }}
          />
        ))}
      </Carousel>
    </Container>
  );
}
