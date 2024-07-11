import type { ITourProps } from 'src/types/zone/tour';

import { useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';

import { useResponsive } from 'src/hooks/use-responsive';

import { fCurrency } from 'src/utils/format-number';

import { HEADER } from 'src/layouts/config-layout';
import { bgBlur, varAlpha, bgGradient } from 'src/theme/styles';

import { Image } from 'src/components/image';
import { Iconify } from 'src/components/iconify';
import { TextMaxLine } from 'src/components/text-max-line';
import { Carousel, useCarousel } from 'src/components/carousel';

// ----------------------------------------------------------------------

type Props = {
  tours: ITourProps[];
};

export function TravelLandingHero({ tours }: Props) {
  const mdUp = useResponsive('up', 'md');

  const carouselLarge = useCarousel({
    // speed: 500,
    slidesToShow: 1,
    // draggable: false,
    slidesToScroll: 1,
    // adaptiveHeight: true,
  });

  const carouselThumb = useCarousel({
    // vertical: true,
    slidesToShow: 3,
    // centerMode: true,
    slidesToScroll: 1,
    // swipeToSlide: true,
    // focusOnSelect: true,
    // centerPadding: '0px',
    // verticalSwiping: true,
  });

  useEffect(() => {
    // carouselLarge.onSetNav();
    // carouselThumb.onSetNav();
  }, [carouselLarge, carouselThumb]);

  return (
    <Box
      sx={{
        minHeight: { md: '100vh' },
        mt: { md: `-${HEADER.H_DESKTOP}px` },
        position: 'relative',
      }}
    >
      {!!tours.length && (
        <Carousel carousel={carouselLarge}>
          {tours.map((tour) => (
            <CarouselItem key={tour.id} tour={tour} />
          ))}
        </Carousel>
      )}

      {mdUp && (
        <Stack
          spacing={2}
          justifyContent="center"
          sx={{
            top: 0,
            height: 1,
            maxWidth: 220,
            position: 'absolute',
            right: { xs: 20, lg: '6%', xl: '10%' },
          }}
        >
          {!!tours.length && (
            <Carousel carousel={carouselThumb}>
              {tours.map((tour, index) => (
                <ThumbnailItem
                  key={tour.id}
                  tour={tour}
                  selected={carouselLarge.dots.selectedIndex === index}
                />
              ))}
            </Carousel>
          )}
        </Stack>
      )}
    </Box>
  );
}

// ----------------------------------------------------------------------

type CarouselItemProps = {
  tour: ITourProps;
};

function CarouselItem({ tour }: CarouselItemProps) {
  const theme = useTheme();

  const renderOverlay = (
    <Box
      sx={{
        ...bgGradient({
          color: `to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0)}, ${varAlpha(theme.vars.palette.common.blackChannel)} 75%`,
        }),
        backgroundColor: alpha(theme.palette.common.black, 0.24),
        top: 0,
        left: 0,
        zIndex: 8,
        width: 1,
        height: 1,
        position: 'absolute',
      }}
    />
  );

  return (
    <Box
      sx={{
        display: 'flex',
        textAlign: 'center',
        alignItems: 'center',
        position: 'relative',
        color: 'common.white',
        justifyContent: 'center',
      }}
    >
      <Stack
        alignItems="center"
        sx={{
          zIndex: 9,
          py: { xs: 20, md: 0 },
          position: { md: 'absolute' },
        }}
      >
        <Typography variant="overline" sx={{ color: 'info.main', mb: 5 }}>
          {tour.location}
        </Typography>

        <Typography variant="h1" sx={{ maxWidth: 480 }}>
          {tour.slug}
        </Typography>

        <Stack
          alignItems="center"
          spacing={{ xs: 2.5, md: 5 }}
          direction={{ xs: 'column', md: 'row' }}
          sx={{ my: 5 }}
        >
          <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle2' }}>
            <Iconify icon="carbon:time" width={24} sx={{ mr: 1, color: 'primary.main' }} />
            {tour.duration}
          </Stack>

          <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle2' }}>
            <Iconify icon="carbon:star" width={24} sx={{ mr: 1, color: 'primary.main' }} />
            {`${tour.ratingNumber} reviews`}
          </Stack>

          <Stack direction="row" alignItems="center" sx={{ typography: 'subtitle2' }}>
            <Iconify icon="carbon:currency" width={24} sx={{ mr: 1, color: 'primary.main' }} />
            {`Starting at ${fCurrency(tour.price)}`}
          </Stack>
        </Stack>

        <Button variant="contained" size="large" color="primary">
          Book Now
        </Button>
      </Stack>

      <Box
        sx={{
          width: 1,
          height: 1,
          position: {
            xs: 'absolute',
            md: 'relative',
          },
        }}
      >
        {renderOverlay}

        <Image
          alt="hero"
          src={tour.heroUrl}
          sx={{
            width: 1,
            height: { xs: 1, md: '100vh' },
          }}
        />
      </Box>
    </Box>
  );
}

// ----------------------------------------------------------------------

type ThumbnailItemProps = {
  tour: ITourProps;
  selected?: boolean;
};

function ThumbnailItem({ tour, selected }: ThumbnailItemProps) {
  const theme = useTheme();

  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={2.5}
      sx={{
        px: 2,
        py: 1.5,
        cursor: 'pointer',
        color: 'common.white',
        ...(selected && {
          borderRadius: 2,
          ...bgBlur({
            color: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
          }),
        }),
      }}
    >
      <Avatar src={tour.heroUrl} sx={{ width: 48, height: 48 }} />

      <Stack spacing={0.5}>
        <TextMaxLine variant="h6" line={1}>
          {tour.location}
        </TextMaxLine>

        <Stack direction="row" alignItems="center">
          <Iconify icon="carbon:location" sx={{ mr: 1, color: 'primary.main' }} />
          <TextMaxLine variant="caption" line={1} sx={{ opacity: 0.48 }}>
            {tour.continent}
          </TextMaxLine>
        </Stack>
      </Stack>
    </Stack>
  );
}
